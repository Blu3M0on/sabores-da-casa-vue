<script setup>
import { ref } from 'vue'
import { groupMenus } from '../data/menu.js'

const expanded = ref({ 0: 0 })
function toggle(menuIndex, courseIndex) {
  expanded.value[menuIndex] = expanded.value[menuIndex] === courseIndex ? null : courseIndex
}
</script>

<template>
  <section id="grupos" class="group-section">
    <div class="group-copy">
      <p class="eyebrow eyebrow-light">À volta da mesma mesa</p>
      <h2>Os melhores momentos<br><em>partilham-se.</em></h2>
      <p>Temos propostas especiais para grupos a partir de 10 pessoas. Escolha a ementa que melhor combina com a ocasião.</p>
      <a class="text-link light-link" href="#contactos">Fale connosco <span>↗</span></a>
    </div>

    <div class="group-cards">
      <article v-for="(menu, menuIndex) in groupMenus" :key="menu.name" class="group-card">
        <div class="group-card-top">
          <span class="eyebrow">EMENTA 0{{ menuIndex + 1 }}</span>
          <span class="group-price">{{ menu.price }} <small>/ {{ menu.people }}</small></span>
        </div>
        <h3>{{ menu.name }}</h3>
        <div class="course-list">
          <div v-for="(course, courseIndex) in menu.courses" :key="course.title" class="course">
            <button type="button" :aria-expanded="expanded[menuIndex] === courseIndex" @click="toggle(menuIndex, courseIndex)">
              {{ course.title }} <span>{{ expanded[menuIndex] === courseIndex ? '−' : '+' }}</span>
            </button>
            <div v-if="expanded[menuIndex] === courseIndex" class="course-detail">
              <p v-for="choice in course.choices" :key="choice">{{ choice }}</p>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
