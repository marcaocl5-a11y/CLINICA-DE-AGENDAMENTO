import { createRouter, createWebHistory } from "vue-router";
import LoginView from "../views/LoginView.vue";
import RegisterView from "../views/RegisterView.vue";
import DashboardView from "../views/DashboardView.vue";
import AppointmentView from "../views/AppointmentView.vue";
import AdminPanel from "../views/AdminPanel.vue";

const routes = [
  {
    path: "/",
    name: "Login",
    component: LoginView,
  },
  {
    path: "/register",
    name: "Register",
    component: RegisterView,
  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: DashboardView,
    meta: { requiresAuth: true },
  },
  {
    path: "/appointment",
    name: "Appointment",
    component: AppointmentView,
    meta: { requiresAuth: true },
  },
  {
    path: "/admin",
    name: "AdminPanel",
    component: AdminPanel,
    meta: { requiresAuth: true, requiresRole: "secretary" },
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

router.beforeEach((to, from, next) => {
  const requiresAuth = to.meta.requiresAuth;
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  if (requiresAuth && !token) {
    next({ name: "Login" });
  } else if (to.meta.requiresRole && user.role !== to.meta.requiresRole) {
    next({ name: "Login" });
  } else {
    next();
  }
});

export default router;
