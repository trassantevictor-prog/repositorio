// src/components/WhatsAppButton.jsx
// ============================================================
// O QUE FAZ: Botão circular verde fixo no canto inferior direito
// que abre o WhatsApp. É o ÚNICO elemento verde do site — o
// DESIGN.md proíbe o verde em qualquer outro lugar.
//
// CONCEITO: componente global sem estado. Clean code: isolamos
// essa regra de design em um componente próprio com nome claro,
// para ninguém "vazar" verde para outros componentes.
//
// POR QUE RESOLVE: um ponto único de contato sempre visível,
// que converte visitantes em clientes sem poluir o layout.
// ============================================================

import Icon from "./Icon";
import { montarLinkWhatsApp } from "../data/content";

export default function WhatsAppButton() {
  return (
    // position: fixed (CSS) faz o botão "flutuar" sobre o conteúdo.
    // target="_blank" abre em nova aba; rel é a proteção de segurança.
    <a
      className="whatsapp-fab"
      href={montarLinkWhatsApp("Olá! Vim pelo site da CADMAN.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
    >
      <Icon name="chat" />
    </a>
  );
}
