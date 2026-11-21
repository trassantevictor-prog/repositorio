// src/components/AboutSection.jsx
// ============================================================
// O QUE FAZ: Resumo institucional na home: textos à esquerda e
// foto da equipe à direita, com link para a página "Sobre nós".
//
// CONCEITO: props como FUNÇÃO (aoNavegar). O App passa para baixo
// a função que troca de página; este componente só a chama.
//
// POR QUE RESOLVE: apresenta a empresa sem sobrecarregar a home —
// quem quiser saber mais clica e vai para a página completa.
// ============================================================

import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

// Foto da equipe em ação (mesma imagem do hero)
const FOTO_EQUIPE =
  "/images/logoequipe.jpg";

export default function AboutSection({ aoNavegar }) {
  return (
    <section className="section">
      <div className="container about-grid">
        {/* ---- LADO ESQUERDO: TEXTOS ---- */}
        <div className="about-text">
          {/* Componente reutilizável: mesma cara em todas as seções */}
          <SectionHeading kicker="01 / Operação Executiva" title="Sobre a CADMAN" />

          <p className="text-variant">
            Atuamos em Porto Alegre e região metropolitana com foco em prevenção, discrição e controle
            operacional. Nossa equipe é treinada para antecipar cenários de risco antes que se tornem
            ocorrências, garantindo tranquilidade para anfitriões, executivos e convidados.
          </p>

          <p className="text-variant">
            Com gestão legalizada e registro ativo no CRA-RS, unimos protocolo rígido, postura impecável
            e comunicação em tempo real para proteger patrimônios, eventos sociais e ambientes
            corporativos de alto padrão.
          </p>

          {/* Citação em destaque */}
          <blockquote className="about-quote">
            <p className="title-card text-primary-color">«Segurança boa não aparece. Resolve.»</p>
          </blockquote>

          {/* Link que leva à página "Sobre nós".
              onClick direto no JSX chama a função recebida por prop. */}
          <button className="link-arrow link-button" onClick={() => aoNavegar("sobre")}>
            Conheça nossa história
            <Icon name="arrow_forward" />
          </button>
        </div>

        {/* ---- LADO DIREITO: FOTO ---- */}
        <div className="about-photo">
          <img src={FOTO_EQUIPE} alt="Equipe executiva CADMAN em atuação" />
        </div>
      </div>
    </section>
  );
}
