// src/components/EventsSection.jsx
// ============================================================
// O QUE FAZ: Portfólio visual: 3 cards com foto, categoria
// (tag dourada) e nome do evento atendido.
//
// CONCEITO: imagens dinâmicas via props de dados. O src da <img>
// vem do array — prova de que TODO conteúdo pode ser dirigido
// por dados (no futuro, esses dados viriam de um banco/API).
//
// POR QUE RESOLVE: prova social — mostrar eventos reais já
// atendidos gera confiança imediata no cliente em potencial.
// ============================================================

import SectionHeading from "./SectionHeading";
import { EVENTOS } from "../data/content";

export default function EventsSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading kicker="04 / Portfólio em Campo" title="Eventos que já atendemos" />

        <div className="grid">
          {EVENTOS.map((evento) => (
            // Tag <figure> é semântica para conteúdo com imagem
            <figure className="card card-event" key={evento.titulo}>
              <div className="card-event-image">
                {/* alt descritivo: acessibilidade (leitores de tela)
                    e SEO. Sempre preencher o alt! */}
                <img src={evento.imagem} alt={evento.titulo} />
              </div>

              <figcaption className="card-event-caption">
                {/* Tag/categoria do evento (ex.: "Porto Alegre") */}
                <span className="label text-primary-color">{evento.tag}</span>
                <p className="title-card">{evento.titulo}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
