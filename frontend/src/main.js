import { createApp } from "vue";
import { createPinia } from "pinia"; // Importa o Pinia
import App from "./App.vue";
import router from "./router";

const app = createApp(App);
const pinia = createPinia(); // Cria a instância do Pinia

app.use(pinia); // Adiciona o Pinia ao app
app.use(router); // Adiciona o Roteador ao app

app.mount("#app");
