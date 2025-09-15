<template>
  <div class="appointment-container">
    <h2>Agendar uma Consulta</h2>
    <form @submit.prevent="handleAppointment">
      <div>
        <label for="date">Data:</label>
        <input type="date" id="date" v-model="date" required />
      </div>
      <div>
        <label for="time">Horário:</label>
        <input type="time" id="time" v-model="time" required />
      </div>
      <div>
        <label for="reason">Motivo:</label>
        <textarea id="reason" v-model="reason" required></textarea>
      </div>
      <button type="submit">Confirmar Agendamento</button>
    </form>
  </div>
</template>

<script>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/authStore";
import axios from "axios";

export default {
  name: "AppointmentView",
  setup() {
    const authStore = useAuthStore();
    const router = useRouter();
    const date = ref("");
    const time = ref("");
    const reason = ref("");

    const handleAppointment = async () => {
      const token = authStore.token;
      if (!token) {
        router.push({ name: "Login" });
        return;
      }
      try {
        await axios.post(
          "http://localhost:5000/api/appointments",
          {
            date: `${date.value}T${time.value}:00Z`,
            reason: reason.value,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        alert("Agendamento realizado com sucesso!");
        router.push({ name: "Dashboard" });
      } catch (err) {
        alert("Erro ao agendar a consulta. Por favor, tente novamente.");
        console.error("Erro de agendamento:", err.response.data);
      }
    };

    return {
      date,
      time,
      reason,
      handleAppointment,
    };
  },
};
</script>

<style scoped>
.appointment-container {
  max-width: 600px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

div {
  margin-bottom: 15px;
}

label {
  display: block;
  font-weight: bold;
}

input,
textarea {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  width: 100%;
  padding: 10px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #0056b3;
}
</style>
