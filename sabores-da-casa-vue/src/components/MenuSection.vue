<script setup>
import { ref } from 'vue'
import { menuSections } from '../data/menu.js'

const activeSection = ref(0)
</script>

<template>
  <section id="menu" class="section menu-section">
    <div class="section-heading">
      <p class="eyebrow">Da nossa cozinha</p>
      <h2>Uma mesa cheia<br><em>de boas escolhas.</em></h2>
      <p class="section-intro">Uma carta que celebra ingredientes de qualidade, sabores familiares e um toque de criatividade.</p>
    </div>

    <div class="menu-layout">
      <div class="menu-tabs" role="tablist" aria-label="Categorias do menu">
        <button v-for="(section, index) in menuSections" :key="section.title"
          :class="{ active: activeSection === index }"
          :aria-selected="activeSection === index"
          role="tab" @click="activeSection = index">
          <span>0{{ index + 1 }}</span>{{ section.title }}
          <b>↗</b>
        </button>
      </div>

      <div class="menu-items" role="tabpanel">
        <p class="menu-note">{{ menuSections[activeSection].note }}</p>
        <article v-for="item in menuSections[activeSection].items" :key="item.name" class="dish-row">
          <div>
            <h3>{{ item.name }}</h3>
            <p>{{ item.description }}</p>
          </div>
          <strong>{{ item.price }}</strong>
        </article>
      </div>
    </div>
    <p class="menu-disclaimer">Os preços e a disponibilidade dos pratos podem sofrer alterações.</p>
  </section>
</template>
