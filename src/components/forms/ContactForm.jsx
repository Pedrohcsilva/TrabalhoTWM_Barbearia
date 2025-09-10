import React from 'react';
import { useFormData } from '../../hooks';
import { validateEmail, validatePhone, validateRequired } from '../../utils';

const ContactForm = ({ onSubmit }) => {
  const initialData = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };

  const { formData, errors, handleInputChange, resetForm, validateForm } = useFormData(initialData);

  const handleSubmit = () => {
    const customValidations = {
      email: validateEmail,
      phone: validatePhone
    };

    const requiredFields = ['name', 'phone', 'message'];

    if (validateForm(requiredFields, customValidations)) {
      if (onSubmit) {
        onSubmit(formData);
      } else {
        alert('Mensagem enviada! Entraremos em contato em breve.');
      }
      resetForm();
    }
  };

  return (
    <div 
      style={{
        background: '#f9fafb',
        padding: '32px',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}
    >
      <h3 
        style={{
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#1e3a8a',
          marginBottom: '24px'
        }}
      >
        Envie uma Mensagem
      </h3>

      <div className="form-row">
        <div className="form-group">
          <label className="label">Nome *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="input"
            placeholder="Seu nome completo"
            style={errors.name ? { borderColor: '#ef4444' } : {}}
          />
          {errors.name && (
            <small style={{ color: '#ef4444', fontSize: '12px' }}>
              {errors.name}
            </small>
          )}
        </div>

        <div className="form-group">
          <label className="label">Telefone *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className="input"
            placeholder="(11) 99999-9999"
            style={errors.phone ? { borderColor: '#ef4444' } : {}}
          />
          {errors.phone && (
            <small style={{ color: '#ef4444', fontSize: '12px' }}>
              {errors.phone}
            </small>
          )}
        </div>
      </div>

      <div className="form-group">
        <label className="label">E-mail</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          className="input"
          placeholder="seu@email.com"
          style={errors.email ? { borderColor: '#ef4444' } : {}}
        />
        {errors.email && (
          <small style={{ color: '#ef4444', fontSize: '12px' }}>
            {errors.email}
          </small>
        )}
      </div>

      <div className="form-group">
        <label className="label">Mensagem *</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleInputChange}
          className="textarea"
          placeholder="Como podemos ajudá-lo?"
          rows="4"
          style={errors.message ? { borderColor: '#ef4444' } : {}}
        />
        {errors.message && (
          <small style={{ color: '#ef4444', fontSize: '12px' }}>
            {errors.message}
          </small>
        )}
      </div>

      <button
        onClick={handleSubmit}
        className="btn btn-primary mobile-full"
        style={{ width: '100%' }}
      >
        Enviar Mensagem
      </button>
    </div>
  );
};

export default ContactForm;