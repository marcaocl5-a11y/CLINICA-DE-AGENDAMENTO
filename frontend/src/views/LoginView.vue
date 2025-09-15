<template>
  <div class="login-container">
    <h2>Login</h2>
    <form @submit.prevent="handleLogin">
      <div>
        <label for="email">Email:</label>
        <input type="email" id="email" v-model="email" required />
      </div>
      <div>
        <label for="password">Senha:</label>
        <input type="password" id="password" v-model="password" required />
      </div>
      <button type="submit">Entrar</button>
    </form>
    <p>
      Ainda não tem conta?
      <router-link to="/register">Cadastre-se</router-link>
    </p>
  </div>
</template>

<script>
import { ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/authStore";

export default {
  setup() {
    const email = ref("");
    const password = ref("");
    const router = useRouter();
    const authStore = useAuthStore();

    const handleLogin = async () => {
      try {
        const response = await axios.post("/api/auth/login", {
          email: email.value,
          password: password.value,
        });

        // Verifique se a resposta contém o token e o usuário antes de prosseguir
        if (response.data && response.data.token) {
          authStore.login(response.data.token, response.data.user || null); // Defina user como null se não existir
          router.push("/dashboard");
        } else {
          // Se a resposta for um 200 mas sem os dados necessários, exiba um alerta
          alert(
            "O servidor respondeu com sucesso, mas os dados estão incompletos."
          );
        }
      } catch (error) {
        if (error.response) {
          console.error("Erro de login:", error.response.data);
          alert(`Erro no login. Verifique suas credenciais.`);
        } else if (error.request) {
          console.error("Erro de requisição:", error.request);
          alert("Erro de conexão. Verifique se o backend está rodando.");
        } else {
          console.error("Erro desconhecido:", error.message);
          alert("Erro desconhecido. Por favor, tente novamente.");
        }
      }
    };

    return { email, password, handleLogin };
  },
};
</script>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>
