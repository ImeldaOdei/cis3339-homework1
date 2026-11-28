
<script setup>
import { ref, onMounted } from 'vue'
import { useManagementStore } from '../stores/management'
import StatusMessage from '../components/StatusMessage.vue'

const store = useManagementStore()

const studentId = ref('')
const courseId = ref('')
const rosterCourse = ref('')
const rosterLoaded = ref(false)

onMounted(() => {
  store.roster = []
  store.initialize()
})

async function enrollStudent() {
  const success = await store.enrollStudent(
    studentId.value,
    courseId.value
  )

  if (success) {
    studentId.value = ''
    courseId.value = ''
    rosterLoaded.value = false
  }
}

async function viewRoster() {
  rosterLoaded.value = await store.loadRoster(
    rosterCourse.value
  )
}
</script>

<template>
  <main>
    <h2>Enrollment Management</h2>

    <StatusMessage />

    <section>
      <h3>Enroll Student</h3>

      <form @submit.prevent="enrollStudent">
        <label for="student">Select Student</label>

        <select id="student" v-model="studentId" required>
          <option disabled value="">Choose a student</option>

          <option v-for="student in store.students"
            :key="student.id" :value="student.id">
            {{ student.name }} ({{ student.id }})
          </option>
        </select>

        <label for="course">Select Course</label>

        <select id="course" v-model="courseId" required>
          <option disabled value="">Choose a course</option>

          <option v-for="course in store.courses"
            :key="course.courseId" :value="course.courseId">
            {{ course.courseId }} - {{ course.courseName }}
          </option>
        </select>

        <button :disabled="store.loading">
          Enroll Student
        </button>
      </form>
    </section>

    <section>
      <h3>Course Roster</h3>

      <form @submit.prevent="viewRoster">
        <label for="rosterCourse">Select Course</label>

        <select id="rosterCourse" v-model="rosterCourse"
          @change="rosterLoaded = false" required>

          <option disabled value="">Choose a course</option>

          <option v-for="course in store.courses"
            :key="course.courseId" :value="course.courseId">
            {{ course.courseId }} - {{ course.courseName }}
          </option>
        </select>

        <button :disabled="store.loading">View Roster</button>
      </form>

      <div v-if="rosterLoaded">
        <p v-if="!store.roster.length">
          No students enrolled in this course.
        </p>

        <article v-for="student in store.roster" :key="student.id">
          <h4>{{ student.name }}</h4>
          <p>Student ID: {{ student.id }}</p>
          <p>Phone: {{ student.phone }}</p>
          <p>ZIP Code: {{ student.zip }}</p>
        </article>
      </div>
    </section>
  </main>
</template>
