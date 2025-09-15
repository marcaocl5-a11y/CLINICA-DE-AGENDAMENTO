import { defineStore } from "pinia";
import axios from "axios";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    token: null,
    user: null,
  }),
  actions: {
    async login(token, user) {
      this.token = token;
      this.user = user;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
    },
    async logout() {
      this.token = null;
      this.user = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
    async loginUser(email, password) {
      try {
        const response = await axios.post("/api/auth/login", {
          email,
          password,
        });
        this.login(response.data.token, response.data.user);
      } catch (error) {
        if (error.response) {
          throw new Error(error.response.data.msg);
        } else if (error.request) {
          throw new Error(
            "Erro de conexão. Verifique se o backend está rodando."
          );
        } else {
          throw new Error("Erro desconhecido. Por favor, tente novamente.");
        }
      }
    },
    checkAuth() {
      const token = localStorage.getItem("token");
      const user = localStorage.getItem("user");
      if (token && user) {
        this.token = token;
        this.user = JSON.parse(user);
      }
    },
  },
});
