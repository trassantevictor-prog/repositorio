// src/components/Footer.jsx
// ============================================================
// O QUE FAZ: Rodapé com 3 colunas: marca, navegação e contato.
//
// CONCEITO: componente PRESENTACIONAL (só exibe dados, sem lógica
// nem estado). Ele é colocado UMA vez no App e aparece em todas
// as páginas.
//
// POR QUE RESOLVE: centraliza o rodapé — se precisar trocar o
// endereço, muda aqui e reflete no site inteiro.
// ============================================================

import { EMPRESA } from "../data/content";

// Reutilizamos a URL do logo (mesma do Header).
const LOGO_URL =
  "/images/logo3.jpg";

export default function Footer() {
  return (
    // <footer>: tag semântica de rodapé
    <footer className="footer">
      <div className="container footer-grid">
        {/* ---- COLUNA 1: MARCA ---- */}
        <div className="footer-col">
          <img src={LOGO_URL} alt={EMPRESA.nome} className="header-logo" />
          <p className="text-sm text-variant">{EMPRESA.slogan}</p>
        </div>

        {/* ---- COLUNA 2: NAVEGAÇÃO ----
            Links internos fictícios (a página real usa o menu do topo). */}
        <div className="footer-col">
          <span className="label text-primary-color">Navegação</span>
          <a href="#" className="footer-link">Início</a>
          <a href="#" className="footer-link">Serviços</a>
          <a href="#" className="footer-link">Como atuamos</a>
          <a href="#" className="footer-link">Sobre nós</a>
        </div>

        {/* ---- COLUNA 3: CONTATO ----
            {"© 2026 ..."} -> dentro do JSX, { } executa JavaScript.
            Aqui montamos a string com o ano e o nome da empresa. */}
        <div className="footer-col">
          <span className="label text-primary-color">Contato</span>
          <p className="text-sm text-variant">{EMPRESA.endereco}</p>
          <p className="text-sm text-variant">WhatsApp: (51) 99123-4567</p>
          <p className="text-sm text-variant">Instagram: @cadmanseguranca</p>
          <p className="text-sm text-variant">{"© 2026 " + EMPRESA.nome + " – Todos os direitos reservados"}</p>
        </div>
      </div>
    </footer>
  );
}
