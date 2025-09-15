<template>
  <div class="appointment-card">
    <div class="card-section">
      <h3>Paciente: {{ appointment.patient.name }}</h3>
      <p class="email">Email: {{ appointment.patient.email }}</p>
    </div>
    <div class="card-section">
      <p>
        Data: <strong>{{ formattedDate }}</strong>
      </p>
      <p>
        Horário: <strong>{{ appointment.time }}</strong>
      </p>
    </div>
    <div class="card-section">
      <p>Previsão do Tempo:</p>
      <p v-if="weatherDescription">{{ weatherDescription }}</p>
      <p v-else>Não disponível</p>
    </div>
  </div>
</template>

<script>
import { computed } from "vue";

export default {
  name: "AppointmentCard",
  props: {
    appointment: {
      type: Object,
      required: true,
    },
  },
  setup(props) {
    const formattedDate = computed(() => {
      return new Date(props.appointment.date).toLocaleDateString("pt-BR");
    });

    const weatherDescription = computed(() => {
      if (
        props.appointment.weather &&
        props.appointment.weather.weather &&
        props.appointment.weather.weather[0]
      ) {
        return props.appointment.weather.weather[0].description;
      }
      return null;
    });

    return {
      formattedDate,
      weatherDescription,
    };
  },
};
</script>

<style scoped>
.appointment-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
  background-color: #f9f9f9;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}
.card-section {
  margin-bottom: 1rem;
}
.card-section:last-child {
  margin-bottom: 0;
}
h3 {
  color: #3f51b5;
  margin-top: 0;
}
p {
  margin: 0.5rem 0;
  color: #555;
}
strong {
  font-weight: bold;
}
.email {
  font-style: italic;
  font-size: 0.9rem;
  color: #777;
}
</style>
