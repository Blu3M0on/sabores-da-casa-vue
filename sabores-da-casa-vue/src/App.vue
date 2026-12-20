<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import MenuSection from './components/MenuSection.vue'
import GroupMenus from './components/GroupMenus.vue'
import { specialties } from './data/menu.js'

const activeSpecialty = ref(0)
const showTop = ref(false)
const cookieAccepted = ref(localStorage.getItem('sabores-cookies') === 'accepted')
const currentYear = new Date().getFullYear()

const specialty = computed(() => specialties[activeSpecialty.value])

function handleScroll() {
  showTop.value = window.scrollY > 500
}
function acceptCookies() {
  localStorage.setItem('sabores-cookies', 'accepted')
  cookieAccepted.value = true
}
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
  <SiteHeader />

  <main>
    <section id="inicio" class="hero">
      <div class="hero-image"></div>
      <div class="hero-shade"></div>
      <div class="hero-content">
        <p class="eyebrow eyebrow-light">Cozinha de conforto · Desde sempre</p>
        <h1>O prazer de<br><em>estar à mesa.</em></h1>
        <p class="hero-description">Sabores honestos, ingredientes selecionados e momentos que ficam.</p>
        <a class="button button-light" href="#menu">Descobrir o menu <span>↓</span></a>
      </div>
      <div class="hero-meta"><span>01 — 04</span><span>Uma experiência à sua mesa</span></div>
    </section>

    <section id="restaurante" class="intro-section section">
      <div class="intro-label"><span class="small-rule"></span><p class="eyebrow">Bem-vindo à nossa casa</p></div>
      <div class="intro-content">
        <h2>Há lugares onde<br>o tempo abranda <em>e o sabor fica.</em></h2>
        <div class="intro-text">
          <p>Um refúgio gastronómico onde cada prato celebra os melhores sabores e tradições culinárias. Num ambiente acolhedor e convidativo, queremos que cada visita se transforme numa experiência feita de bons sabores e momentos especiais.</p>
          <a class="text-link" href="#contactos">Conheça a nossa casa <span>↗</span></a>
        </div>
      </div>
      <div class="intro-image-wrap">
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=85" alt="Mesa preparada num restaurante acolhedor">
        <span class="image-caption">A mesa está posta. Só faltava chegar.</span>
      </div>
    </section>

    <MenuSection />

    <section id="especialidades" class="specialty-section section">
      <div class="specialty-heading">
        <div><p class="eyebrow">Feito com intenção</p><h2>As escolhas<br><em>da nossa cozinha.</em></h2></div>
        <p>Uma seleção de pratos que traduzem a nossa forma de cozinhar: respeito pelo produto, atenção ao detalhe e prazer em partilhar.</p>
      </div>
      <div class="specialty-feature">
        <div class="specialty-photo">
          <img :src="specialty.image" :alt="specialty.name">
          <span class="photo-index">0{{ activeSpecialty + 1 }} / 0{{ specialties.length }}</span>
        </div>
        <div class="specialty-detail">
          <p class="eyebrow">Especialidade da casa</p>
          <h3>{{ specialty.name }}</h3>
          <p>{{ specialty.detail }}</p>
          <div class="specialty-controls">
            <button v-for="(item, index) in specialties" :key="item.name" :class="{ active: activeSpecialty === index }" :aria-label="`Ver ${item.name}`" @click="activeSpecialty = index">{{ String(index + 1).padStart(2, '0') }}</button>
          </div>
        </div>
      </div>
    </section>

    <GroupMenus />

    <section id="contactos" class="contact-section section">
      <div class="contact-heading">
        <p class="eyebrow">Estamos à sua espera</p>
        <h2>Vamos guardar<br>um lugar <em>para si?</em></h2>
      </div>
      <div class="contact-grid">
        <div class="contact-details">
          <div><span class="eyebrow">Telefone</span><a href="tel:+3512122345678">+351 212 234 567</a></div>
          <div><span class="eyebrow">Email</span><a href="mailto:saboresdacasa@gmail.com">saboresdacasa@gmail.com</a></div>
          <div><span class="eyebrow">Horário</span><p>12h00 — 16h00<br>19h00 — 21h00</p></div>
          <p class="contact-note">Para reservas de grupo ou pedidos especiais, entre em contacto connosco.</p>
        </div>
        <form class="contact-form" @submit.prevent>
          <label>O seu nome<input type="text" name="name" placeholder="Como se chama?" required></label>
          <label>O seu email<input type="email" name="email" placeholder="nome@email.com" required></label>
          <label>Como podemos ajudar?<textarea name="message" rows="3" placeholder="Escreva a sua mensagem..." required></textarea></label>
          <button class="button button-dark" type="submit">Preparar mensagem <span>↗</span></button>
          <p class="form-note">Demonstração visual — o formulário ainda não envia mensagens.</p>
        </form>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <a class="brand footer-brand" href="#inicio"><span class="brand-mark">SC</span><span class="brand-name">Sabores <i>da Casa</i></span></a>
    <p>Boa comida. Boa companhia. Boas memórias.</p>
    <span>© {{ currentYear }} Sabores da Casa</span>
  </footer>

  <button v-if="showTop" class="back-to-top" type="button" aria-label="Voltar ao topo" @click="scrollToTop">↑</button>

  <div v-if="!cookieAccepted" class="cookie-notice">
    <p>Utilizamos cookies para melhorar a sua experiência.</p>
    <a href="#contactos">Saber mais</a>
    <button type="button" @click="acceptCookies">Aceitar</button>
  </div>
</template>
