<template>
  <div class="admin-panel-container">
    <h2>Painel Administrativo</h2>
    <div v-if="loading">
      <p>Carregando agendamentos...</p>
    </div>
    <div v-else>
      <div v-if="appointments.length === 0">
        <p>Nenhum agendamento encontrado.</p>
      </div>
      <ul v-else class="appointment-list">
        <li
          v-for="appointment in appointments"
          :key="appointment._id"
          class="appointment-item"
        >
          <p><strong>Paciente:</strong> {{ appointment.patient.name }}</p>
          <p><strong>E-mail:</strong> {{ appointment.patient.email }}</p>
          <p>
            <strong>Data:</strong>
            {{ new Date(appointment.date).toLocaleString() }}
          </p>
          <p><strong>Motivo:</strong> {{ appointment.reason }}</p>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from "vue";
import axios from "axios";
import { useAuthStore } from "@/stores/authStore";

export default {
  name: "AdminPanel",
  setup() {
    const appointments = ref([]);
    const loading = ref(true);
    const authStore = useAuthStore();

    const fetchAppointments = async () => {
      try {
        const token = authStore.token;
        if (!token) {
          return;
        }
        const response = await axios.get(
          "http://localhost:5000/api/appointments",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        appointments.value = response.data;
      } catch (error) {
        console.error("Erro ao buscar agendamentos:", error);
      } finally {
        loading.value = false;
      }
    };

    onMounted(() => {
      fetchAppointments();
    });

    return { appointments, loading };
  },
};
</script>

<style scoped>
.admin-panel-container {
  max-width: 800px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.appointment-list {
  list-style-type: none;
  padding: 0;
}

.appointment-item {
  padding: 15px;
  border-bottom: 1px solid #eee;
}

.appointment-item:last-child {
  border-bottom: none;
}
</style>
