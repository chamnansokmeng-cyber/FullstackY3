<template>
    <div class="app-wrapper">
        <Navbar />
        <Sidebar />
        <main class="app-main">
            <router-view />
        </main>
        <Footer />
    </div>
</template>
<script setup>
import Sidebar from "../partials/Sidebar.vue";
import Footer from "../partials/Footer.vue";
import Navbar from "../partials/Navbar.vue";
</script>
