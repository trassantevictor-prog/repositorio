// src/components/Hero.jsx
// ============================================================
// O QUE FAZ: A grande seção de abertura: nome da empresa, slogan,
// descrição e a linha de ações (WhatsApp, "Ver serviços" e o selo
// "Empresa legalizada"), tudo centralizado.
//
// CONCEITO: composição + props (o botão "Ver serviços" rola até a
// seção de serviços da mesma página).
//
// POR QUE RESOLVE: primeira impressão do visitante. Em 5 segundos
// ele entende o que a empresa faz e como falar com ela.
// ============================================================

import Icon from "./Icon";
import { EMPRESA, montarLinkWhatsApp } from "../data/content";

// Imagem de fundo do hero (foto da equipe, escurecida via CSS)
const HERO_BG =
  "/images/logo3.jpg";

export default function Hero() {
  // Rola suavemente até a seção de serviços
  const rolarAteServicos = () => {
    const secao = document.getElementById("servicos");
    secao.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" style={{ backgroundImage: `url(${HERO_BG})` }}>
      {/* Camada escura sobre a foto para o texto ter contraste */}
      <div className="hero-overlay" />

      <div className="container hero-content">
        {/* Nome da empresa (destaque principal da página) */}
        <h1 className="title-hero">{EMPRESA.nome}</h1>

        {/* Slogan em dourado */}
        <p className="hero-slogan title-card text-primary-color">{EMPRESA.slogan}</p>

        {/* Descrição curta do que a empresa faz */}
        <p className="text-lg text-variant hero-description">
          A CADMAN coordena equipes de segurança e apoio operacional para eventos e empresas em
          Porto Alegre e região, com preparo, postura discreta e comunicação em tempo real.
        </p>

        {/* ---- LINHA DE AÇÕES: botão WhatsApp, "Ver serviços" e selo ---- */}
        <div className="hero-actions">
          <a
            className="btn btn-primary"
            href={montarLinkWhatsApp("Olá, gostaria de solicitar um orçamento com a CADMAN.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="chat" />
            Pedir orçamento no WhatsApp
          </a>

          <button className="btn btn-secondary" onClick={rolarAteServicos}>
            Ver serviços
            <Icon name="arrow_downward" />
          </button>

          {/* Selo agora fica ao lado do botão "Ver serviços" */}
          <div className="hero-badge">
            <span className="status-dot" />
            <span className="label">Empresa legalizada · CRA-RS ativo</span>
          </div>
        </div>
      </div>
    </section>
  );
}
