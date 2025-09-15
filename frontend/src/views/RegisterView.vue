<template>
  <div class="register-container">
    <h2>Cadastro</h2>
    <form @submit.prevent="handleRegister">
      <div>
        <label for="name">Nome:</label>
        <input type="text" id="name" v-model="name" required />
      </div>
      <div>
        <label for="email">Email:</label>
        <input type="email" id="email" v-model="email" required />
      </div>
      <div>
        <label for="password">Senha:</label>
        <input type="password" id="password" v-model="password" required />
      </div>
      <div>
        <label for="cep">CEP:</label>
        <input
          type="text"
          id="cep"
          v-model="cep"
          @blur="handleCepSearch"
          required
        />
      </div>
      <div>
        <label for="address">Endereço:</label>
        <input type="text" id="address" v-model="address" readonly />
      </div>
      <button type="submit">Cadastrar</button>
    </form>
    <p>
      Já tem conta?
      <router-link to="/">Faça login</router-link>
    </p>
  </div>
</template>

<script>
import { ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";
import { getAddressByCep } from "@/services/CepService";

export default {
  name: "RegisterView",
  setup() {
    const name = ref("");
    const email = ref("");
    const password = ref("");
    const cep = ref("");
    const address = ref("");
    const router = useRouter();

    const handleCepSearch = async () => {
      if (cep.value.length === 8) {
        const data = await getAddressByCep(cep.value);
        if (data && !data.erro) {
          address.value = `${data.logradouro}, ${data.bairro}, ${data.localidade} - ${data.uf}`;
        } else {
          alert("CEP não encontrado.");
          address.value = "";
        }
      }
    };

    const handleRegister = async () => {
      try {
        await axios.post("/api/auth/register", {
          name: name.value,
          email: email.value,
          password: password.value,
          role: "patient",
        });
        alert("Cadastro realizado com sucesso! Faça o login para continuar.");
        router.push({ name: "Login" });
      } catch (error) {
        alert("Erro ao cadastrar. Por favor, tente novamente.");
        console.error("Erro de cadastro:", error.response.data);
      }
    };

    return {
      name,
      email,
      password,
      cep,
      address,
      handleRegister,
      handleCepSearch,
    };
  },
};
</script>

<style scoped>
.register-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
/* ... outros estilos ... */
</style>
