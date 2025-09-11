// Lista de serviços oferecidos pela barbearia
export const services = [
  { 
    id: 1,
    name: 'Corte Masculino',
    price: 'R$ 25,00',
    priceNumber: 25,
    description: 'Corte personalizado com acabamento profissional',
    icon: '✂️',
    duration: '30 min',
    category: 'corte'
  },
  { 
    id: 2,
    name: 'Barba Completa',
    price: 'R$ 20,00',
    priceNumber: 20,
    description: 'Aparar, modelar e finalizar com produtos premium',
    icon: '🧔',
    duration: '25 min',
    category: 'barba'
  },
  { 
    id: 3,
    name: 'Sobrancelha',
    price: 'R$ 15,00',
    priceNumber: 15,
    description: 'Design e modelagem para realçar seu olhar',
    icon: '👁️',
    duration: '15 min',
    category: 'sobrancelha'
  },
  { 
    id: 4,
    name: 'Combo Completo',
    price: 'R$ 50,00',
    priceNumber: 50,
    description: 'Corte + Barba + Sobrancelha com desconto especial',
    icon: '🌟',
    duration: '60 min',
    category: 'combo',
    originalPrice: 60,
    discount: 10
  }
];

// Retorna um serviço pelo id
export const getServiceById = (id) => {
  return services.find(service => service.id === id);
};

// Retorna serviços filtrados por categoria
export const getServicesByCategory = (category) => {
  return services.filter(service => service.category === category);
};