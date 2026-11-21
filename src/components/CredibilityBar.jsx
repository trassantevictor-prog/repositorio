// src/components/CredibilityBar.jsx
// ============================================================
// O QUE FAZ: Faixa com 4 selos de credibilidade logo abaixo do hero
// (legalizada, equipe qualificada, atuação regional, sob medida).
//
// CONCEITO-CHAVE DO REACT: RENDERIZAR LISTAS com .map().
//
// array.map() executa uma função para CADA item do array e devolve
// um novo array com os resultados. Aqui: para cada selo, criamos
// um <div>. Em vez de escrever 4 blocos HTML iguais, escrevemos 1
// e o map repete.
//
// CONCEITO-CHAVE 2: a prop "key". O React exige uma key única em
// cada item de lista para saber qual item mudou/atualizou. Sem
// key, ele re-renderiza tudo (lento) e mostra um aviso no console.
// Usamos o índice (posição) como key porque a lista é estática
// (nunca muda de ordem).
//
// POR QUE RESOLVE: em 30 segundos o visitante vê que a empresa é
// séria — fundamental para o ramo de segurança.
// ============================================================

import Icon from "./Icon";
import { CREDIBILIDADE } from "../data/content";

export default function CredibilityBar() {
  return (
    // A faixa "sobe" por cima do hero com margin negativa (CSS)
    <section className="credibility">
      <div className="container">
        <div className="credibility-bar">
          {/* ======================================================
              .map() percorre CREDIBILIDADE (4 itens).
              Para cada "selo" (nome que damos ao item), devolve um JSX.
              key={index} -> identificador único exigido pelo React.
              ====================================================== */}
          {CREDIBILIDADE.map((selo, index) => (
            <div className="credibility-item" key={index}>
              {/* Ícone dinâmico: o nome vem do dado */}
              <div className="card-icon">
                <Icon name={selo.icon} />
              </div>
              <span className="label">{selo.texto}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
