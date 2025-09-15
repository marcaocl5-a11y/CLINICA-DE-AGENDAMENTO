<template>
  <div class="dashboard-container">
    <h2>Bem-vindo ao Painel de Controle!</h2>
    <p>O login foi realizado com sucesso.</p>
    <router-link to="/appointment">Ir para Agendamento</router-link>
    <div v-if="weather">
      <h3>Clima em sua região</h3>
      <p><strong>Previsão:</strong> {{ weather.weather[0].description }}</p>
      <p><strong>Temperatura:</strong> {{ weather.main.temp }}°C</p>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from "vue";
import { getWeatherByCity } from "@/services/WeatherService";

export default {
  name: "DashboardView",
  setup() {
    const weather = ref(null);
    onMounted(async () => {
      // Exemplo de uso da API de Clima
      weather.value = await getWeatherByCity("Rio de Janeiro"); // Mude a cidade para sua preferência
    });
    return { weather };
  },
};
</script>

<style scoped>
.dashboard-container {
  max-width: 800px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  text-align: center;
}

h2 {
  color: #333;
}

p {
  color: #666;
}
</style>
