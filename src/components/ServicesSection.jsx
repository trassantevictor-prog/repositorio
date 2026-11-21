// src/components/ServicesSection.jsx
// ============================================================
// O QUE FAZ: Grade com os 6 serviços da empresa. Cada card tem
// ícone, título, descrição e link "Pedir orçamento" que abre o
// WhatsApp com a mensagem JÁ contextualizada (cada serviço abre
// com o texto do seu próprio serviço).
//
// CONCEITO: .map() + interpolação de dados na prop "href".
// O link do WhatsApp é montado em tempo de renderização para
// cada serviço — os dados (content.js) alimentam o comportamento.
//
// POR QUE RESOLVE: o cliente não precisa nem digitar a mensagem;
// um clique já chega no WhatsApp da empresa dizendo qual serviço
// ele quer — aumenta muito a chance de conversão.
// ============================================================

import Icon from "./Icon";
import SectionHeading from "./SectionHeading";
import { SERVICOS, montarLinkWhatsApp } from "../data/content";

export default function ServicesSection() {
  return (
    // id="servicos" -> o botão "Ver serviços" do Hero rola até aqui.
    // CONCEITO: atributos HTML normais funcionam igual no JSX,
    // mas alguns mudam de nome (class -> className, for -> htmlFor)
    // porque "class" e "for" são palavras reservadas do JavaScript.
    <section className="section" id="servicos">
      <div className="container">
        <SectionHeading
          kicker="02 / Portfólio Operacional"
          title="Nossos Serviços"
        />

        {/* Subtítulo explicativo da seção */}
        <p className="text-lg text-variant section-subtitle">
          Soluções integradas de segurança, coordenação e apoio para eventos e empresas.
        </p>

        {/* ======================================================
            GRADE DE SERVIÇOS: map() sobre o array SERVICOS.
            Cada item vira um <article> (tag semântica de card).
            key={servico.titulo}: usamos o próprio título como key
            porque é único e estável (melhor que o índice).
            ====================================================== */}
        <div className="grid">
          {SERVICOS.map((servico) => (
            <article className="card" key={servico.titulo}>
              {/* Ícone do serviço */}
              <div className="card-icon">
                <Icon name={servico.icon} />
              </div>

              {/* Título e descrição vêm direto dos dados */}
              <h3 className="title-card">{servico.titulo}</h3>
              <p className="text-variant">{servico.descricao}</p>

              {/* Link do WhatsApp montado COM O ASSUNTO DESTE serviço.
                  `${ }` é template string do JavaScript: monta texto
                  misturando texto fixo com variáveis. */}
              <a
                className="link-arrow"
                href={montarLinkWhatsApp(`Olá, gostaria de pedir orçamento para ${servico.assunto}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Pedir orçamento
                <Icon name="arrow_forward" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
