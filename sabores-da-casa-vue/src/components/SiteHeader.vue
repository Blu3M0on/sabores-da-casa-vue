<script setup>
import { ref } from 'vue'

const menuOpen = ref(false)
const closeMenu = () => { menuOpen.value = false }
</script>

<template>
  <header class="site-header">
    <a class="brand" href="#inicio" @click="closeMenu">
      <span class="brand-mark">SC</span>
      <span class="brand-name">Sabores <i>da Casa</i></span>
    </a>

    <button class="menu-toggle" type="button" :aria-expanded="menuOpen" aria-label="Abrir menu" @click="menuOpen = !menuOpen">
      <span></span><span></span>
    </button>

    <nav class="main-nav" :class="{ 'is-open': menuOpen }">
      <a href="#restaurante" @click="closeMenu">O restaurante</a>
      <a href="#menu" @click="closeMenu">Menu</a>
      <a href="#especialidades" @click="closeMenu">Especialidades</a>
      <a href="#grupos" @click="closeMenu">Grupos</a>
      <a class="nav-cta" href="#contactos" @click="closeMenu">Reservar mesa <span>↗</span></a>
    </nav>
  </header>
</template>
