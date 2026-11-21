// src/components/BookSection.jsx
// ============================================================
// O QUE FAZ: Destaque para o livro "Segurança Desvendada",
// com link para compra na Amazon.
//
// CONCEITO: componente presentacional alimentado por dados
// constantes (objeto LIVRO importado do content.js).
//
// POR QUE RESOLVE: posiciona a empresa como AUTORIDADE no tema —
// quem escreve livro sobre segurança entende do assunto. Isso
// reforça a credibilidade de venda dos serviços.
// ============================================================

import Icon from "./Icon";
import { LIVRO } from "../data/content";

export default function BookSection() {
  return (
    <section className="section">
      <div className="container">
        {/* Faixa única com layout horizontal (texto + botão) */}
        <div className="book-banner">
          {/* Ícone grande de livro à esquerda */}
          <div className="book-icon">
            <Icon name="menu_book" />
          </div>

          {/* Textos do livro */}
          <div className="book-text">
            <span className="label text-primary-color">Conteúdo da CADMAN</span>
            <h2 className="title-card">{LIVRO.titulo}</h2>
            <p className="text-variant">{LIVRO.descricao}</p>
          </div>

          {/* Botão de ação: abre a Amazon em nova aba */}
          <a className="btn btn-secondary" href={LIVRO.link} target="_blank" rel="noopener noreferrer">
            Ver na Amazon
            <Icon name="open_in_new" />
          </a>
        </div>
      </div>
    </section>
  );
}
