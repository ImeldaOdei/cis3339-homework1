
import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.DEV
    ? 'http://localhost:3000/api'
    : '/api'
})

export const useManagementStore = defineStore('management', () => {
  const students = ref([])
  const courses = ref([])
  const searchResults = ref([])
  const roster = ref([])
  const loading = ref(false)
  const message = ref('')
  const error = ref('')

  async function execute(action) {
    loading.value = true
    message.value = ''
    error.value = ''

    try {
      await action()
      return true
    } catch (err) {
      error.value =
        err.response?.data?.error ||
        'Unable to connect to the server'

      return false
    } finally {
      loading.value = false
    }
  }

  async function loadStudents() {
    const response = await api.get('/students')
    students.value = response.data
  }

  async function loadCourses() {
    const response = await api.get('/courses')
    courses.value = response.data
  }

  function initialize() {
    return execute(async () => {
      await Promise.all([loadStudents(), loadCourses()])
    })
  }

  function addStudent(student) {
    return execute(async () => {
      const response = await api.post('/students', student)
      await loadStudents()
      message.value = response.data.message
    })
  }

  function searchStudent(name) {
    searchResults.value = []

    return execute(async () => {
      const response = await api.get('/students/search', {
        params: { name }
      })

      searchResults.value = response.data
    })
  }

  function deleteStudent(id) {
    return execute(async () => {
      const response = await api.delete(
        `/students/${encodeURIComponent(id)}`
      )

      await loadStudents()

      searchResults.value = searchResults.value.filter(
        student => student.id !== id
      )

      roster.value = []
      message.value = response.data.message
    })
  }

  function addCourse(course) {
    return execute(async () => {
      const response = await api.post('/courses', course)
      await loadCourses()
      message.value = response.data.message
    })
  }

  function deleteCourse(id) {
    return execute(async () => {
      const response = await api.delete(
        `/courses/${encodeURIComponent(id)}`
      )

      await loadCourses()
      roster.value = []
      message.value = response.data.message
    })
  }

  function enrollStudent(studentId, courseId) {
    return execute(async () => {
      const response = await api.post('/enrollments', {
        studentId,
        courseId
      })

      roster.value = []
      message.value = response.data.message
    })
  }

  function loadRoster(courseId) {
    roster.value = []

    return execute(async () => {
      const response = await api.get(
        `/enrollments/${encodeURIComponent(courseId)}`
      )

      roster.value = response.data
    })
  }

  return {
    students,
    courses,
    searchResults,
    roster,
    loading,
    message,
    error,
    initialize,
    addStudent,
    searchStudent,
    deleteStudent,
    addCourse,
    deleteCourse,
    enrollStudent,
    loadRoster
  }
})
