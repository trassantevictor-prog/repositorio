// src/components/FinalCTA.jsx
// ============================================================
// O QUE FAZ: Faixa final de chamada para ação, antes do rodapé:
// "Vai fazer um evento? Fale com a gente agora." + botão do
// WhatsApp.
//
// CONCEITO: componente reutilizável de conversão. Recebe props
// (kicker, title, mensagem) para poder ser usado nas DUAS páginas
// com textos diferentes — o mesmo componente, conteúdo distinto.
//
// POR QUE RESOLVE: regra de marketing: toda página deve terminar
// com um pedido claro de ação. Sem essa faixa, o visitante chega
// ao fim e sai sem fazer nada.
// ============================================================

import Icon from "./Icon";
import { montarLinkWhatsApp } from "../data/content";

// Props: kicker (rótulo), title (título) e mensagem (texto do WhatsApp)
export default function FinalCTA({ kicker, title, mensagem }) {
  return (
    <section className="section">
      <div className="container">
        <div className="final-cta">
          <div>
            <span className="label text-primary-color">{kicker}</span>
            <h2 className="title-section">{title}</h2>
          </div>

          {/* Botão grande dourado: converte o visitante em contato */}
          <a
            className="btn btn-primary"
            href={montarLinkWhatsApp(mensagem)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="chat" />
            Solicitar orçamento no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
