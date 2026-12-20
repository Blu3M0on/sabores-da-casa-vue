# Sabores da Casa — Vue 3

Redesign e migração progressiva do projeto original para Vue 3.

## Tecnologias
- Vue 3
- JavaScript (Composition API)
- Vite
- CSS responsivo

## Executar localmente

```bash
npm install
npm run dev
```

Para validar a versão de produção:

```bash
npm run build
npm run preview
```

## O que já está implementado
- Navegação responsiva com estado reativo.
- Menu por categorias com `ref()` e `v-for`.
- Especialidades com seleção dinâmica e `computed()`.
- Ementas de grupo com secções expansíveis.
- Banner de cookies guardado em `localStorage`.
- Botão de voltar ao topo com lifecycle hooks.
- Formulário de contacto demonstrativo (ainda sem backend).

## Próximos passos
1. Rever e substituir as fotografias de demonstração por imagens autorizadas do projeto.
2. Ligar o formulário a um serviço/backend real, se necessário.
3. Rever os textos, preços, contactos e localização.
4. Adicionar testes e melhorar acessibilidade.
5. Publicar a aplicação.

> Os dados de menu, preços e contactos foram transpostos do projeto académico original para fins de demonstração. Confirmar tudo antes de publicar.
