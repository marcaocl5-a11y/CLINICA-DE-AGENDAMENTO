<template>
  <header class="main-header">
    <nav>
      <router-link to="/" class="nav-link">Login</router-link>
      <router-link to="/register" class="nav-link">Cadastro</router-link>
      <router-link to="/appointment" class="nav-link"
        >Agendar Consulta</router-link
      >
      <router-link to="/admin" class="nav-link">Painel Admin</router-link>
    </nav>
  </header>
</template>

<script>
// Não há lógica JavaScript complexa neste componente
export default {
  name: "MainHeader",
};
</script>

<style scoped>
.main-header {
  background-color: #3f51b5;
  padding: 1rem 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
nav {
  display: flex;
  gap: 1.5rem;
}
.nav-link {
  color: white;
  text-decoration: none;
  font-weight: bold;
  font-size: 1.1rem;
  transition: color 0.3s;
}
.nav-link:hover {
  color: #c5cae9;
}
</style>
