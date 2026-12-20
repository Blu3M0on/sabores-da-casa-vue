# Sabores da Casa

Website de um restaurante, originalmente feito em HTML, CSS e JavaScript e migrado para **Vue 3** com **Vite**, com a interface dividida em componentes reutilizáveis.

🔗 **Site online:** https://blu3m0on.github.io/sabores-da-casa-vue/
💻 **Código:** https://github.com/Blu3M0on/sabores-da-casa-vue

<!-- Substitui esta linha por uma captura de ecrã: ![Sabores da Casa](docs/screenshot.png) -->

## Funcionalidades

- Página única com secções: início, restaurante, menu, especialidades, menus de grupo e contactos
- Seletor de especialidades da casa (foto, nome e descrição mudam ao clicar)
- Botão "voltar ao topo" que aparece ao fazer scroll
- Aviso de cookies com a escolha guardada no `localStorage`
- Formulário de contacto com validação nativa (demonstração visual, ainda não envia mensagens)
- Layout responsivo e atributos de acessibilidade (`alt`, `aria-label`, `label` nos campos)

## Tecnologias

- [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`)
- [Vite](https://vitejs.dev/)
- HTML5 semântico e CSS3
- GitHub Actions + GitHub Pages (deploy automático)

## Conceitos de Vue utilizados

- `ref` para o estado (especialidade ativa, botão de topo, cookies)
- `computed` para derivar a especialidade atual
- `v-for` e `:key` para gerar listas
- `v-if` para elementos condicionais
- Eventos (`@click`, `@submit.prevent`) e binding (`:src`, `:class`)
- Ciclo de vida (`onMounted`, `onUnmounted`) para o listener de scroll
- Componentes: `SiteHeader`, `MenuSection`, `GroupMenus`

## Estrutura do projeto

```
sabores-da-casa-vue/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.js          # ponto de entrada
    ├── App.vue          # componente raiz
    ├── style.css
    ├── components/      # SiteHeader, MenuSection, GroupMenus
    └── data/menu.js     # dados do menu e especialidades
```

## Como correr localmente

```bash
git clone https://github.com/Blu3M0on/sabores-da-casa-vue.git
cd sabores-da-casa-vue/sabores-da-casa-vue
npm install
npm run dev
```

Abre o endereço indicado no terminal (normalmente http://localhost:5173/).

Para gerar a versão de produção:

```bash
npm run build
```

## Deploy

A cada `push` para o ramo `main`, um workflow do GitHub Actions instala as dependências, faz o build com Vite e publica o resultado no GitHub Pages.

## Próximos passos

- Ligar o formulário de contacto a um serviço de email ou API com `fetch`
- Carregar os dados do menu a partir de uma API
- Adicionar testes unitários com Vitest
- Migrar para TypeScript

## Autora

**Sofia**, formação Full Stack (Tokio School) e a estudar na UAb, à procura da primeira oportunidade como developer front-end.
GitHub: [@Blu3M0on](https://github.com/Blu3M0on)
