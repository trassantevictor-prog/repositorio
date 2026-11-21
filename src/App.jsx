// src/App.jsx
// ============================================================
// O QUE FAZ: Componente RAIZ da aplicação. Decide qual PÁGINA
// está sendo exibida (Início ou Sobre nós) e monta os componentes
// globais (Header, Footer, botão flutuante do WhatsApp).
//
// CONCEITOS ENSINADOS AQUI:
//   1. useState        -> guardar "qual página está ativa" e reagir
//                         a mudanças re-renderizando a tela.
//   2. Conditional rendering (renderização condicional) -> mostrar
//                         <HomePage /> OU <AboutPage /> conforme o estado.
//   3. Lifting State Up  -> o estado mora no App e é passado para
//                         baixo via props (Header precisa saber a
//                         página ativa; as páginas precisam trocá-la).
//   4. Composição        -> App é só "cola" entre componentes.
//
// POR QUE RESOLVE: sem estado, ao clicar em "Sobre nós" nada
// aconteceria. Com useState, o React redesenha a tela automaticamente.
// ============================================================

// Importa o Hook useState. Hook = função especial do React cujo
// nome começa com "use". Só pode ser chamada DENTRO de componentes.
import { useState } from "react";

// Importa os componentes globais e as duas páginas.
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";

// ============================================================
// COMPONENTE: App (função que retorna JSX)
// Clean code: componente pequeno, com uma única responsabilidade
// (orquestrar páginas) — a regra do "componente burro".
// ============================================================
export default function App() {
  // useState("inicio") -> cria um estado chamado "paginaAtual"
  // cujo valor inicial é a string "inicio".
  //
  // Desestruturação (clean code): useState devolve um array com
  // [valorAtual, funçãoParaAtualizar]. Guardamos em duas variáveis.
  //
  // CONCEITO: estado (state). Quando mudamos o estado com
  // setPaginaAtual("sobre"), o React re-renderiza o App inteiro
  // com o novo valor — por isso a tela muda.
  const [paginaAtual, setPaginaAtual] = useState("inicio");

  // Função "handler" (manipulador de evento).
  // Clean code: dar nome de ação ("navegarPara") deixa claro o que faz.
  // Ela será repassada como prop para Header e para as páginas.
  const navegarPara = (pagina) => {
    // CONCEITO: atualização de estado. NUNCA fazemos
    // paginaAtual = pagina (isso não re-renderiza). Sempre usamos
    // a função setPaginaAtual para o React perceber a mudança.
    setPaginaAtual(pagina);

    // Volta o scroll para o topo ao trocar de página,
    // simulando a navegação de um site normal.
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    // Fragmento <>...</> : agrupa vários elementos SEM criar uma
    // div extra no HTML. CONCEITO: Fragment — evita poluir o DOM.
    <>
      {/* Header recebe DUAS props:
          - paginaAtual  -> para pintar o link ativo em dourado
          - aoNavegar    -> a função que troca de página */}
      <Header paginaAtual={paginaAtual} aoNavegar={navegarPara} />

      {/* ==========================================================
          CONCEITO: RENDERIZAÇÃO CONDICIONAL com operador ternário.
          condição ? (componente se verdade) : (componente se falso)
          Funciona igual ao "if", mas dentro do JSX.

          POR QUE RESOLVE: mostramos só UMA página por vez, sem
          recarregar o navegador (comportamento de SPA).
          ========================================================== */}
      {paginaAtual === "inicio" ? (
        // Página inicial também precisa trocar de página (o botão
        // "Conheça nossa história" leva para "Sobre nós").
        <HomePage aoNavegar={navegarPara} />
      ) : (
        // O "else" do ternário: qualquer outra página abre o Sobre.
        <AboutPage aoNavegar={navegarPara} />
      )}

      {/* Rodapé e botão flutuante aparecem em TODAS as páginas,
          por isso ficam aqui no App e não dentro das páginas. */}
      <Footer />
      <WhatsAppButton />
    </>
  );
}
