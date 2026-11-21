// src/data/content.js
// ============================================================
// O QUE FAZ: Centraliza TODOS os textos, serviços, pilares e
// eventos do site em arrays e constantes.
//
// CONCEITO: separação de dados e interface ("Separation of
// Concerns"). Os componentes React cuidam de COMO exibir; este
// arquivo cuida do QUE exibir.
//
// POR QUE RESOLVE: sem isso, os textos ficariam espalhados e
// repetidos dentro dos componentes. Se o cliente pedir para
// trocar um serviço, alteramos só aqui. Depois, os componentes
// usam .map() para transformar cada item em HTML — a base do
// React: dados -> interface.
// ============================================================

// ------------------------------------------------------------
// DADOS GLOBAIS DA EMPRESA (também seriam candidatos a vir de
// uma API num projeto real)
// ------------------------------------------------------------
export const EMPRESA = {
  nome: "CADMAN Gestão & Serviços",
  slogan: "Segurança boa não aparece. Resolve.",
  whatsappNumero: "5551991234567",
  endereco: "Rua Mostardeiro, 800 – Moinhos de Vento, Porto Alegre – RS, CEP 90430-001",
};

// Função utilitária (helper) que monta o link do WhatsApp com
// uma mensagem pronta. Clean code: reutilizamos isso em todos os
// botões em vez de repetir a URL longa com encodeURIComponent.
export function montarLinkWhatsApp(mensagem) {
  const mensagemCodificada = encodeURIComponent(mensagem);
  return `https://wa.me/${EMPRESA.whatsappNumero}?text=${mensagemCodificada}`;
}

// ------------------------------------------------------------
// FAIXA DE CREDIBILIDADE (4 selos abaixo do hero)
// "icon" é o nome do ícone do Material Symbols (google fonts)
// ------------------------------------------------------------
export const CREDIBILIDADE = [
  { icon: "verified_user", texto: "Empresa legalizada · CRA-RS ativo" },
  { icon: "military_tech", texto: "Equipe qualificada" },
  { icon: "location_on", texto: "Atuação em Porto Alegre e região" },
  { icon: "tune", texto: "Atendimento sob medida" },
];

// ------------------------------------------------------------
// SERVIÇOS (6 cards) — cada item tem título, descrição, ícone e
// o nome que entra na mensagem do WhatsApp
// ------------------------------------------------------------
export const SERVICOS = [
  {
    icon: "celebration",
    titulo: "Segurança para eventos",
    descricao: "Proteção discreta e preventiva para galas, casamentos, formaturas e eventos corporativos.",
    assunto: "Segurança para eventos",
  },
  {
    icon: "corporate_fare",
    titulo: "Segurança empresarial",
    descricao: "Controle de perímetro, portaria executiva e proteção patrimonial sob medida para sua empresa.",
    assunto: "Segurança empresarial",
  },
  {
    icon: "groups",
    titulo: "Coordenação de equipes",
    descricao: "Liderança em campo com rádio em tempo real, briefing estratégico e gestão de turnos.",
    assunto: "Coordenação de equipes",
  },
  {
    icon: "support_agent",
    titulo: "Apoio operacional",
    descricao: "Suporte logístico e organização de fluxos para bastidores, camarins e áreas técnicas.",
    assunto: "Apoio operacional",
  },
  {
    icon: "badge",
    titulo: "Staff e recepção para eventos",
    descricao: "Atendimento cordial, orientação de convidados e imagem alinhada ao padrão do seu evento.",
    assunto: "Staff e recepção para eventos",
  },
  {
    icon: "qr_code_scanner",
    titulo: "Controle de acesso: lista, pulseira e credencial",
    descricao: "Triagem rigorosa na entrada para garantir que apenas pessoas autorizadas acessem cada setor.",
    assunto: "Controle de acesso",
  },
];

// ------------------------------------------------------------
// OS 7 PILARES DA METODOLOGIA (seção "Como atuamos")
// ------------------------------------------------------------
export const PILARES = [
  { numero: "01", titulo: "Comunicação em tempo real", descricao: "cada posição se comunica o tempo todo, por rádio" },
  { numero: "02", titulo: "Controle de acesso rigoroso", descricao: "quem entra, quando e por onde: lista, pulseira e credencial" },
  { numero: "03", titulo: "Equipe qualificada", descricao: "preparo, postura e experiência; segurança é investimento, não custo" },
  { numero: "04", titulo: "Posicionamento estratégico", descricao: "entrada, andar, palco e saída: cada ponto é uma estratégia" },
  { numero: "05", titulo: "Saídas de emergência livres", descricao: "sinalizadas e desobstruídas, sempre" },
  { numero: "06", titulo: "Postura discreta e firme", descricao: "sem cena e sem tumulto: o convidado nem percebe, mas está protegido" },
  { numero: "07", titulo: "Estacionamento e saída segura", descricao: "acompanhamento até o carro, com estacionamento iluminado" },
];

// ------------------------------------------------------------
// EVENTOS DO PORTFÓLIO (3 cards com imagem)
// ------------------------------------------------------------
export const EVENTOS = [
  {
    tag: "Porto Alegre",
    titulo: "Gala Noturna - Country Club POA",
    imagem: "/images/logo3.jpg",
  },
  {
    tag: "Corporativo",
    titulo: "Recepção Corporativa - Moinhos de Vento",
    imagem: "/images/logodupla.jpg",
  },
  {
    tag: "Operação",
    titulo: "Coordenação Executiva em Campo",
    imagem: "/images/logo1.jpg",
  },
];

// ------------------------------------------------------------
// PÁGINA "SOBRE NÓS": PILARES INSTITUCIONAIS (Missão/Visão/Valores)
// ------------------------------------------------------------
export const PILARES_INSTITUCIONAIS = [
  {
    numero: "01",
    nome: "Missão",
    texto: "Proporcionar tranquilidade e integridade física e patrimonial em eventos e instituições empresariais através de equipes qualificadas, comunicação instantânea e postura estritamente discreta.",
  },
  {
    numero: "02",
    nome: "Visão",
    texto: "Ser a referência máxima de excelência e confiabilidade em gestão e serviços de segurança especializada no Sul do Brasil até 2028, reconhecida pela precisão tática e governança corporativa.",
  },
  {
    numero: "03",
    nome: "Valores",
    texto: "Discrição absoluta, rigor operacional, legalidade inegociável com registro ativo no CRA-RS, lealdade aos objetivos do contratante e prontidão ininterrupta 24 horas por dia.",
  },
];

// ------------------------------------------------------------
// PÁGINA "SOBRE NÓS": 4 DIFERENCIAIS OPERACIONAIS
// ------------------------------------------------------------
export const DIFERENCIAIS = [
  {
    icon: "gavel",
    titulo: "100% Legalizada & Registrada",
    descricao: "Registro CRA-RS ativo, cumprimento rigoroso da legislação vigente e conformidade trabalhista total para assegurar blindagem jurídica completa ao contratante.",
  },
  {
    icon: "badge",
    titulo: "Equipe Altamente Qualificada",
    descricao: "Profissionais submetidos a criteriosa checagem de antecedentes cíveis e criminais, constante treinamento de conduta sóbria e primeiros socorros avançados.",
  },
  {
    icon: "headset_mic",
    titulo: "Comunicação em Tempo Real",
    descricao: "Rede de radiocomunicação dedicada em frequência fechada com fones tubulares acústicos e coordenação de supervisores táticos ininterrupta durante todo o evento.",
  },
  {
    icon: "tune",
    titulo: "Orçamento Sob Medida",
    descricao: "Análise minuciosa de vulnerabilidades para desenhar uma operação personalizada que otimiza custos operacionais sem abrir mão da proteção máxima.",
  },
];

// ------------------------------------------------------------
// LINK DO LIVRO (seção de conteúdo)
// ------------------------------------------------------------
export const LIVRO = {
  titulo: "Segurança Desvendada — Por dentro da profissão: quem é o quê?",
  descricao: "Um guia direto ao ponto sobre os bastidores da segurança privada, funções operacionais e o que realmente diferencia uma equipe preparada de uma aparência improvisada.",
  link: "https://www.amazon.com.br/dp/B0HLWJWZJP",
};
