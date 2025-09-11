// Valida se o e-mail está no formato correto
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Valida se o telefone é brasileiro (10 ou 11 dígitos)
export const validatePhone = (phone) => {
  // Remove todos os caracteres não numéricos
  const cleanPhone = phone.replace(/\D/g, '');
  // Verifica se tem 10 ou 11 dígitos
  return cleanPhone.length >= 10 && cleanPhone.length <= 11;
};

// Valida se o campo é obrigatório
export const validateRequired = (value) => {
  return value && value.toString().trim() !== '';
};

// Valida se o nome tem pelo menos 2 caracteres
export const validateName = (name) => {
  return name && name.trim().length >= 2;
};

// Valida se a data é hoje ou futura
export const validateDate = (date) => {
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selectedDate >= today;
};

// Valida se o horário é válido para a data selecionada
export const validateTime = (time, date) => {
  if (!time || !date) return false;
  const selectedDate = new Date(date);
  const today = new Date();
  // Se for hoje, verifica se o horário ainda não passou
  if (selectedDate.toDateString() === today.toDateString()) {
    const [hours, minutes] = time.split(':');
    const selectedTime = new Date();
    selectedTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    return selectedTime > new Date();
  }
  return true;
};

// Valida todos os campos do formulário de agendamento
export const validateBookingForm = (formData) => {
  const errors = {};

  // Validação do nome
  if (!validateRequired(formData.name)) {
    errors.name = 'Nome é obrigatório';
  } else if (!validateName(formData.name)) {
    errors.name = 'Nome deve ter pelo menos 2 caracteres';
  }

  // Validação do telefone
  if (!validateRequired(formData.phone)) {
    errors.phone = 'Telefone é obrigatório';
  } else if (!validatePhone(formData.phone)) {
    errors.phone = 'Telefone inválido';
  }

  // Validação do serviço
  if (!validateRequired(formData.service)) {
    errors.service = 'Selecione um serviço';
  }

  // Validação da data
  if (!validateRequired(formData.date)) {
    errors.date = 'Data é obrigatória';
  } else if (!validateDate(formData.date)) {
    errors.date = 'Data deve ser hoje ou no futuro';
  }

  // Validação do horário
  if (!validateRequired(formData.time)) {
    errors.time = 'Horário é obrigatório';
  } else if (!validateTime(formData.time, formData.date)) {
    errors.time = 'Horário não disponível';
  }

  // Retorna se é válido e os erros encontrados
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};