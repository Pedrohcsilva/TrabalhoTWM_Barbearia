// Formata telefone brasileiro para padrão (XX) XXXXX-XXXX ou (XX) XXXX-XXXX
export const formatPhone = (phone) => {
  // Remove todos os caracteres não numéricos
  const numbers = phone.replace(/\D/g, '');
  // Formata conforme o tamanho
  if (numbers.length === 11) {
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7)}`;
  } else if (numbers.length === 10) {
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
  }
  return phone;
};

// Formata preço para moeda brasileira
export const formatPrice = (price) => {
  if (typeof price === 'number') {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  }
  return price;
};

// Formata data para padrão brasileiro
export const formatDate = (date, options = {}) => {
  const defaultOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options
  };
  return new Date(date).toLocaleDateString('pt-BR', defaultOptions);
};

// Formata horário para padrão HH:MM
export const formatTime = (time) => {
  if (!time) return '';
  const [hours, minutes] = time.split(':');
  return `${hours}:${minutes}`;
};

// Formata duração em minutos para horas/minutos
export const formatDuration = (minutes) => {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (remainingMinutes === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${remainingMinutes}min`;
};

// Formata mensagem para envio via WhatsApp
export const formatWhatsAppMessage = (formData) => {
  const { name, service, date, time } = formData;
  return encodeURIComponent(
    `Olá! Gostaria de agendar um horário:\n\n` +
    `Nome: ${name}\n` +
    `Serviço: ${service}\n` +
    `Data: ${formatDate(date)}\n` +
    `Horário: ${formatTime(time)}\n\n` +
    `Aguardo confirmação. Obrigado!`
  );
};

// Transforma texto em slug (para URLs)
export const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

// Coloca a primeira letra em maiúscula
export const capitalizeFirst = (text) => {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

// Coloca a primeira letra de cada palavra em maiúscula
export const capitalizeWords = (text) => {
  return text.replace(/\w\S*/g, (txt) => 
    txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
  );
};