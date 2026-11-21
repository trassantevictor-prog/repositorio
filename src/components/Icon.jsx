// src/components/Icon.jsx
// ============================================================
// O QUE FAZ: Componente genérico que renderiza um ícone do
// "Material Symbols" (a fonte de ícones do Google que carregamos
// no index.html).
//
// CONCEITO: PROPS. O componente recebe DADOS de fora (o nome do
// ícone e o tamanho) e usa esses dados para desenhar.
// Só existe UMA implementação; quem usa escolhe qual ícone.
//
// POR QUE RESOLVE: sem ele, escreveríamos a tag <span> longa do
// Material Symbols em dezenas de lugares. Aqui, escrevemos
// <Icon name="shield" /> — curto, legível e consistente.
// ============================================================

// "export default" torna este componente importável em outros arquivos.
// A função recebe as props DESSTRUTURADAS direto no parâmetro:
// { name } é o mesmo que receber "props" e fazer props.name.
// Clean code: só pedimos o que vamos usar.
export default function Icon({ name }) {
  // A classe "material-symbols-outlined" é o que ativa a fonte de
  // ícones (foi carregada via <link> no index.html). O texto dentro
  // da tag é o NOME do ícone — a fonte substitui a palavra pelo desenho.
  // {{ verticalAlign: "middle" }} = objeto de estilo inline do React
  // (duas chaves: uma para o JSX, outra para o objeto JS).
  return (
    <span className="material-symbols-outlined" style={{ verticalAlign: "middle" }}>
      {name}
    </span>
  );
}
