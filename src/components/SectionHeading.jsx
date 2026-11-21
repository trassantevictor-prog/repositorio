// src/components/SectionHeading.jsx
// ============================================================
// O QUE FAZ: Título padronizado de seção: um rótulo dourado em
// caixa alta ("01 / OPERAÇÃO EXECUTIVA") + um título grande.
//
// CONCEITO: props com MÚLTIPLOS valores + composição de
// componentes reutilizáveis. O mesmo componente serve para
// qualquer seção do site.
//
// POR QUE RESOLVE: o padrão "rótulo dourado + título" se repete
// em 6 seções. Componentizar evita duplicar HTML e garante que
// todas as seções fiquem visualmente idênticas.
// ============================================================

// Recebe duas props: "kicker" (o rótulo pequeno) e "title" (o título).
export default function SectionHeading({ kicker, title }) {
  return (
    // A classe .section-heading está no global.css (flex + gap + margem)
    <div className="section-heading">
      {/* Rótulo pequeno dourado, em caixa alta */}
      <span className="label text-primary-color">{kicker}</span>

      {/* Título grande da seção */}
      <h2 className="title-section">{title}</h2>
    </div>
  );
}
