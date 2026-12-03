// src/pages/AboutPage.jsx
// ============================================================
// O QUE FAZ: Página "Sobre nós": trajetória, filosofia, pilares
// institucionais (missão/visão/valores), diferenciais, padrão
// visual da equipe e CTA final.
//
// CONCEITOS:
//   1. Mais uma vez: dados -> .map() -> interface (pilares e
//      diferenciais são listas renderizadas).
//   2. Componentes internos (TrajectorySection etc.): como a
//      página tem MUITAS seções, dividimos em funções pequenas
//      DENTRO deste arquivo para não criar 5 arquivos novos —
//      clean code vale também para tamanho de arquivo.
//
// POR QUE RESOLVE: página institucional completa que converte
// dúvida em confiança (legalidade, doutrina, padrão visual).
// ============================================================

import Icon from "../components/Icon";
import FinalCTA from "../components/FinalCTA";
import { PILARES_INSTITUCIONAIS, DIFERENCIAIS } from "../data/content";
import useSEO from "../hooks/useSEO"; // <<< NOVO: hook de SEO

// ------------------------------------------------------------
// SEÇÃO 1: TRAJETÓRIA — história da empresa + foto + números
// Componente interno (não exportado): só a AboutPage usa.
// ------------------------------------------------------------
function TrajectorySection() {
  return (
    <section className="section">
      <div className="container about-grid">
        <div className="about-text">
          <span className="label text-primary-color">01 / Trajetória & Fundação</span>
          <h2 className="title-section">Presença imperceptível. Controle absoluto.</h2>

          <p className="text-variant">
            Fundada em Porto Alegre com o objetivo de redefinir os parâmetros de proteção patrimonial
            e pessoal no Rio Grande do Sul, a CADMAN Gestão &amp; Serviços nasceu da demanda urgente
            por um atendimento de alto calibre que aliasse porte executivo, discrição militar e
            estrito cumprimento normativo.
          </p>
          <p className="text-variant">
            Devidamente credenciada e respaldada pelo Conselho Regional de Administração (CRA-RS), a
            CADMAN atua dentro da máxima legalidade, empregando agentes criteriosamente selecionados
            para agir com precisão, educação refinada e postura tática inabalável.
          </p>

          {/* Indicadores rápidos: 3 blocos de número + rótulo */}
          <div className="stats-row">
            <div className="card stat-card">
              <span className="number-accent">100%</span>
              <span className="label text-variant">Vetted Staff</span>
            </div>
            <div className="card stat-card">
              <span className="number-accent">24/7</span>
              <span className="label text-variant">Coordenação</span>
            </div>
            <div className="card stat-card">
              <span className="number-accent">CRA</span>
              <span className="label text-variant">Ativo &amp; Regular</span>
            </div>
          </div>
        </div>

        {/* Foto da equipe com moldura dourada (efeito no CSS) */}
        <div className="about-photo about-photo-framed">
          <img
            src="/images/logoequipe.jpg"
            alt="Equipe de Segurança Executiva CADMAN em trajes formais clássicos"
          />
        </div>
      </div>
    </section>
  );
}

// ------------------------------------------------------------
// SEÇÃO 2: FILOSOFIA — o lema da empresa em destaque
// ------------------------------------------------------------
function PhilosophySection() {
  return (
    <section className="section philosophy-section">
      <div className="container">
        <div className="philosophy-card">
          <span className="label text-primary-color">
            <Icon name="verified" /> Filosofia de Atuação
          </span>

          {/* Citação central com aspas douradas */}
          <blockquote className="philosophy-quote">
            <span className="philosophy-mark">«</span>
            <p className="philosophy-text">Segurança boa não aparece. Resolve.</p>
            <span className="philosophy-mark">»</span>
          </blockquote>

          <p className="text-lg text-variant philosophy-description">
            A verdadeira segurança executiva reside na antecipação e na prevenção silenciosa. Quando a
            engrenagem tática opera em sincronia imperceptível, o anfitrião, seus parceiros estratégicos
            e convidados desfrutam da ocasião com tranquilidade irrepreensível, sem atritos e sem
            ostensividade desnecessária.
          </p>

          {/* Selos institucionais */}
          <div className="philosophy-seals">
            <span className="seal">
              <Icon name="shield" /> Protocolo CADMAN RS
            </span>
            <span className="seal">
              <Icon name="military_tech" /> Padrão Soberano
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ------------------------------------------------------------
// COMPONENTE PRINCIPAL: AboutPage
// ------------------------------------------------------------
export default function AboutPage() {
  // <<< NOVO: SEO da página "Sobre". O hook fica DENTRO do
  // componente (Regras dos Hooks), antes do return. Quando o
  // usuário cai nesta página, título e descrição do <head>
  // trocam para os valores abaixo.
  useSEO({
    title: "Sobre a CADMAN — Gestão & Serviços",
    description:
      "Conheça a CADMAN Gestão & Serviços, empresa de segurança privada e serviços para eventos em Porto Alegre/RS.",
  });

  return (
    <main>
      {/* Cabeçalho interno da página com breadcrumb e título grande */}
      <section className="page-header">
        <div className="container">
          <nav className="breadcrumb text-sm text-variant">
            Início <span className="breadcrumb-sep">/</span>{" "}
            <span className="text-primary-color">Sobre nós</span>
          </nav>
          <div className="hero-badge">
            <span className="status-dot" />
            <span className="label">Registro CRA-RS ativo · Porto Alegre &amp; Região Metropolitana</span>
          </div>
          <h1 className="title-hero">
            Sobre a <span className="text-primary-color">CADMAN</span>
          </h1>
          <p className="text-lg text-variant">
            Autoridade, tradição e excelência operacional na segurança executiva e de eventos no Rio
            Grande do Sul.
          </p>
        </div>
      </section>

      <TrajectorySection />
      <PhilosophySection />

      {/* SEÇÃO 3: PILARES INSTITUCIONAIS (Missão / Visão / Valores) —
          mesma técnica de map() dos serviços e pilares da home */}
      <section className="section">
        <div className="container">
          <span className="label text-primary-color">02 / Pilares Institucionais</span>
          <h2 className="title-section section-title-spaced">A doutrina que guia nossas operações</h2>

          <div className="grid">
            {PILARES_INSTITUCIONAIS.map((pilar) => (
              <article className="card" key={pilar.numero}>
                <div className="card-pillar-header">
                  <span className="title-card text-primary-color">{pilar.nome}</span>
                  <span className="number-accent card-pillar-number">{pilar.numero}</span>
                </div>
                <p className="text-variant">{pilar.texto}</p>
                {/* Barrinha dourada que cresce no hover (efeito no CSS) */}
                <div className="card-pillar-bar" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 4: DIFERENCIAIS OPERACIONAIS (4 colunas com ícones) */}
      <section className="section section-alt-bg">
        <div className="container">
          <span className="label text-primary-color">03 / Diferenciais Operacionais</span>
          <h2 className="title-section section-title-spaced">Por que escolher a CADMAN?</h2>

          <div className="grid">
            {DIFERENCIAIS.map((diferencial) => (
              <article className="card" key={diferencial.titulo}>
                <div className="card-icon">
                  <Icon name={diferencial.icon} />
                </div>
                <h3 className="title-card">{diferencial.titulo}</h3>
                <p className="text-sm text-variant">{diferencial.descricao}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Faixa final de conversão da página (mesmo componente da home,
          com texto diferente via props — reutilização!) */}
      <FinalCTA
        kicker="Diagnóstico Preliminar"
        title="Pronto para proteger seu evento ou empresa com o mais alto padrão?"
        mensagem="Olá, gostaria de solicitar um diagnóstico de segurança para meu evento/empresa com a CADMAN."
      />
    </main>
  );
}