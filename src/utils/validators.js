export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  // Remove all non-digit characters
  const cleanPhone = phone.replace(/\D/g, '');
  
  // Check if it's a valid Brazilian phone number (10 or 11 digits)
  return cleanPhone.length >= 10 && cleanPhone.length <= 11;
};

export const validateRequired = (value) => {
  return value && value.toString().trim() !== '';
};

export const validateName = (name) => {
  return name && name.trim().length >= 2;
};

export const validateDate = (date) => {
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  return selectedDate >= today;
};

export const validateTime = (time, date) => {
  if (!time || !date) return false;
  
  const selectedDate = new Date(date);
  const today = new Date();
  
  // If it's today, check if the time hasn't passed
  if (selectedDate.toDateString() === today.toDateString()) {
    const [hours, minutes] = time.split(':');
    const selectedTime = new Date();
    selectedTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    return selectedTime > new Date();
  }
  
  return true;
};

export const validateBookingForm = (formData) => {
  const errors = {};
  
  if (!validateRequired(formData.name)) {
    errors.name = 'Nome é obrigatório';
  } else if (!validateName(formData.name)) {
    errors.name = 'Nome deve ter pelo menos 2 caracteres';
  }
  
  if (!validateRequired(formData.phone)) {
    errors.phone = 'Telefone é obrigatório';
  } else if (!validatePhone(formData.phone)) {
    errors.phone = 'Telefone inválido';
  }
  
  if (!validateRequired(formData.service)) {
    errors.service = 'Selecione um serviço';
  }
  
  if (!validateRequired(formData.date)) {
    errors.date = 'Data é obrigatória';
  } else if (!validateDate(formData.date)) {
    errors.date = 'Data deve ser hoje ou no futuro';
  }
  
  if (!validateRequired(formData.time)) {
    errors.time = 'Horário é obrigatório';
  } else if (!validateTime(formData.time, formData.date)) {
    errors.time = 'Horário não disponível';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};