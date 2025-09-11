// Informações de contato da barbearia
export const CONTACT_INFO = {
  phone: '(34) 99999-9999',
  whatsapp: '5534999999999',
  email: 'contato@barbeariapedro.com',
  address: {
    street: 'Rua do batman, 123',
    neighborhood: 'Centro',
    city: 'Uberlândia',
    state: 'MG',
    zipCode: '38400-000',
    full: 'Rua do Batman, 123 - Centro, Uberlândia - MG, CEP: 38400-000'
  },
  hours: {
    weekdays: '08:00 - 19:00',
    saturday: '08:00 - 17:00',
    sunday: 'Fechado',
    lunch: '12:00 - 13:00'
  },
  social: {
    instagram: '@Instagram',
    facebook: 'facebook',
    google: 'barbearia-pedro'
  }
};

// Horários disponíveis para agendamento
export const TIME_SLOTS = [
  { value: '08:00', label: '08:00' },
  { value: '09:00', label: '09:00' },
  { value: '10:00', label: '10:00' },
  { value: '11:00', label: '11:00' },
  { value: '14:00', label: '14:00' },
  { value: '15:00', label: '15:00' },
  { value: '16:00', label: '16:00' },
  { value: '17:00', label: '17:00' }
];

// Abas de navegação do site
export const NAVIGATION_TABS = [
  { id: 'inicio', label: 'Início', path: '/' },
  { id: 'sobre', label: 'Sobre', path: '/sobre' },
  { id: 'serviços', label: 'Serviços', path: '/servicos' },
  { id: 'loja', label: 'Loja', path: '/loja' },
  { id: 'contato', label: 'Contato', path: '/contato' },
  { id: 'agendamento', label: 'Agendamento', path: '/agendamento' }
];

// Características principais da barbearia
export const FEATURES = [
  {
    id: 1,
    title: 'Profissionalismo',
    description: 'Mais de 10 anos de experiência oferecendo os melhores serviços',
    icon: 'Award'
  },
  {
    id: 2,
    title: 'Atendimento',
    description: 'Ambiente acolhedor e atendimento personalizado para cada cliente',
    icon: 'Users'
  },
  {
    id: 3,
    title: 'Qualidade',
    description: 'Produtos de alta qualidade e técnicas modernas de corte',
    icon: 'Star'
  }
];

// Informações gerais do negócio
export const BUSINESS_INFO = {
  name: 'Barbearia do Pedro',
  tagline: 'Tradição, Qualidade e Estilo em cada corte',
  description: 'A Barbearia do Pedro oferece serviços de alta qualidade em cortes masculinos, barba e sobrancelha, com mais de 10 anos de experiência no mercado.',
  owner: 'Pedro Silva',
  established: 2014,
  specialties: ['Cortes Clássicos', 'Barbas Modeladas', 'Design de Sobrancelha'],
  values: [
    'Qualidade em primeiro lugar',
    'Atendimento personalizado',
    'Profissionalismo constante',
    'Pontualidade e respeito'
  ]
};