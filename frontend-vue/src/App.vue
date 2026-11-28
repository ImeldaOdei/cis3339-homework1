<template>
  <div>
    <header>
      <h1>Student Management System</h1>

      <nav>
        <RouterLink to="/students">Students</RouterLink>
        <RouterLink to="/courses">Courses</RouterLink>
        <RouterLink to="/enrollments">Enrollments</RouterLink>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f4f6f9;
  color: #333;
}

header {
  background-color: #243447;
  color: white;
  padding: 20px 40px;
}

header h1 {
  margin: 0 0 20px;
}

nav {
  display: flex;
  gap: 25px;
}

nav a {
  color: white;
  text-decoration: none;
  font-weight: bold;
}

nav a:hover {
  color: #8ecae6;
}

nav a.router-link-active {
  text-decoration: underline;
}

main {
  padding: 30px 40px;
}
</style>