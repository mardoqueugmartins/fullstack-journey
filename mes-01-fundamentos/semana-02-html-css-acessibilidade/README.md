# Semana 02 · HTML semântico, CSS moderno e acessibilidade

> **Mês 1 · Fundamentos que a IA não substitui** · Dias 6–10 da trilha

**Por que importa:** Front sólido com acessibilidade separa você de quem só copia template. Você já faz sites: agora é fazer do jeito que time de produto faz.

[← Voltar ao mês](../README.md) · [Roadmap completo](../../ROADMAP.md)

---

## Aulas

### Dia 6 · HTML semântico

Tags semânticas (header, nav, main, article, section, footer) dizem o significado do conteúdo, não só a aparência. Isso ajuda o Google, os leitores de tela e outros devs.

> 💡 **Analogia:** É etiquetar as caixas na mudança: 'cozinha', 'quarto'. Qualquer um sabe onde está cada coisa sem abrir.

**Aula:** [buscar vídeo no YouTube](https://www.youtube.com/results?search_query=html%20sem%C3%A2ntico%20acessibilidade)

**Exercícios**

- [x] Refaça uma página feita só com div usando tags semânticas.
- [x] Organize a hierarquia de títulos h1, h2 e h3 sem pular níveis.
- [x] Crie um formulário com label ligado a cada input.
- [x] Escreva alt descritivo para 5 imagens (e alt vazio para as decorativas).
- [x] Monte uma tabela com thead, tbody e th com scope.
- [x] Valide a página no validator.w3.org e corrija os erros.

**Desafio:** Navegue pela sua página só com a tecla Tab e anote onde o foco some ou fica confuso.

### Dia 7 · Box model e Flexbox

Todo elemento é uma caixa: conteúdo, padding, borda e margem. Flexbox organiza itens em linha ou coluna e distribui o espaço entre eles.

> 💡 **Analogia:** Flexbox é uma prateleira: você decide se os livros ficam juntos à esquerda, espalhados ou no centro.

**Aula:** [buscar vídeo no YouTube](https://www.youtube.com/results?search_query=css%20flexbox%20na%20pr%C3%A1tica)

**Exercícios**

- [x] Monte uma navbar com logo à esquerda e links à direita.
- [x] Centralize um card na vertical e na horizontal.
- [x] Faça 3 cards que quebram linha com flex-wrap.
- [x] Troque margens por gap entre itens.
- [x] Explique num comentário o que box-sizing: border-box muda.
- [x] Jogue o Flexbox Froggy até o nível 24.

**Desafio:** Recrie o cabeçalho de um site famoso usando só flexbox.

### Dia 8 · CSS Grid e responsividade

Grid organiza em linhas e colunas ao mesmo tempo. Media queries e unidades relativas adaptam o layout a qualquer tela, começando pelo celular.

> 💡 **Analogia:** Grid é a planta da casa: você define os cômodos antes de colocar os móveis.

**Aula:** [buscar vídeo no YouTube](https://www.youtube.com/results?search_query=css%20grid%20layout%20responsivo)

**Exercícios**

- [x] Galeria com grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)).
- [x] Layout com header, sidebar, main e footer usando grid-template-areas.
- [x] Converta um layout desktop para mobile-first com media queries.
- [x] Troque px por rem nas fontes e espaçamentos.
- [x] Torne uma imagem responsiva sem distorcer.
- [x] Complete o Grid Garden.

**Desafio:** Monte um layout de dashboard que vira uma coluna só em 400px de largura.

### Dia 9 · Acessibilidade e performance

Acessibilidade garante que todos usem o site (contraste, teclado, leitor de tela). Performance é carregar rápido. O Lighthouse mede os dois.

> 💡 **Analogia:** É a rampa ao lado da escada: não atrapalha ninguém e permite que todos entrem.

**Aula:** [buscar vídeo no YouTube](https://www.youtube.com/results?search_query=lighthouse%20acessibilidade%20web%20performance)

**Exercícios**

- [x] Rode o Lighthouse num site seu e anote 5 problemas.
- [x] Corrija o contraste de cores com um verificador de contraste.
- [x] Deixe o foco visível em todos os botões e links.
- [x] Converta imagens para webp e use loading=lazy.
- [x] Adicione aria-label em botões que só têm ícone.
- [x] Respeite prefers-reduced-motion nas animações.

**Desafio:** Chegue a 90+ em Acessibilidade num site real que você já entregou.

---

## Dia 10 · Projeto: Landing page de conversão

**Problema:** Um negócio local (escritório, clínica ou restaurante) precisa de uma página que transforme visita em contato. Faça como se fosse para um cliente de verdade.

**Requisitos**

- [x] HTML semântico, sem framework de CSS
- [x] Responsiva de 360px a 1440px
- [x] Formulário acessível com validação nativa
- [x] Botão de WhatsApp visível no celular
- [x] Seção de prova social e chamada para ação clara

**Critérios de pronto**

- [x] Lighthouse 90+ em Performance, Acessibilidade e SEO
- [x] Publicada no GitHub Pages ou Vercel
- [x] README com prints e decisões de design

**Entrega:** [Repositório](https://github.com/mardoqueugmartins/landing-restaurante) · [Site no ar](https://mardoqueugmartins.github.io/landing-restaurante/)

---

## Diário da semana

> Ao fim de cada dia, explique o conceito com suas palavras, como se fosse para alguém que não é dev.

### Dia 6

- **O que aprendi:** hoje aprendi a importância do HTML semântico para acessibilidade e SEO.
- **O que travou:** lembrar qual tag deveria ser utilizada.
- **Commits / links:** https://github.com/mardoqueugmartins/fullstack-journey/pull/6

### Dia 7

- **O que aprendi:** aprendi que todo elemento é como uma caixa.
- **O que travou:** travei um pouco na parte dos comandos (row-reverse, align-self, flex-direction)
- **Commits / links:** https://github.com/mardoqueugmartins/fullstack-journey/pull/7

### Dia 8

- **O que aprendi:** aprendi utilizar o grid-template-areas, grids, minmax, mobile-first...
- **O que travou:** travei um pouco para organizar bem o código, usei aspas no grid-area...
- **Commits / links:** [PR #8](https://github.com/mardoqueugmartins/fullstack-journey/pull/8)

### Dia 9

- **O que aprendi:** contraste (WCAG AA 4.5:1), foco visível com :focus-visible, aria-label em botão só com ícone, webp + loading="lazy" (nunca na imagem principal), prefers-reduced-motion e como ler o Lighthouse.
- **O que travou:** o deploy do site real no cPanel depois do merge, e o zsh "comendo" o :r de $NOVO:refs no push.
- **Commits / links:** [PR #9](https://github.com/mardoqueugmartins/fullstack-journey/pull/9)

### Dia 10

- **O que aprendi:** planejar antes de codar (briefing com um objetivo só: reservar mesa), `<a>` leva a outro lugar e `<button>` faz uma ação, variáveis CSS, `aspect-ratio`, `position: fixed` para o botão do WhatsApp e publicar no GitHub Pages.
- **O que travou:** lembrar a estrutura da tabela (o `caption` vai dentro do `table`), esquecer `label` e `name` nos campos do formulário, e a seção do hero que se perdeu ao editar o HTML.
- **Commits / links:** [Repositório](https://github.com/mardoqueugmartins/landing-restaurante) (PRs #1, #2 e #3) · [Site no ar](https://mardoqueugmartins.github.io/landing-restaurante/)
