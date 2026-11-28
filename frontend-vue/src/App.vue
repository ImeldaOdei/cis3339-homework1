
<template>
  <header>
    <h1>Student Management System</h1>

    <nav aria-label="Main navigation">
      <RouterLink to="/students">Students</RouterLink>
      <RouterLink to="/courses">Courses</RouterLink>
      <RouterLink to="/enrollments">Enrollments</RouterLink>
    </nav>
  </header>

  <RouterView />
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f4f5f7;
  color: #222;
}

header {
  background: #981b32;
  color: white;
  padding: 20px;
  text-align: center;
}

nav {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 20px;
}

nav a {
  color: white;
  padding: 8px;
  text-decoration: none;
}

nav a.router-link-active {
  border-bottom: 3px solid white;
}

main {
  max-width: 900px;
  margin: auto;
  padding: 20px;
}

section, article {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 16px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

label {
  font-weight: bold;
}

input, select, button {
  font: inherit;
  padding: 10px;
  border-radius: 5px;
}

input, select {
  width: 100%;
  border: 1px solid #aaa;
}

button {
  background: #981b32;
  color: white;
  border: none;
  cursor: pointer;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

button.danger {
  background: #b91c1c;
}

@media (max-width: 600px) {
  main {
    padding: 12px;
  }

  header h1 {
    font-size: 24px;
  }

  nav {
    gap: 8px;
  }
}
</style>
