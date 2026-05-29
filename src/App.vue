<script setup>
import Header from './components/Header.vue'
import Nav from './components/Nav.vue'
</script>

<template>
  <div id="wrapper">
    <Header />
    <Nav />
    <RouterView />
  </div>
</template>

<style scoped></style>
