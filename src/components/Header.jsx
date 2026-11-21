// src/components/Header.jsx
// ============================================================
// O QUE FAZ: Cabeçalho fixo no topo com logo, menu de navegação,
// botão "Pedir orçamento" e, no celular, o menu hambúrguer.
//
// CONCEITOS:
//   1. Props (paginaAtual, aoNavegar) recebidas do App.
//   2. useState: guarda se o menu do celular está aberto ou fechado.
//   3. useEffect: enquanto o menu está aberto, trava a rolagem da
//      página e permite fechar com a tecla Esc.
//   4. Lista de itens (ITENS_MENU) + .map(): o menu é gerado a
//      partir de dados, sem repetir <a> várias vezes.
//
// POR QUE RESOLVE: sem hambúrguer, o visitante no celular ficava
// sem nenhuma navegação. E agora "Serviços" e "Como atuamos"
// rolam até a seção certa (antes só levavam para o início).
// ============================================================

import { useState, useEffect } from "react";
import Icon from "./Icon";
import { montarLinkWhatsApp } from "../data/content";

// O logo da empresa (imagem externa do design original).
// DICA: links do Google costumam expirar. Quando tiver a logo
// original da CADMAN, salve em public/images/logo.png e troque
// esta linha por: const LOGO_URL = "/images/logo.png";
const LOGO_URL =
  "/images/logo3.jpg";

const MENSAGEM_ORCAMENTO = "Olá, gostaria de solicitar um orçamento com a CADMAN.";

// ============================================================
// ITENS DO MENU (única fonte de verdade).
//   pagina: para qual página o item leva ("inicio" ou "sobre")
//   secao:  id da seção da Home onde a página deve rolar
//           (null = vai para o topo da página)
//
// ATENÇÃO: os ids abaixo precisam ser iguais aos id="..." que
// existem nos componentes. O "servicos" já é usado pelo botão
// "Ver serviços" do Hero. Se o "como-atuamos" não rolar, rode no
// terminal:  grep -rn 'id="' src
// e troque aqui pelo id que aparecer na seção dos 7 pilares.
// ============================================================
const ITENS_MENU = [
  { label: "Início", pagina: "inicio", secao: null },
  { label: "Serviços", pagina: "inicio", secao: "servicos" },
  { label: "Como atuamos", pagina: "inicio", secao: "como-atuamos" },
  { label: "Sobre nós", pagina: "sobre", secao: null },
];

// ============================================================
// COMPONENTE AUXILIAR (interno, não exportado):
// NavLink é UM item de menu. Serve tanto para o menu do
// computador quanto para o menu do celular (prop "variante").
//
// CONCEITO: componentes pequenos com responsabilidade única.
// ============================================================
function NavLink({ label, ativo, aoClicar, variante = "desktop" }) {
  const handleClick = (event) => {
    // preventDefault cancela o comportamento padrão do link
    // (seguir o href="#" e pular para o topo da página).
    event.preventDefault();
    aoClicar();
  };

  // Classes diferentes para cada variante (computador x celular)
  const base = variante === "mobile" ? "mobile-menu-link" : "label nav-link";
  const classeAtiva = variante === "mobile" ? "mobile-menu-link-active" : "nav-link-active";

  return (
    <a
      href="#"
      className={ativo ? `${base} ${classeAtiva}` : base}
      onClick={handleClick}
      aria-current={ativo ? "page" : undefined}
    >
      {label}
    </a>
  );
}

// ============================================================
// COMPONENTE PRINCIPAL: Header
// Recebe do App: qual página está ativa + função para navegar.
// ============================================================
export default function Header({ paginaAtual, aoNavegar }) {
  // true = menu do celular aberto | false = fechado
  const [menuAberto, setMenuAberto] = useState(false);

  // ----------------------------------------------------------
  // EFEITO: roda sempre que "menuAberto" muda.
  // Com o menu aberto:
  //   - trava a rolagem da página de fundo;
  //   - Esc fecha o menu;
  //   - se a tela virar "computador" (> 900px), fecha o menu.
  // O "return" no final é a LIMPEZA: desfaz tudo quando o menu fecha.
  // ----------------------------------------------------------
  useEffect(() => {
    if (!menuAberto) return;

    const fecharComEsc = (event) => {
      if (event.key === "Escape") setMenuAberto(false);
    };
    const fecharSeDesktop = () => {
      if (window.innerWidth > 900) setMenuAberto(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", fecharComEsc);
    window.addEventListener("resize", fecharSeDesktop);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", fecharComEsc);
      window.removeEventListener("resize", fecharSeDesktop);
    };
  }, [menuAberto]);

  // Só o "Início" (na Home) e o "Sobre nós" (na página Sobre)
  // ficam dourados. "Serviços" e "Como atuamos" são atalhos de rolagem.
  const estaAtivo = (item) => item.pagina === paginaAtual && item.secao === null;

  // ----------------------------------------------------------
  // Clique em um item do menu:
  //   1. fecha o menu do celular;
  //   2. se for outra página, troca de página primeiro;
  //   3. rola até a seção (ou até o topo).
  // O setTimeout dá tempo do React desenhar a nova página antes
  // de procurar a seção pelo id.
  // ----------------------------------------------------------
  const irPara = (item) => {
    setMenuAberto(false);

    const rolar = () => {
      if (item.secao) {
        const secao = document.getElementById(item.secao);
        if (secao) secao.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    if (paginaAtual !== item.pagina) {
      aoNavegar(item.pagina);
      setTimeout(rolar, 120);
    } else {
      setTimeout(rolar, 50);
    }
  };

  const linkWhatsApp = montarLinkWhatsApp(MENSAGEM_ORCAMENTO);

  return (
    // Fragment <> </>: permite devolver DOIS elementos irmãos
    // (o cabeçalho e o menu do celular) sem criar uma div extra.
    // O menu do celular fica FORA do <header> de propósito: o efeito
    // de vidro do header (backdrop-filter) quebraria o position: fixed.
    <>
      <header className="header">
        <div className="header-inner">
          {/* ---- LOGO + NOME DA EMPRESA ---- */}
          <div className="header-brand">
            <img src={LOGO_URL} alt="CADMAN Gestão & Serviços" className="header-logo" />
            <span className="title-card header-name">CADMAN Gestão &amp; Serviços</span>
          </div>

          {/* ---- MENU DO COMPUTADOR (some abaixo de 900px, via CSS) ---- */}
          <nav className="header-nav" aria-label="Menu principal">
            {ITENS_MENU.map((item) => (
              <NavLink
                key={item.label}
                label={item.label}
                ativo={estaAtivo(item)}
                aoClicar={() => irPara(item)}
              />
            ))}
          </nav>

          {/* ---- AÇÕES: botão de orçamento + hambúrguer ---- */}
          <div className="header-actions">
            {/* No celular o texto some (CSS) e sobra só o ícone,
                por isso o aria-label para leitores de tela. */}
            <a
              className="btn btn-primary"
              href={linkWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pedir orçamento pelo WhatsApp"
            >
              <Icon name="chat" />
              <span className="btn-label">Pedir orçamento</span>
            </a>

            {/* Botão hambúrguer: 3 barrinhas desenhadas com CSS.
                Só aparece abaixo de 900px. */}
            <button
              type="button"
              className={menuAberto ? "menu-toggle menu-toggle-open" : "menu-toggle"}
              aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuAberto}
              aria-controls="menu-mobile"
              onClick={() => setMenuAberto(!menuAberto)}
            >
              <span className="menu-toggle-bar" />
              <span className="menu-toggle-bar" />
              <span className="menu-toggle-bar" />
            </button>
          </div>
        </div>
      </header>

      {/* ---- MENU DO CELULAR (tela cheia) ----
          Renderização condicional: só existe no HTML quando aberto. */}
      {menuAberto && (
        <nav id="menu-mobile" className="mobile-menu" aria-label="Menu principal (celular)">
          {ITENS_MENU.map((item) => (
            <NavLink
              key={item.label}
              label={item.label}
              ativo={estaAtivo(item)}
              aoClicar={() => irPara(item)}
              variante="mobile"
            />
          ))}

          <a
            className="btn btn-primary"
            href={linkWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuAberto(false)}
          >
            <Icon name="chat" />
            Pedir orçamento no WhatsApp
          </a>
        </nav>
      )}
    </>
  );
}