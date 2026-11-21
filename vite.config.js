// vite.config.js
// ============================================================
// O QUE FAZ: Configura o Vite (a ferramenta que empacota e serve
// o nosso projeto React com recarregamento automático).
//
// CONCEITO: configuração de ferramenta de build (não é React em
// si, mas todo projeto Vite precisa desse arquivo na raiz).
//
// POR QUE RESOLVE: Sem o plugin do React, o Vite não saberia
// como interpretar arquivos .jsx (a sintaxe mista de HTML + JS).
// ============================================================

// Importa o plugin oficial do React para o Vite.
import react from "@vitejs/plugin-react";

// Exporta as configurações do Vite usando sintaxe ES Modules
// ("export default" é o padrão moderno do JavaScript).
export default {
  // "plugins" é uma lista de extensões que o Vite carrega.
  // O plugin-react habilita o Fast Refresh (a página atualiza
  // sozinha quando você salva um arquivo .jsx).
  plugins: [react()],
};
