
<script setup>
import { reactive, onMounted } from 'vue'
import { useManagementStore } from '../stores/management'
import StatusMessage from '../components/StatusMessage.vue'

const store = useManagementStore()

const course = reactive({
  courseId: '',
  courseName: ''
})

onMounted(() => store.initialize())

async function addCourse() {
  const success = await store.addCourse({ ...course })

  if (success) {
    course.courseId = ''
    course.courseName = ''
  }
}
</script>

<template>
  <main>
    <h2>Course Management</h2>

    <StatusMessage />

    <section>
      <h3>Add Course</h3>

      <form @submit.prevent="addCourse">
        <label for="courseId">Course ID</label>
        <input id="courseId"
          v-model.trim="course.courseId" required />

        <label for="courseName">Course Name</label>
        <input id="courseName"
          v-model.trim="course.courseName" required />

        <button :disabled="store.loading">Add Course</button>
      </form>
    </section>

    <section>
      <h3>All Courses</h3>

      <p v-if="!store.courses.length && !store.loading">
        No courses available.
      </p>

      <article v-for="item in store.courses" :key="item.courseId">
        <h4>{{ item.courseId }}</h4>
        <p>{{ item.courseName }}</p>

        <button class="danger" :disabled="store.loading"
          @click="store.deleteCourse(item.courseId)">
          Delete Course
        </button>
      </article>
    </section>
  </main>
</template>
