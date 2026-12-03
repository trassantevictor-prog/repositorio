// src/pages/HomePage.jsx
// ============================================================
// O QUE FAZ: Monta a PÁGINA INICIAL, combinando as seções na
// mesma ordem do design (hero -> credibilidade -> sobre ->
// serviços -> pilares -> eventos -> livro -> CTA final).
//
// CONCEITO: composição de componentes. Uma página no React não
// tem lógica própria — ela só ORQUESTRA componentes menores,
// como montar um quebra-cabeça. Clean code: cada seção vive em
// seu próprio arquivo, com UMA responsabilidade.
//
// POR QUE RESOLVE: se a ordem das seções precisar mudar, trocamos
// duas linhas aqui em vez de reescrever HTML gigante.
// ============================================================

// Importa cada seção (componente) que compõe a página.
import Hero from "../components/Hero";
import CredibilityBar from "../components/CredibilityBar";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import PillarsSection from "../components/PillarsSection";
import EventsSection from "../components/EventsSection";
import FinalCTA from "../components/FinalCTA";
import useSEO from "../hooks/useSEO";

// Recebe "aoNavegar" do App para repassar à AboutSection
// (o botão "Conheça nossa história" usa essa função).
export default function HomePage({ aoNavegar }) {
  // SEO da página inicial: roda DENTRO do componente (Regras dos
  // Hooks). Sempre que esta página montar, título e descrição
  // do <head> são atualizados para os valores abaixo.
  useSEO({
    title: "CADMAN — Segurança para Eventos em Porto Alegre",
    description:
      "Segurança privada e serviços para eventos em Porto Alegre/RS. Peça um orçamento à CADMAN pelo WhatsApp.",
  });

  return (
    // <main> é a tag semântica para o conteúdo principal da página.
    // O Header fica FORA (ele é global, no App).
    <main>
      {/* As seções aparecem na ordem em que são escritas abaixo.
          Nenhuma delas sabe da existência das outras — o acoplamento
          é zero, o que é uma boa prática de clean code. */}
      <Hero />
      <CredibilityBar />
      <AboutSection aoNavegar={aoNavegar} />
      <ServicesSection />
      <PillarsSection />
      <EventsSection />
      
      {/* Faixa final de conversão (props definem o texto desta página) */}
      <FinalCTA
        kicker="Atendimento Imediato · Porto Alegre e Região"
        title="Vai fazer um evento? Fale com a gente agora."
        mensagem="Olá, vou fazer um evento e gostaria de solicitar um orçamento com a CADMAN."
      />
    </main>
  );
}