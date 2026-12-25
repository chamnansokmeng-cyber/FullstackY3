import { createApp } from "vue";
import App from "./App.vue";
import { createRouter, createWebHistory } from "vue-router";
import MainLayout from "./layouts/MainLayout.vue";
import HomePage from "./pages/HomePage.vue";
import AboutPage from "./pages/AboutPage.vue";
import ProductPage from "./pages/ProductPage.vue";

import "bootstrap";
import "admin-lte";

const routes = [
    {
        path: "/",
        name: "MainLayout",
        component: MainLayout,
        children: [
            {
                path: "home",
                name: "HomePage",
                component: HomePage,
            },
            {
                path: "about",
                name: "AboutPage",
                component: AboutPage,
            },
            {
                path: "product",
                name: "ProductPage",
                component: ProductPage,
            },
        ],
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});
const app = createApp(App);
app.use(router);
app.mount("#app");
