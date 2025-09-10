import { useState } from 'react';

export const useFormData = (initialData = {}) => {
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const resetForm = () => {
    setFormData(initialData);
    setErrors({});
  };

  const validateForm = (requiredFields = [], customValidations = {}) => {
    const newErrors = {};

    // Check required fields
    requiredFields.forEach(field => {
      if (!formData[field] || formData[field].toString().trim() === '') {
        newErrors[field] = `${field} é obrigatório`;
      }
    });

    // Run custom validations
    Object.keys(customValidations).forEach(field => {
      if (formData[field] && !customValidations[field](formData[field])) {
        newErrors[field] = `${field} inválido`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const updateField = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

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