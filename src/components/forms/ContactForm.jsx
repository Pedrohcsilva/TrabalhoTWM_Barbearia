// Importa o React, hook personalizado para manipulação de formulário e funções de validação
import React from 'react';
import { useFormData } from '../../hooks';
import { validateEmail, validatePhone, validateRequired } from '../../utils';

// Componente de formulário de contato
const ContactForm = ({ onSubmit }) => {
  // Estado inicial do formulário
  const initialData = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };

  // Utiliza hook personalizado para manipular dados, erros e funções do formulário
  const { formData, errors, handleInputChange, resetForm, validateForm } = useFormData(initialData);

  // Função para lidar com o envio do formulário
  const handleSubmit = () => {
    console.log('📧 Formulário de Contato: Tentativa de envio');
    console.log('📋 Dados do formulário:', formData);
    
    // Validações customizadas para email e telefone
    const customValidations = {
      email: validateEmail,
      phone: validatePhone
    };

    // Campos obrigatórios
    const requiredFields = ['name', 'phone', 'message'];

    // Se o formulário for válido, executa a ação de envio
    if (validateForm(requiredFields, customValidations)) {
      console.log('✅ Formulário de Contato: Validação passou - enviando dados');
      if (onSubmit) {
        onSubmit(formData); // Chama função passada via props
      } else {
        alert('Mensagem enviada! Entraremos em contato em breve.');
      }
      resetForm(); // Limpa o formulário
      console.log('🧹 Formulário de Contato: Formulário resetado');
    } else {
      console.log('❌ Formulário de Contato: Validação falhou');
      console.log('🐛 Erros encontrados:', errors);
    }
  };

  return (
    // Container do formulário de contato
    <div 
      style={{
        background: '#f9fafb',
        padding: '32px',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}
    >
      {/* Título do formulário */}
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

      {/* Linha de campos nome e telefone */}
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
          {/* Exibe erro de validação do nome */}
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
          {/* Exibe erro de validação do telefone */}
          {errors.phone && (
            <small style={{ color: '#ef4444', fontSize: '12px' }}>
              {errors.phone}
            </small>
          )}
        </div>
      </div>

      {/* Campo de e-mail */}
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
        {/* Exibe erro de validação do e-mail */}
        {errors.email && (
          <small style={{ color: '#ef4444', fontSize: '12px' }}>
            {errors.email}
          </small>
        )}
      </div>

      {/* Campo de mensagem */}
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
        {/* Exibe erro de validação da mensagem */}
        {errors.message && (
          <small style={{ color: '#ef4444', fontSize: '12px' }}>
            {errors.message}
          </small>
        )}
      </div>

      {/* Botão de envio */}
      <button
        onClick={() => {
          console.log('🖱️ Botão "Enviar Mensagem" clicado no formulário de contato');
          handleSubmit();
        }}
        className="btn btn-primary mobile-full"
        style={{ width: '100%' }}
      >
        Enviar Mensagem
      </button>
    </div>
  );
};

// Exporta o componente para uso em outras partes do projeto
export default ContactForm;