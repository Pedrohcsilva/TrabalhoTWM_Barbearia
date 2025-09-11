// Lista de depoimentos de clientes
export const testimonials = [
  { 
    id: 1,
    name: 'João Silva',
    avatar: 'JS',
    rating: 5,
    comment: 'Excelente atendimento! Pedro é muito profissional e sempre deixa o corte perfeito.',
    date: '2024-01-15',
    service: 'Corte + Barba'
  },
  { 
    id: 2,
    name: 'Carlos Santos',
    avatar: 'CS',
    rating: 5,
    comment: 'Melhor barbearia da cidade, sempre saio satisfeito! Ambiente acolhedor e preço justo.',
    date: '2024-01-10',
    service: 'Combo Completo'
  },
  { 
    id: 3,
    name: 'Roberto Lima',
    avatar: 'RL',
    rating: 5,
    comment: 'Ambiente acolhedor e serviços de qualidade superior. Pedro é um artista!',
    date: '2024-01-08',
    service: 'Corte Masculino'
  },
  { 
    id: 4,
    name: 'Fernando Costa',
    avatar: 'FC',
    rating: 5,
    comment: 'Atendimento impecável e resultado sempre excepcional. Super recomendo!',
    date: '2024-01-05',
    service: 'Barba Completa'
  }
];

// Retorna depoimentos filtrados por nota mínima
export const getTestimonialsByRating = (minRating = 5) => {
  return testimonials.filter(testimonial => testimonial.rating >= minRating);
};