export type ServiceCategory = 'harmonizacao' | 'rejuvenescimento' | 'corporal-integrativa';

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  categoryLabel: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
}

export interface BeforeAfterItem {
  id: string;
  procedure: string;
  category: ServiceCategory;
  caption: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  isIllustrative: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface DaySchedule {
  open: boolean;
  /** Formato HH:mm */
  start: string;
  /** Formato HH:mm */
  end: string;
  label: string;
}

/**
 * CONFIGURAÇÃO CENTRAL — CLÍNICA DRA. MARIANA HARKBART (MH CLINIC)
 * Altere dados institucionais, contatos, horários editáveis, serviços e SEO em um único lugar.
 */
export const CLINIC_CONFIG = {
  siteUrl: 'https://bioclinic-producao.vercel.app', // URL ativa na hospedagem Vercel
  name: 'Clínica Dra. Mariana Harkbart — Harmonização Facial e Rejuvenescimento',
  shortBrand: 'MH Clinic',
  displayTitle: 'Dra. Mariana Harkbart',
  legalName: 'M. R. H. Estética Avançada Ltda',
  cnpj: '27.526.693/0001-07',
  companySize: 'ME',
  cnae: '96.02-5-02 — Atividades de estética e cuidados com a beleza',
  tagline: 'Harmonização facial, rejuvenescimento e saúde integrativa com elegância e cuidado individualizado.',
  specialty: 'Harmonização Facial, Rejuvenescimento Facial e Corporal e Saúde Integrativa',
  focusAreas: [
    'Harmonização Facial',
    'Rejuvenescimento Facial',
    'Rejuvenescimento Corporal',
    'Saúde Integrativa',
  ] as const,
  professional: {
    name: 'Dra. Mariana Harkbart',
    role: 'Profissional Responsável',
    registration: 'CRBM 20177 — CRBM-BA',
    editorialImage: '/images/mh-about-editorial.jpg',
    editorialImageAlt:
      'Composição editorial de estética avançada e saúde integrativa — Clínica Dra. Mariana Harkbart',
  },
  logo: {
    src: '/images/logo-mh-full.jpg',
    markSrc: '/images/logo-mh-mark.png',
    alt: 'Logotipo oficial MH Clinic — Clínica Dra. Mariana Harkbart',
  },
  hero: {
    desktopImage: '/images/mh-hero-desktop.jpg',
    mobileImage: '/images/mh-hero-mobile.jpg',
    editorialCardImage: '/images/mh-about-editorial.jpg',
    mainImageAlt:
      'Ambiente editorial de harmonização facial, rejuvenescimento e saúde integrativa — MH Clinic em Vitória da Conquista - BA',
  },
  contact: {
    whatsappDisplay: '+55 77 9989-2025',
    whatsappInternational: '557799892025',
    whatsappBaseUrl: 'https://wa.me/557799892025',
    /** Telefone alternativo identificado nos materiais (não configurado como WhatsApp) */
    altPhoneDisplay: '(77) 98857-1073',
    altPhoneHref: 'tel:+5577988571073',
    emailCommercial: 'comercial.marianaharkbart@gmail.com',
    emailInstitutional: 'institutoharmonizarvc@gmail.com',
    address: {
      building: 'Centro Médico Otávio Santos',
      street: 'Avenida Otávio Santos',
      /** Campo preparado para confirmação posterior entre 227 ou 223 */
      number: '',
      complement: '5º andar, Sala 501',
      neighborhood: 'Recreio',
      city: 'Vitória da Conquista',
      state: 'BA',
      stateFull: 'Bahia',
      /** Campo preparado para confirmação posterior entre 45020-310 ou 45020-750 */
      postalCode: '',
      country: 'BR',
      full: 'Centro Médico Otávio Santos — Avenida Otávio Santos, 5º andar, Sala 501, Recreio, Vitória da Conquista - BA',
    },
    mapsShareUrl: 'https://maps.app.goo.gl/TjUTFV5BkANfPvb96?g_st=ac',
    mapsEmbedUrl:
      'https://maps.google.com/maps?cid=17559697157193031385&hl=pt-BR&z=17&output=embed',
  },
  social: {
    instagram: {
      label: '@dramarianaharkbart',
      url: 'https://www.instagram.com/dramarianaharkbart/',
    },
    tiktok: {
      label: '@dra.marianaharkbart',
      url: 'https://www.tiktok.com/@dra.marianaharkbart',
    },
    facebook: {
      label: 'Dra. Mari',
      /** Preencha quando houver URL oficial confirmada do perfil */
      url: '',
    },
    youtube: {
      label: 'YouTube',
      /** Estrutura preparada para adicionar o canal quando confirmado */
      url: '',
    },
  },
  reviews: {
    googleReviewUrl:
      'https://www.google.com/search?sca_esv=2849312dd47579c7&hl=pt-BR&authuser=0&sxsrf=AKL5yDgbCFgqU7mp78kTDXonKxwuJHLhXA:1796135141352&q=avalia%C3%A7%C3%B5es+sobre+cl%C3%ADnica+dra.+mariana+harkbart+%F0%9F%A6%8B+harmoniza%C3%A7%C3%A3o+facial+e+rejuvenescimento+vit%C3%B3ria+da+conquista&uds=AE2AFga3-KJMY8iC2KCV_cRuRVYCfPdw9s5FO_svDhdygjH5Q9Nk0Qf_3qGNKopam8wEI5J-rm8JSOanrKsjm46vJDyCA-LFbN0TvNmnMFJyfIHUlBefuDhCerevqPjT_dzk7iv5aOU-5BUXWPA1FgoChNqPuKISYP7JM_r0SicyX_Lys0IvKGKS4mPWyvo8bA1jqlRc2P8azqMipLdYGTSSmorn9I7Oh-gozEMgrRmtW5ahM6xEK8TUstApVe1lXTZfYTMMtUsKDe5wWmiyPDUrhwQXLixqtgDYyifNgJ4oj-VI58Tn_6CFAR5c4ARTgI_bEQGZTGjX8TI3cY4UWGOfK3rO7CcshL1shWjUOpzUenYcORi4GG08kIClacwG3-dk6EGTs4rTv0c07f5kyVcD6JfWDTVMSDo9IbeOoyirFC5wEnxBkvWjSau0fHUFSBw-B1Ly6S0fGdr3hSg34zhVW8FUhT2kWeuMLP7fzvtD7RE65uuK1989K5sZvLDiQFlLWzMmozWHcohcdV2ay5fOfYksZU-dpThde8JcAeGs4DpsFCIwi6Nfgnqxsz71HKL4Ou1SMLgQVXbGaPeA-iZbdG_noah86Qtg71om0aWk4dqYWUg-3y_E0Ep-AJvcCD24veQ9zDCqRA-PFShcPPzbh1ZOHDO-xLHpydne8WUMYeRrMmEfZldEAkyCYhASFvuc6CoDzcj-kM614HLsIjTQExT7SiohYa4P04OwUosl7n_e0TGmFzk&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95c2ndRyi6p7LY-6hIw3QIqbnk2XgdxBVDJ0A0WWaiz6pgQM-e2OIuCHEGyHKm-E_lutb07maAVSpUbMoXAUNsZllVRMgncVKidEBawBfU6jthVp06rQDJBQs35jWA8YhlcvOMn9Ypkm0AB9Zi0K3jD0np8Of0yhD683akkf_ekujNvO3G_KFYLJAvI62e5mO-tBU5zx8E17z11qYIIflMK5N3hioq&sa=X&ved=2ahUKEwjngcbotLKYAxXDpZUCHY4yL5sQk8gLegQILhAB&ictx=1&stq=1&cs=1&lei=5dgOa6f7FMPL1sQPjuW82Qk#ebo=1',
  },
  seo: {
    title:
      'Dra. Mariana Harkbart | Harmonização Facial e Rejuvenescimento em Vitória da Conquista - BA',
    description:
      'Clínica Dra. Mariana Harkbart (MH Clinic — CRBM 20177) em Vitória da Conquista - BA. Harmonização Facial, Full Face, Rejuvenescimento Facial e Corporal, Preenchimentos, Bioestimuladores de Colágeno, Fios de Sustentação e Saúde Integrativa.',
    keywords:
      'harmonização facial em Vitória da Conquista - BA, clínica de harmonização facial em Vitória da Conquista - BA, rejuvenescimento facial em Vitória da Conquista - BA, rejuvenescimento corporal em Vitória da Conquista - BA, preenchimento facial em Vitória da Conquista - BA, bioestimulador de colágeno em Vitória da Conquista - BA, fios de sustentação em Vitória da Conquista - BA, saúde integrativa em Vitória da Conquista - BA, harmonização facial Full Face em Vitória da Conquista - BA, Dra. Mariana Harkbart, MH Clinic',
    ogImage: '/og-image.jpg?v=mh1',
    themeColor: '#461E2A',
  },
  /**
   * PARÂMETROS EDITÁVEIS DE AGENDAMENTO E HORÁRIOS
   * Nota institucional: devido à divergência entre fontes externas (Google Maps x WhatsApp Business),
   * a exibição pública utiliza mensagem genérica de consulta pelo WhatsApp.
   * Os parâmetros `weeklyHours` abaixo servem como configuração técnica editável para o formulário
   * de solicitação de agendamento (com confirmação final realizada pela equipe no WhatsApp).
   */
  schedule: {
    publicHoursNotice: 'Entre em contato pelo WhatsApp para consultar os horários de atendimento.',
    slotIntervalMinutes: 30,
    lastSlotBeforeCloseMinutes: 30,
    maxMonthsAhead: 3,
    blockedDates: [] as string[],
    unavailableSlotsByDate: {} as Record<string, string[]>,
    unavailableSlotsWeekly: {} as Record<number, string[]>,
    /** Dias da semana (editáveis conforme confirmação oficial da clínica): 0 = Domingo ... 6 = Sábado */
    weeklyHours: {
      0: { open: false, start: '', end: '', label: 'Fechado' },
      1: { open: true, start: '09:00', end: '18:00', label: '09h00 às 18h00 (sujeito a confirmação)' },
      2: { open: true, start: '09:00', end: '18:00', label: '09h00 às 18h00 (sujeito a confirmação)' },
      3: { open: true, start: '09:00', end: '18:00', label: '09h00 às 18h00 (sujeito a confirmação)' },
      4: { open: true, start: '09:00', end: '18:00', label: '09h00 às 18h00 (sujeito a confirmação)' },
      5: { open: true, start: '09:00', end: '18:00', label: '09h00 às 18h00 (sujeito a confirmação)' },
      6: { open: true, start: '09:00', end: '12:00', label: '09h00 às 12h00 (sujeito a confirmação)' },
    } as Record<number, DaySchedule>,
  },
} as const;

export const NAV_LINKS = [
  { id: 'inicio', label: 'Início' },
  { id: 'procedimentos', label: 'Procedimentos' },
  { id: 'sobre', label: 'Dra. Mariana' },
  { id: 'antes-e-depois', label: 'Resultados' },
  { id: 'avaliacoes', label: 'Avaliações' },
  { id: 'agendamento', label: 'Agendamento' },
  { id: 'contato', label: 'Contato' },
  { id: 'faq', label: 'FAQ' },
] as const;

/**
 * 11 PROCEDIMENTOS OFICIAIS — CLÍNICA DRA. MARIANA HARKBART
 */
export const SERVICES: ServiceItem[] = [
  // CATEGORIA 1 — HARMONIZAÇÃO & CONTORNOS FACIAIS
  {
    id: 'harmonizacao-facial',
    name: 'Harmonização Facial',
    category: 'harmonizacao',
    categoryLabel: 'Harmonização Facial',
    shortDescription:
      'Procedimentos voltados à harmonização e valorização das características faciais, respeitando a naturalidade e as proporções de cada rosto.',
    image: '/images/proc-harmonizacao-facial.jpg',
    imageAlt: 'Harmonização Facial em Vitória da Conquista - BA — Clínica Dra. Mariana Harkbart',
  },
  {
    id: 'harmonizacao-facial-full-face',
    name: 'Harmonização Facial Full Face',
    category: 'harmonizacao',
    categoryLabel: 'Harmonização Facial',
    shortDescription:
      'Abordagem de harmonização facial que considera o conjunto das características do rosto em um planejamento integrado e individualizado.',
    image: '/images/proc-full-face.jpg',
    imageAlt: 'Harmonização Facial Full Face em Vitória da Conquista - BA — MH Clinic',
  },
  {
    id: 'preenchimentos-faciais',
    name: 'Preenchimentos Faciais',
    category: 'harmonizacao',
    categoryLabel: 'Harmonização Facial',
    shortDescription:
      'Procedimentos voltados à harmonização e valorização dos contornos faciais, planejados conforme avaliação individual.',
    image: '/images/proc-preenchimentos.jpg',
    imageAlt: 'Preenchimentos Faciais em Vitória da Conquista - BA — Dra. Mariana Harkbart',
  },
  {
    id: 'reducao-de-rugas-periorais',
    name: 'Redução de Rugas Periorais',
    category: 'harmonizacao',
    categoryLabel: 'Harmonização Facial',
    shortDescription:
      'Procedimentos voltados aos cuidados estéticos das linhas e rugas ao redor dos lábios, definidos mediante avaliação personalizada.',
    image: '/images/proc-rugas-periorais.jpg',
    imageAlt: 'Redução de Rugas Periorais em Vitória da Conquista - BA — MH Clinic',
  },

  // CATEGORIA 2 — REJUVENESCIMENTO & PELE
  {
    id: 'rejuvenescimento-facial',
    name: 'Rejuvenescimento Facial',
    category: 'rejuvenescimento',
    categoryLabel: 'Rejuvenescimento & Pele',
    shortDescription:
      'Tratamentos voltados aos cuidados estéticos e ao rejuvenescimento facial, acompanhados de forma individualizada.',
    image: '/images/proc-rejuvenescimento-facial.jpg',
    imageAlt: 'Rejuvenescimento Facial em Vitória da Conquista - BA — Dra. Mariana Harkbart',
  },
  {
    id: 'rejuvenescimento-de-pescoco',
    name: 'Rejuvenescimento de Pescoço',
    category: 'rejuvenescimento',
    categoryLabel: 'Rejuvenescimento & Pele',
    shortDescription:
      'Procedimentos voltados aos cuidados estéticos da região do pescoço, integrados à atenção com a qualidade da pele.',
    image: '/images/proc-rejuvenescimento-pescoco.jpg',
    imageAlt: 'Rejuvenescimento de Pescoço em Vitória da Conquista - BA — MH Clinic',
  },
  {
    id: 'bioestimuladores-de-colageno',
    name: 'Bioestimuladores de Colágeno',
    category: 'rejuvenescimento',
    categoryLabel: 'Rejuvenescimento & Pele',
    shortDescription:
      'Tratamentos voltados à estimulação da produção de colágeno, planejados conforme análise das necessidades individuais da pele.',
    image: '/images/proc-bioestimuladores.jpg',
    imageAlt: 'Bioestimuladores de Colágeno em Vitória da Conquista - BA — Dra. Mariana Harkbart',
  },
  {
    id: 'fios-de-sustentacao',
    name: 'Fios de Sustentação',
    category: 'rejuvenescimento',
    categoryLabel: 'Rejuvenescimento & Pele',
    shortDescription:
      'Procedimentos estéticos voltados à sustentação e ao tratamento da flacidez, conforme indicação profissional.',
    image: '/images/proc-fios-sustentacao.jpg',
    imageAlt: 'Fios de Sustentação em Vitória da Conquista - BA — MH Clinic',
  },
  {
    id: 'luminous-skin',
    name: 'Luminous Skin',
    category: 'rejuvenescimento',
    categoryLabel: 'Rejuvenescimento & Pele',
    shortDescription:
      'Opção de cuidado estético da pele oferecida na clínica, com avaliação e condução individualizadas.',
    image: '/images/proc-luminous-skin.jpg',
    imageAlt: 'Luminous Skin — cuidado estético da pele em Vitória da Conquista - BA',
  },

  // CATEGORIA 3 — CORPORAL & SAÚDE INTEGRATIVA
  {
    id: 'remocao-de-gordura-localizada',
    name: 'Remoção de Gordura Localizada',
    category: 'corporal-integrativa',
    categoryLabel: 'Corporal & Saúde Integrativa',
    shortDescription:
      'Tratamentos estéticos direcionados à gordura localizada, definidos conforme avaliação presencial individual.',
    image: '/images/proc-gordura-localizada.jpg',
    imageAlt: 'Tratamentos estéticos corporais em Vitória da Conquista - BA — MH Clinic',
  },
  {
    id: 'saude-integrativa-estetica',
    name: 'Saúde Integrativa / Estética Facial e Corporal',
    category: 'corporal-integrativa',
    categoryLabel: 'Corporal & Saúde Integrativa',
    shortDescription:
      'Área de atuação institucional que integra cuidados de estética facial e corporal à visão acolhedora da saúde integrativa.',
    image: '/images/proc-saude-integrativa.jpg',
    imageAlt: 'Saúde Integrativa e Estética Facial e Corporal em Vitória da Conquista - BA',
  },
];

/**
 * GALERIA ANTES E DEPOIS
 * Preparada para receber fotografias reais e devidamente autorizadas de pacientes.
 * Mantida vazia até autorização formal para não exibir pacientes ou resultados fictícios.
 */
export const BEFORE_AFTER_GALLERY: BeforeAfterItem[] = [];

/**
 * FAQ — 6 PERGUNTAS FREQUENTES ADAPTADAS À DRA. MARIANA HARKBART
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-harmonizacao-full-face',
    question: 'Qual é a diferença entre Harmonização Facial e Harmonização Facial Full Face?',
    answer:
      'Enquanto a harmonização facial pode focar em regiões específicas conforme a queixa de cada pessoa, a abordagem Full Face avalia o rosto em conjunto para buscar equilíbrio harmônico entre as proporções faciais. A indicação mais adequada é definida individualmente durante a avaliação presencial.',
  },
  {
    id: 'faq-preenchimentos-bioestimuladores',
    question: 'Como funcionam os Preenchimentos Faciais e os Bioestimuladores de Colágeno?',
    answer:
      'Os preenchimentos faciais são voltados à harmonização e valorização dos contornos do rosto, enquanto os bioestimuladores atuam na estimulação da produção de colágeno. Durante a consulta, a Dra. Mariana Harkbart avalia as características individuais da pele para indicar o plano mais compatível com cada objetivo.',
  },
  {
    id: 'faq-fios-rejuvenescimento',
    question: 'Em que casos são indicados os Fios de Sustentação e o Rejuvenescimento Facial?',
    answer:
      'Os fios de sustentação e os tratamentos de rejuvenescimento facial e de pescoço são voltados ao cuidado da qualidade da pele e da flacidez, sempre conforme indicação profissional obtida em avaliação individualizada.',
  },
  {
    id: 'faq-corporal-integrativa',
    question: 'A clínica oferece cuidados corporais e acompanhamento em Saúde Integrativa?',
    answer:
      'Sim. Além dos tratamentos faciais, a Clínica Dra. Mariana Harkbart atua em rejuvenescimento corporal, tratamentos estéticos direcionados à gordura localizada e Saúde Integrativa voltada à estética facial e corporal, com atendimento personalizado.',
  },
  {
    id: 'faq-agendamento',
    question: 'Como funciona o agendamento de avaliação ou procedimento?',
    answer:
      'Você pode montar sua solicitação diretamente na seção de Agendamento aqui no site ou iniciar uma conversa pelo WhatsApp oficial (+55 77 9989-2025). Nossa equipe recebe sua solicitação e confirma a disponibilidade diretamente pelo WhatsApp.',
  },
  {
    id: 'faq-localizacao-horarios',
    question: 'Onde fica a clínica e como consultar os horários de atendimento?',
    answer:
      'A Clínica Dra. Mariana Harkbart está localizada no Centro Médico Otávio Santos — Avenida Otávio Santos, 5º andar, Sala 501, bairro Recreio, em Vitória da Conquista - BA. Entre em contato pelo WhatsApp para consultar os horários de atendimento atualizados.',
  },
];
