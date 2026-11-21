// src/main.jsx
// ============================================================
// O QUE FAZ: É o PONTO DE ENTRADA da aplicação React. Ele conecta
// o React ao <div id="root"> do index.html.
//
// CONCEITO: renderização com ReactDOM.createRoot (React 18+).
// Em vez de ReactDOM.render (antigo), usamos createRoot, que
// permite recursos modernos como o renderizador concorrente.
//
// POR QUE RESOLVE: este é o único lugar do projeto onde dizemos
// "React, desenhe o App dentro da página". Todo o resto acontece
// dentro dos componentes.
// ============================================================

// Importa a função createRoot da biblioteca react-dom/client.
// As chaves { } significam: "do pacote, pegue SÓ essa função".
import { createRoot } from "react-dom/client";

// Importa o componente principal <App /> (o "pai" de todos os outros).
// A extensão .jsx pode ser omitida porque o Vite resolve sozinho.
import App from "./App";

// Importa os estilos globais (variáveis de cor, reset, tipografia).
// Em Vite, CSS é importado como se fosse um módulo JavaScript.
import "./styles/global.css";

// ============================================================
// Passo 1: localizar a div vazia #root do index.html.
// document.getElementById busca um elemento pelo atributo id.
// ============================================================
const container = document.getElementById("root");

// ============================================================
// Passo 2: criar a "raiz" do React nesse elemento.
// CONCEITO: a root é a referência do React para aquele nó do DOM.
// Toda atualização de estado futura será renderizada nela.
// ============================================================
const root = createRoot(container);

// ============================================================
// Passo 3: mandar o React renderizar o <App /> dentro da root.
// CONCEITO: JSX — escrevemos <App /> como se fosse HTML, mas é
// JavaScript. O React transforma isso em chamadas de função que
// criam elementos reais na página.
// POR QUE RESOLVE: basta esta linha e todo o site é montado.
// ============================================================
root.render(<App />);
