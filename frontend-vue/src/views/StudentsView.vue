
<script setup>
import { reactive, ref, onMounted, computed } from 'vue'
import { useManagementStore } from '../stores/management'
import StatusMessage from '../components/StatusMessage.vue'

const store = useManagementStore()

const student = reactive({
  name: '',
  id: '',
  phone: '',
  zip: ''
})

const searchName = ref('')
const searching = ref(false)

const displayedStudents = computed(() => {
  return searching.value
    ? store.searchResults
    : store.students
})

onMounted(() => store.initialize())

async function addStudent() {
  const success = await store.addStudent({ ...student })

  if (success) {
    student.name = ''
    student.id = ''
    student.phone = ''
    student.zip = ''
    searching.value = false
  }
}

async function searchStudent() {
  searching.value = true
  await store.searchStudent(searchName.value)
}

function showAll() {
  searching.value = false
  searchName.value = ''
  store.error = ''
}
</script>

<template>
  <main>
    <h2>Student Management</h2>

    <StatusMessage />

    <section>
      <h3>Add Student</h3>

      <form @submit.prevent="addStudent">
        <label for="name">Student Name</label>
        <input id="name" v-model.trim="student.name" required />

        <label for="id">Student ID</label>
        <input id="id" v-model.trim="student.id" required />

        <label for="phone">Phone Number</label>
        <input id="phone" type="tel"
          v-model.trim="student.phone" required />

        <label for="zip">ZIP Code</label>
        <input id="zip" v-model.trim="student.zip" required />

        <button :disabled="store.loading">Add Student</button>
      </form>
    </section>

    <section>
      <h3>Search Students</h3>

      <form @submit.prevent="searchStudent">
        <label for="search">Student Name</label>
        <input id="search" v-model.trim="searchName" required />

        <button :disabled="store.loading">Search</button>
        <button type="button" @click="showAll">Show All</button>
      </form>
    </section>

    <section>
      <h3>Student Records</h3>

      <p v-if="!displayedStudents.length && !store.loading">
        No students found.
      </p>

      <article v-for="item in displayedStudents" :key="item.id">
        <h4>{{ item.name }}</h4>
        <p>Student ID: {{ item.id }}</p>
        <p>Phone: {{ item.phone }}</p>
        <p>ZIP Code: {{ item.zip }}</p>

        <button class="danger" :disabled="store.loading"
          @click="store.deleteStudent(item.id)">
          Delete Student
        </button>
      </article>
    </section>
  </main>
</template>
