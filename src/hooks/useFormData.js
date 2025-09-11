// Importa o hook useState do React
import { useState } from 'react';

// Hook personalizado para manipulação de dados e validação de formulários
export const useFormData = (initialData = {}) => {
  // Estado dos dados do formulário
  const [formData, setFormData] = useState(initialData);
  // Estado dos erros de validação
  const [errors, setErrors] = useState({});

  // Função para lidar com mudanças nos campos do formulário
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpa o erro do campo quando o usuário começa a digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  // Função para resetar o formulário e os erros
  const resetForm = () => {
    setFormData(initialData);
    setErrors({});
  };

  // Função para validar o formulário
  const validateForm = (requiredFields = [], customValidations = {}) => {
    const newErrors = {};

    // Verifica campos obrigatórios
    requiredFields.forEach(field => {
      if (!formData[field] || formData[field].toString().trim() === '') {
        newErrors[field] = `${field} é obrigatório`;
      }
    });

    // Executa validações customizadas
    Object.keys(customValidations).forEach(field => {
      if (formData[field] && !customValidations[field](formData[field])) {
        newErrors[field] = `${field} inválido`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Função para atualizar um campo específico
  const updateField = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Retorna funções e estados para uso nos componentes de formulário
  return {
    formData,
    errors,
    handleInputChange,
    resetForm,
    validateForm,
    updateField,
    setFormData,
    setErrors
  };
};