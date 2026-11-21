# CADMAN Gestão & Serviços — Site institucional

Site institucional da **CADMAN Gestão & Serviços**, empresa de Porto Alegre/RS que atua com segurança para eventos, segurança empresarial, coordenação de equipes e apoio operacional.

O site apresenta a empresa, lista os serviços e leva o visitante a pedir orçamento pelo WhatsApp em um toque. Foi pensado primeiro para o celular, porque a maior parte do público chega pelo Instagram.

> **Status:** em desenvolvimento. Os dados de contato e os textos finais dependem da validação da empresa.

<!--
Quando tiver os prints, crie a pasta docs/, salve as imagens nela
e apague as marcas de comentário desta seção.

## Prévia

![Capa do site](docs/capa.png)
![Versão para celular](docs/celular.png)
-->

## Funcionalidades

- **Home em página única:** capa, faixa de credibilidade, sobre a empresa, serviços, os 7 pilares da operação, eventos, livro e chamada final para o orçamento.
- **Página "Sobre nós"** com história, filosofia e diferenciais.
- **Navegação sem recarregar a página:** a troca entre Home e Sobre nós é controlada por estado do React, sem biblioteca de rotas, já que o site tem só duas páginas.
- **Menu hambúrguer em tela cheia no celular**, que fecha ao tocar num item ou com a tecla Esc. Os itens "Serviços" e "Como atuamos" rolam até a seção, inclusive a partir da página Sobre nós.
- **Pedido de orçamento pelo WhatsApp** com mensagem pronta, no cabeçalho, nos cards, na chamada final e em um botão flutuante.
- **Galeria dos 7 pilares** com ampliação da imagem ao clicar (lightbox) e carrossel horizontal no celular.
- **Acessibilidade:** anel de foco visível, `aria-label` nos botões de ícone, texto alternativo nas imagens e contraste de cores seguindo o WCAG AA.

## Tecnologias

- [React](https://react.dev/) (componentes, props, `useState` e `useEffect`)
- [Vite](https://vitejs.dev/) (ambiente de desenvolvimento e build)
- CSS puro: variáveis CSS, Grid, Flexbox e media queries
- Google Fonts (Oswald, Barlow Condensed e Inter) e Material Symbols
- [Netlify](https://www.netlify.com/) para a publicação

## Como rodar no seu computador

Pré-requisito: [Node.js](https://nodejs.org/) 18 ou superior.

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
npm run dev
```

O site abre em `http://localhost:5173/`. Para gerar a versão de produção, rode:

```bash
npm run build
```

Os arquivos finais ficam na pasta `dist/`.

## Estrutura do projeto

```text
.
├── DESIGN.md              # Design system: cores, fontes, espaçamentos
├── index.html             # Página base (fontes e metadados)
├── package.json
├── vite.config.js
├── public/
│   └── images/            # Logo, fotos e imagens dos pilares
└── src/
    ├── main.jsx           # Ponto de entrada
    ├── App.jsx            # Controla a página atual (Home ou Sobre nós)
    ├── components/        # Header, Hero, ServicesSection, PillarsSection,
    │                      # EventsSection, BookSection, Footer, WhatsAppButton...
    ├── pages/             # HomePage e AboutPage
    ├── data/
    │   └── content.js     # Dados da empresa, serviços e textos
    └── styles/
        └── global.css     # Variáveis, tipografia e estilos de todo o site
```

## Como personalizar

- **Dados da empresa** (nome, slogan, WhatsApp, endereço, serviços): `src/data/content.js`.
- **Imagens:** `public/images/`. No código, elas são chamadas como `/images/nome-do-arquivo.jpg`.
- **Cores e fontes:** variáveis no início de `src/styles/global.css` (bloco `:root`).
- **Menu:** a lista `ITENS_MENU` em `src/components/Header.jsx` liga cada item ao `id` da seção correspondente.

## Publicação

O site é publicado como arquivos estáticos. No Netlify, use:

- **Build command:** `npm run build`
- **Publish directory:** `dist`

## Créditos e direitos

Projeto desenvolvido por **[Sergio Trassante]** ([@trassantevictor-prog](https://github.com/trassantevictor-prog)), com apoio de ferramentas de IA na geração inicial do código e nas revisões. Os testes, os ajustes e a publicação foram feitos manualmente.

A logo, as fotos e o conteúdo institucional pertencem à CADMAN Gestão & Serviços e não devem ser reutilizados sem autorização.
