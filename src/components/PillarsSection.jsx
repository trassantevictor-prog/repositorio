// src/components/PillarsSection.jsx
// ============================================================
// O QUE FAZ: Seção "Como atuamos" com os 7 pilares da operação.
// Cada pilar é uma imagem (os slides do Instagram da CADMAN).
// No espaço que sobra na última linha fica o livro da Amazon.
//
// CONCEITOS:
//   1. useState: guarda qual imagem está ampliada (ou null).
//   2. useEffect: com a imagem ampliada, trava a rolagem da página
//      e deixa fechar com a tecla Esc.
//   3. .map(): os 7 cards nascem de uma lista, sem repetir código.
//
// ATENÇÃO: o id "como-atuamos" abaixo é o mesmo usado no menu do
// Header.jsx. Se mudar um, mude o outro.
// ============================================================

import { useState, useEffect } from "react";

// Link do livro (o mesmo que está na bio do Instagram da CADMAN)
const LINK_AMAZON = "https://www.amazon.com.br/dp/B0HLWJWZJP";

// Os 7 pilares. A "imagem" é o arquivo que está em public/images.
// A "descricao" não aparece na tela: serve de texto alternativo
// (acessibilidade e Google), já que o texto está dentro da imagem.
const PILARES = [
  {
    numero: "01",
    titulo: "Comunicação em tempo real",
    imagem: "/images/01.jpg",
    descricao: "Equipe sem rádio é equipe perdida. Na CADMAN cada posição se fala o tempo todo.",
  },
  {
    numero: "02",
    titulo: "Controle de acesso rigoroso",
    imagem: "/images/02.jpg",
    descricao: "Quem entra, quando entra e por onde entra. Lista, pulseira e credencial. Nada passa despercebido.",
  },
  {
    numero: "03",
    titulo: "Equipe qualificada, não barata",
    imagem: "/images/03.jpg",
    descricao: "Quem contrata pelo menor preço paga caro depois. Segurança é preparo, postura e experiência. Não é custo, é investimento.",
  },
  {
    numero: "04",
    titulo: "Posicionamento estratégico",
    imagem: "/images/04.jpg",
    descricao: "Não é ficar parado. É estar onde precisa estar: entrada, andar, palco e saída. Cada ponto é uma estratégia.",
  },
  {
    numero: "05",
    titulo: "Saídas de emergência livres",
    imagem: "/images/05.jpg",
    descricao: "Nunca bloqueie. Sempre sinalize. Seu convidado precisa ver a saída mesmo sem procurar por ela.",
  },
  {
    numero: "06",
    titulo: "Postura discreta e firme",
    imagem: "/images/06.jpg",
    descricao: "Segurança boa não aparece, resolve. Sem cena, sem tumulto. Seu convidado nem percebe, mas está protegido.",
  },
  {
    numero: "07",
    titulo: "Estacionamento e saída segura",
    imagem: "/images/07.jpg",
    descricao: "Seu evento só termina quando o último convidado chega em casa seguro. Estacionamento iluminado e acompanhado até o carro.",
  },
];

// Texto alternativo completo de um pilar
const descrever = (pilar) => `Pilar ${pilar.numero}: ${pilar.titulo}. ${pilar.descricao}`;

export default function PillarsSection() {
  // Pilar ampliado no momento (objeto) ou null quando nada está ampliado
  const [ampliado, setAmpliado] = useState(null);

  // Roda sempre que "ampliado" muda. O "return" é a limpeza.
  useEffect(() => {
    if (!ampliado) return;

    const fecharComEsc = (event) => {
      if (event.key === "Escape") setAmpliado(null);
    };

    document.body.style.overflow = "hidden"; // trava a rolagem do fundo
    window.addEventListener("keydown", fecharComEsc);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", fecharComEsc);
    };
  }, [ampliado]);

  return (
    <section id="como-atuamos" className="section">
      <div className="container">
        {/* ---- TÍTULO DA SEÇÃO ---- */}
        <div className="section-heading">
          <span className="label text-primary-color">03 / Metodologia CADMAN</span>
          <h2 className="title-section">Seu evento está seguro ou só parece seguro?</h2>
          <p className="text-lg text-variant">Os 7 pilares da nossa operação</p>
        </div>

        <div className="pillars-grid">
          {/* ---- OS 7 PILARES ----
              Cada card é um <button>: dá para clicar (ou tocar) para
              ampliar e ler o texto da imagem. */}
          {PILARES.map((pilar) => (
            <button
              key={pilar.numero}
              type="button"
              className="pillar-card"
              onClick={() => setAmpliado(pilar)}
              aria-label={`Ampliar pilar ${pilar.numero}: ${pilar.titulo}`}
            >
              <img src={pilar.imagem} alt={descrever(pilar)} loading="lazy" />
            </button>
          ))}

          {/* ---- LIVRO, NO ESPAÇO QUE SOBRA NA ÚLTIMA LINHA ---- */}
          <div className="pillar-book">
            <a
              className="pillar-book-image"
              href={LINK_AMAZON}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ver o livro Segurança Desvendada na Amazon"
            >
              <img
                src="/images/logoamazon.jpg"
                alt="Livro Segurança Desvendada: por dentro da profissão, quem é o quê? Disponível na Amazon."
                loading="lazy"
              />
            </a>

            <div className="pillar-book-text">
              <span className="label text-primary-color">Conteúdo da CADMAN</span>
              <h3 className="title-card">Segurança Desvendada</h3>
              <p className="text-variant">
                Um guia prático para entender as diferentes funções da área de segurança.
              </p>
              <a
                className="btn btn-secondary"
                href={LINK_AMAZON}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver na Amazon
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ---- IMAGEM AMPLIADA (só existe quando "ampliado" tem um pilar) ----
          Clicar fora da imagem, no X ou apertar Esc fecha. */}
      {ampliado && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Pilar ${ampliado.numero}: ${ampliado.titulo}`}
          onClick={() => setAmpliado(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Fechar imagem"
            onClick={() => setAmpliado(null)}
          >
            ×
          </button>
          {/* stopPropagation: clicar NA imagem não fecha, só fora dela */}
          <img
            src={ampliado.imagem}
            alt={descrever(ampliado)}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}