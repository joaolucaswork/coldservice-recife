// Site configuration - easy to update
export const siteConfig = {
  businessName: "Cold Service Refrigeração",
  shortName: "Cold Service",
  siteUrl: "https://coldservicerefrigeracao.com.br",
  phone: "(81) 98680-4024",
  phoneClean: "81986804024",
  phoneInternational: "+55-81-98680-4024",
  whatsapp: "5581986804024",
  email: "contato@coldservicerefrigeracao.com.br",
  hours: "Segunda a Sábado: 8h às 18h | Emergência: 24h",
  hoursEmergency: "Atendimento de Emergência 24h",
  address: "Rua José Izídio da Silva, 202 - Alto Santo Antônio, Camaragibe - PE, 54762-750",
  addressShort: "Camaragibe e Recife, PE",
  googleMapsCid: "10081969211238456348",
  googleMapsUrl: "https://maps.google.com/?cid=10081969211238456348",
  googleBusinessUrl: "https://maps.google.com/?cid=10081969211238456348",
  social: {
    instagram: "https://www.instagram.com/coldserviceurgencia/",
    facebook: "https://www.facebook.com/coldserviceservicos/",
  },
  geo: {
    latitude: -8.0263242,
    longitude: -34.9893834,
  },
  // Stats for social proof
  stats: {
    clientsServed: "5.000+",
    yearsExperience: "15+",
    warrantyDays: "90",
    responseTime: "2h",
  },
};

// Default content (used when no keyword match)
export const defaultContent = {
  hero: {
    headline: "Conserto de Geladeira, Máquina e Cervejeira Hoje em Recife!",
    subheadline: "Técnico na sua casa ou comércio em até 2 horas para geladeiras, freezers, máquinas de lavar, cervejeiras, expositores e balcão frio. 90 dias de garantia.",
    ctaText: "Chamar Técnico Agora",
    urgencyBadge: "Técnicos disponíveis agora",
  },
  services: {
    highlightedService: null,
  },
};

// DTR content mappings
export const dtrMappings = {
  // Brand keywords
  "conserto-geladeira-brastemp": {
    category: "brand",
    hero: {
      headline: "Sua Brastemp Parou? Resolvemos Hoje!",
      subheadline: "Conserto de geladeira Brastemp na sua casa. Sai gelando de novo no mesmo dia, com 90 dias de garantia.",
      ctaText: "Chamar Especialista Brastemp",
      urgencyBadge: "Técnico Brastemp disponível",
    },
    services: {
      highlightedService: "brastemp",
    },
  },
  "conserto-geladeira-electrolux": {
    category: "brand",
    hero: {
      headline: "Electrolux com Problema? Consertamos Hoje!",
      subheadline: "Sua Electrolux parou de gelar, faz barulho ou congela tudo? Técnico em domicílio hoje, com 90 dias de garantia.",
      ctaText: "Chamar Especialista Electrolux",
      urgencyBadge: "Técnico Electrolux disponível",
    },
    services: {
      highlightedService: "electrolux",
    },
  },
  "conserto-geladeira-consul": {
    category: "brand",
    hero: {
      headline: "Consul Não Gela? Resolvemos Hoje!",
      subheadline: "Consul fraca, vazando água ou com motor direto? Consertamos na sua casa hoje, com 90 dias de garantia.",
      ctaText: "Chamar Especialista Consul",
      urgencyBadge: "Técnico Consul disponível",
    },
    services: {
      highlightedService: "consul",
    },
  },
  "conserto-geladeira-lg": {
    category: "brand",
    hero: {
      headline: "LG com Defeito? Consertamos Hoje!",
      subheadline: "LG não gela embaixo, apita ou desliga sozinha? Diagnóstico na sua casa e conserto no dia, com 90 dias de garantia.",
      ctaText: "Chamar Especialista LG",
      urgencyBadge: "Técnico LG disponível",
    },
    services: {
      highlightedService: "lg",
    },
  },
  "conserto-geladeira-samsung": {
    category: "brand",
    hero: {
      headline: "Samsung com Problema? Resolvemos Hoje!",
      subheadline: "Samsung Frost Free sem gelar, com gelo acumulado ou painel travado? Técnico na sua casa hoje, com 90 dias de garantia.",
      ctaText: "Chamar Especialista Samsung",
      urgencyBadge: "Técnico Samsung disponível",
    },
    services: {
      highlightedService: "samsung",
    },
  },
  // Problem keywords
  "geladeira-nao-gela": {
    category: "problem",
    hero: {
      headline: "Geladeira Não Gela? Consertamos Hoje!",
      subheadline: "Não deixe seus alimentos estragarem! Técnico em até 2 horas. Garantia de 90 dias.",
      ctaText: "Resolver Meu Problema Agora",
      urgencyBadge: "Técnico a caminho em 2h",
    },
    services: {
      highlightedService: "diagnostico",
    },
  },
  "geladeira-fazendo-barulho": {
    category: "problem",
    hero: {
      headline: "Geladeira Fazendo Barulho Estranho?",
      subheadline: "Pode ser sinal de problema grave! Técnico em até 2 horas na sua casa, com 90 dias de garantia.",
      ctaText: "Agendar Diagnóstico Agora",
      urgencyBadge: "Técnico disponível hoje",
    },
    services: {
      highlightedService: "diagnostico",
    },
  },
  "geladeira-vazando-agua": {
    category: "problem",
    hero: {
      headline: "Geladeira Vazando Água? Resolvemos Hoje!",
      subheadline: "Evite danos maiores! Técnico em até 2 horas. Garantia de 90 dias.",
      ctaText: "Resolver Vazamento Agora",
      urgencyBadge: "Atendimento emergencial",
    },
    services: {
      highlightedService: "diagnostico",
    },
  },
  // Generic keywords
  "conserto-geladeira-recife": {
    category: "generic",
    hero: {
      headline: "Conserto de Geladeira em Recife - Mesmo Dia!",
      subheadline: "Técnico na sua casa em até 2 horas. Todas as marcas. Garantia de 90 dias.",
      ctaText: "Chamar Técnico Agora",
      urgencyBadge: "Atendimento hoje",
    },
    services: {
      highlightedService: null,
    },
  },
  "assistencia-tecnica-geladeira": {
    category: "generic",
    hero: {
      headline: "Assistência Técnica de Geladeira em Recife",
      subheadline: "Especialistas em todas as marcas. Atendimento em até 2 horas com garantia de 90 dias.",
      ctaText: "Solicitar Visita Técnica",
      urgencyBadge: "Técnicos disponíveis",
    },
    services: {
      highlightedService: null,
    },
  },
  // New equipment keywords
  "conserto-maquina-lavar": {
    category: "service",
    hero: {
      headline: "Máquina de Lavar Parou? Consertamos Hoje!",
      subheadline: "Especialistas em máquinas de lavar roupas de todas as marcas. Atendimento em até 2 horas. Garantia de 90 dias.",
      ctaText: "Chamar Técnico Agora",
      urgencyBadge: "Técnico disponível hoje",
    },
    services: {
      highlightedService: "maquina-lavar",
    },
  },
  "conserto-cervejeira": {
    category: "service",
    hero: {
      headline: "Cervejeira com Defeito? Resolvemos Hoje!",
      subheadline: "Conserto de cervejeiras residenciais e comerciais. Cerveja sempre gelada. Garantia de 90 dias.",
      ctaText: "Chamar Técnico Agora",
      urgencyBadge: "Técnico disponível hoje",
    },
    services: {
      highlightedService: "cervejeira",
    },
  },
  "conserto-expositor": {
    category: "service",
    hero: {
      headline: "Expositor Não Gela? Consertamos Hoje!",
      subheadline: "Especialistas em expositores refrigerados para seu comércio. Atendimento rápido. Garantia de 90 dias.",
      ctaText: "Chamar Técnico Agora",
      urgencyBadge: "Atendimento comercial rápido",
    },
    services: {
      highlightedService: "expositor",
    },
  },
  "conserto-balcao-frio": {
    category: "service",
    hero: {
      headline: "Balcão Frio com Problema? Resolvemos Hoje!",
      subheadline: "Conserto de balcões frios e refrigerados para bares, padarias e mercados. Garantia de 90 dias.",
      ctaText: "Chamar Técnico Agora",
      urgencyBadge: "Atendimento comercial rápido",
    },
    services: {
      highlightedService: "balcao-frio",
    },
  },
};

// Services data
export const services = [
  {
    id: "diagnostico",
    title: "Conserto de Geladeira",
    description: "Descobrimos o defeito na hora e entregamos sua geladeira gelando de novo no mesmo dia.",
    icon: "wrench",
    href: "/servicos/conserto-de-geladeira",
  },
  {
    id: "brastemp",
    title: "Especialistas em Brastemp",
    description: "Brastemp que não gela, congela demais ou faz barulho alto? Consertamos sem tirar da sua cozinha.",
    icon: "star",
    href: "/marcas/brastemp",
  },
  {
    id: "electrolux",
    title: "Especialistas em Electrolux",
    description: "Electrolux vazando água, com motor direto ou sem gelar? Resolvemos em domicílio no mesmo dia.",
    icon: "star",
    href: "/marcas/electrolux",
  },
  {
    id: "consul",
    title: "Especialistas em Consul",
    description: "Consul fraca, com freezer ok mas geladeira quente? Diagnóstico rápido e conserto na hora.",
    icon: "star",
    href: "/marcas/consul",
  },
  {
    id: "lg",
    title: "Especialistas em LG",
    description: "LG Inverter que apita, não gela ou desliga sozinha? Técnico especializado em domicílio.",
    icon: "star",
    href: "/marcas/lg",
  },
  {
    id: "samsung",
    title: "Especialistas em Samsung",
    description: "Samsung com gelo acumulado, display piscando ou sem gelar embaixo? Conserto na sua casa.",
    icon: "star",
    href: "/marcas/samsung",
  },
  {
    id: "freezer",
    title: "Conserto de Freezer",
    description: "Freezer horizontal ou vertical sem congelar? Consertamos no local, residencial e comercial.",
    icon: "shield",
    href: "/servicos/conserto-de-freezer",
  },
  {
    id: "maquina-lavar",
    title: "Máquina de Lavar Roupas",
    description: "Máquina que não liga, não centrifuga, bate muito ou vaza água? Consertamos em domicílio, todas as marcas.",
    icon: "wrench",
    href: "/servicos/conserto-de-maquina-de-lavar",
  },
  {
    id: "cervejeira",
    title: "Cervejeiras",
    description: "Conserto de cervejeiras residenciais e comerciais. Cerveja sempre na temperatura ideal.",
    icon: "star",
    href: "/servicos/conserto-de-cervejeira",
  },
  {
    id: "expositor",
    title: "Expositores",
    description: "Manutenção e conserto de expositores refrigerados para o seu comércio.",
    icon: "shield",
    href: "/servicos/conserto-de-expositor",
  },
  {
    id: "balcao-frio",
    title: "Balcão Frio",
    description: "Conserto de balcões frios e refrigerados para bares, padarias e mercados.",
    icon: "clock",
    href: "/servicos/conserto-de-balcao-frio",
  },
  {
    id: "emergencia",
    title: "Atendimento de Emergência",
    description: "Conserto urgente para sua geladeira ou equipamento comercial no mesmo dia.",
    icon: "clock",
    href: "/regioes/recife",
  },
];

// Differentials data
export const differentials = [
  {
    title: "Atendimento Rápido",
    description: "Chegamos em até 2 horas na região de Recife.",
    icon: "clock",
  },
  {
    title: "Técnicos Especializados",
    description: "Profissionais treinados nas principais marcas do mercado.",
    icon: "user",
  },
  {
    title: "Garantia de Serviço",
    description: "Se o mesmo defeito voltar em 90 dias, a gente volta sem custo.",
    icon: "shield",
  },
  {
    title: "Só Conserto, Sem Venda de Peça",
    description: "Não vendemos peça por fora. Você paga pelo aparelho consertado e funcionando na sua casa.",
    icon: "check",
  },
  {
    title: "Orçamento Transparente",
    description: "Sem surpresas. Você aprova antes de iniciar o serviço.",
    icon: "document",
  },
  {
    title: "Pagamento Facilitado",
    description: "Aceitamos cartão, PIX e parcelamento.",
    icon: "credit-card",
  },
];

// Testimonials data
export const testimonials = [
  {
    id: 1,
    name: "Maria Silva",
    neighborhood: "Boa Viagem",
    rating: 5,
    comment: "Minha geladeira Brastemp parou de gelar numa sexta à noite. Liguei sábado de manhã e em 2 horas o técnico já estava aqui. Problema resolvido no mesmo dia! Super recomendo.",
    service: "Conserto Brastemp",
    date: "Janeiro 2026",
  },
  {
    id: 2,
    name: "João Santos",
    neighborhood: "Casa Forte",
    rating: 5,
    comment: "Profissionais muito competentes. Achei que ia ter que comprar geladeira nova, mas eles consertaram a minha Electrolux por um preço justo. Funcionando perfeitamente há 3 meses!",
    service: "Conserto Electrolux",
    date: "Janeiro 2026",
  },
  {
    id: 3,
    name: "Ana Costa",
    neighborhood: "Imbiribeira",
    rating: 5,
    comment: "Atendimento no domingo de emergência! A geladeira não estava gelando e eu tinha muita comida. Eles vieram rápido e resolveram. Salvaram minha semana! Obrigada Cold Service!",
    service: "Emergência Domingo",
    date: "Janeiro 2026",
  },
  {
    id: 4,
    name: "Carlos Oliveira",
    neighborhood: "Espinheiro",
    rating: 5,
    comment: "Já é a terceira vez que chamo a Cold Service. Atendimento sempre impecável, técnicos educados e o serviço é garantido. Indico de olhos fechados para toda Recife!",
    service: "Cliente Fiel",
    date: "Dezembro 2025",
  },
  {
    id: 5,
    name: "Fernanda Almeida",
    neighborhood: "Graças",
    rating: 5,
    comment: "O técnico explicou tudo direitinho, mostrou o problema e o preço foi justo. Geladeira Samsung voltou a funcionar perfeitamente! Sem enrolação.",
    service: "Conserto Samsung",
    date: "Janeiro 2026",
  },
  {
    id: 6,
    name: "Roberto Lima",
    neighborhood: "Aflitos",
    rating: 5,
    comment: "Geladeira fazendo um barulho estranho há dias. Chamei a Cold Service, o técnico identificou o problema rapidamente. Serviço rápido e com garantia. Recomendo!",
    service: "Diagnóstico + Reparo",
    date: "Dezembro 2025",
  },
];

// FAQ data
export const faqItems = [
  {
    question: "Quanto custa o conserto de geladeira?",
    answer: "O valor varia de R$ 150 a R$ 600 conforme o equipamento e o problema. Você só paga se aprovar o serviço. Ligue agora e descubra o valor exato para o seu caso!",
  },
  {
    question: "Vocês conseguem atender hoje mesmo?",
    answer: "Sim! Na maioria dos casos, nosso técnico chega em até 2 horas após o contato. Trabalhamos de segunda a sábado das 8h às 18h, e atendemos emergências aos domingos e feriados.",
  },
  {
    question: "E se o problema voltar depois do conserto?",
    answer: "Oferecemos garantia exclusiva do conserto realizado por 90 dias. Se qualquer problema relacionado ao serviço executado ocorrer nesse período, voltamos sem custo adicional. Sua tranquilidade é garantida!",
  },
  {
    question: "Vocês vendem peças?",
    answer: "Não. Aqui você contrata o conserto com o aparelho gelando de novo. Não vendemos peça por fora.",
  },
  {
    question: "Preciso levar a geladeira até vocês?",
    answer: "Não! O técnico vai até sua casa ou comércio com a ferramenta completa e resolve na hora. Você não precisa levar nem trazer nada.",
  },
  {
    question: "Quais formas de pagamento vocês aceitam?",
    answer: "Aceitamos PIX, dinheiro, cartão de débito e crédito (com parcelamento em até 12x). Você escolhe a forma que for mais conveniente!",
  },
  {
    question: "Vocês atendem meu bairro?",
    answer: "Atendemos toda Recife e região metropolitana: Boa Viagem, Casa Forte, Espinheiro, Graças, Imbiribeira, Camaragibe, São Lourenço da Mata e muito mais. Se você está na Grande Recife, atendemos você!",
  },
  {
    question: "Vale a pena consertar ou é melhor comprar uma geladeira nova?",
    answer: "Na maioria dos casos, o conserto é muito mais econômico! Nosso técnico faz uma avaliação honesta e só recomenda o conserto se for vantajoso para você. Se não valer a pena, avisamos. Confiança é nosso maior valor.",
  },
  {
    question: "Vocês consertam máquina de lavar, cervejeira, expositor e balcão frio?",
    answer: "Sim! Além de geladeiras, consertamos máquinas de lavar roupas, cervejeiras, expositores refrigerados e balcões frios, residenciais e comerciais. Atendimento em domicílio em toda Recife com 90 dias de garantia.",
  },
];

// Google reviews summary — fallback usado quando GOOGLE_PLACES_API_KEY não está
// configurada ou a API está indisponível. Os dados reais vêm de getGoogleBusinessData().
// `testimonials` acima também serve como fallback da lista de reviews.
export const googleReviews = {
  rating: 4.9,
  totalReviews: 247,
  url: "https://maps.google.com/?cid=10081969211238456348",
};

// Brands we service (with official brand colors)
export const brands = [
  { id: "brastemp", name: "Brastemp", logo: "/brands/brastemp.svg", color: "#E31937" },
  { id: "electrolux", name: "Electrolux", logo: "/brands/electrolux.svg", color: "#041E42" },
  { id: "consul", name: "Consul", logo: "/brands/consul.svg", color: "#00A0DF" },
  { id: "lg", name: "LG", logo: "/brands/lg.svg", color: "#A50034" },
  { id: "samsung", name: "Samsung", logo: "/brands/samsung.svg", color: "#1428A0" },
  { id: "panasonic", name: "Panasonic", logo: "/brands/panasonic.svg", color: "#0F58A8" },
  { id: "midea", name: "Midea", logo: "/brands/midea.svg", color: "#00A0AF" },
];

// Service areas in Recife
export const serviceAreas = {
  zones: [
    {
      name: "Zona Sul",
      neighborhoods: [
        "Boa Viagem", "Pina", "Imbiribeira", "Ipsep", "Ibura", "Jordão",
        "Cohab", "Brasília Teimosa", "Areias"
      ],
    },
    {
      name: "Zona Norte",
      neighborhoods: [
        "Casa Amarela", "Casa Forte", "Parnamirim", "Tamarineira", "Graças",
        "Espinheiro", "Aflitos", "Derby", "Jaqueira", "Santana"
      ],
    },
    {
      name: "Zona Oeste",
      neighborhoods: [
        "Várzea", "Cordeiro", "Madalena", "Torre", "Engenho do Meio",
        "Iputinga", "Cidade Universitária", "Caxangá"
      ],
    },
    {
      name: "Centro",
      neighborhoods: [
        "Boa Vista", "Santo Amaro", "São José", "Recife Antigo",
        "Soledade", "Coelhos", "Ilha do Leite"
      ],
    },
    {
      name: "Região Metropolitana",
      neighborhoods: [
        "Camaragibe", "Olinda", "Jaboatão dos Guararapes", "São Lourenço da Mata", "Paulista", "Abreu e Lima", "Paudalho"
      ],
    },
  ],
};

// How it works steps
export const howItWorksSteps = [
  {
    number: "01",
    title: "Você Liga ou Chama no WhatsApp",
    description: "Descreva o problema do seu equipamento. Atendimento 24h para emergências.",
    icon: "phone",
  },
  {
    number: "02",
    title: "Técnico Vai Até Você",
    description: "Em até 2 horas, um técnico especializado chega na sua casa para avaliar o problema.",
    icon: "truck",
  },
  {
    number: "03",
    title: "Orçamento Sem Compromisso",
    description: "Você aprova o orçamento antes de qualquer serviço. Sem surpresas, sem taxas ocultas.",
    icon: "document",
  },
  {
    number: "04",
    title: "Problema Resolvido com Garantia",
    description: "Consertamos seu equipamento na hora. 90 dias de garantia no serviço realizado.",
    icon: "check",
  },
];

// Trust badges
export const trustBadges = [
  {
    icon: "clock",
    title: "Atendimento em 2h",
    description: "Técnico na sua casa rapidamente",
  },
  {
    icon: "shield",
    title: "Garantia de 90 Dias",
    description: "No serviço de conserto realizado",
  },
  {
    icon: "document",
    title: "Orçamento Transparente",
    description: "Sem surpresas, você aprova antes",
  },
  {
    icon: "star",
    title: "15+ Anos de Experiência",
    description: "Mais de 5.000 clientes satisfeitos",
  },
];
