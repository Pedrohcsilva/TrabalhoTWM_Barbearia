// Importa o React, hook personalizado para manipulação de formulário, dados de serviços e horários, e funções utilitárias
import React, { useState } from 'react';
import { useFormData } from '../../hooks';
import { services, TIME_SLOTS } from '../../data';
import { validateBookingForm, formatWhatsAppMessage } from '../../utils';

// Componente de formulário de agendamento
const BookingForm = ({ onSubmit }) => {
  // Estado inicial do formulário
  const initialData = {
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    cep: '',
    street: '',
    neighborhood: '',
    city: '',
    state: ''
  };

  // Utiliza hook personalizado para manipular dados, erros e funções do formulário
  const { formData, errors, handleInputChange, resetForm, setErrors, setFormData } = useFormData(initialData);

  // Wrapper para resetForm com log
  const resetFormWithLog = () => {
    console.log('🧹 Formulário de Agendamento: Formulário resetado!');
    resetForm();
  };

  // Handler para logar serviço selecionado
  const handleServiceChange = (e) => {
    handleInputChange(e);
    if (e.target.name === 'service') {
      const selectedService = services.find(s => s.id.toString() === e.target.value);
      console.log('🎯 Serviço selecionado:', selectedService?.name || e.target.value);
    }
  };

  // Handler para logar data e horário selecionados
  const handleDateTimeChange = (e) => {
    handleInputChange(e);
    if (e.target.name === 'date') {
      console.log('📅 Data selecionada:', e.target.value);
    }
    if (e.target.name === 'time') {
      console.log('⏰ Horário selecionado:', e.target.value);
    }
  };

  // Estado para controle de carregamento do CEP
  const [loadingCep, setLoadingCep] = useState(false);

  // Função para buscar endereço pelo CEP
  const handleCepBlur = async (e) => {
    const cep = e.target.value.replace(/\D/g, '');
    console.log('Buscando endereço para o CEP:', cep);
    if (cep.length === 8) {
      setLoadingCep(true);
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        console.log('Resposta da API ViaCEP:', data);
        if (!data.erro) {
          setFormData((prev) => ({
            ...prev,
            street: data.logradouro || '',
            neighborhood: data.bairro || '',
            city: data.localidade || '',
            state: data.uf || ''
          }));
        }
      } catch (err) {
        console.error('Erro ao buscar CEP:', err);
      }
      setLoadingCep(false);
    }
  };

  // Função para lidar com o envio do formulário
  const handleSubmit = () => {
    console.log('🗓️ Formulário de Agendamento: Tentativa de envio');
    // Valida o formulário usando função utilitária
    const validation = validateBookingForm(formData);
    console.log('📋 Dados do agendamento:', formData);
    console.log('🔍 Resultado da validação:', validation);
    
    // Se válido, executa ação de envio ou integração padrão com WhatsApp
    if (validation.isValid) {
      console.log('✅ Formulário de Agendamento: Validação passou - processando agendamento');
      if (onSubmit) {
        onSubmit(formData);
      } else {
        // Apenas alerta de confirmação, sem abrir WhatsApp
        alert('Horário marcado com sucesso! Obrigado por agendar conosco.');
        console.log('🎉 Horário marcado com sucesso para:', formData.name);
      }
      resetFormWithLog(); // Limpa o formulário com log
    } else {
      console.log('❌ Formulário de Agendamento: Validação falhou');
      console.log('🐛 Erros de validação:', validation.errors);
      setErrors(validation.errors); // Exibe erros de validação
    }
  };

  // Data de hoje para limitar o campo de data
  const today = new Date().toISOString().split('T')[0];

  return (
    // Container do formulário de agendamento
    <div className="container" style={{ maxWidth: '600px' }}>
      <div 
        style={{
          background: 'white',
          padding: '32px',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
        }}
      >
        {/* Linha de campos nome e telefone */}
        <div className="form-row">
          <div className="form-group">
            <label className="label">Nome Completo *</label>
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
              placeholder="(34) 99999-9999"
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

        {/* Linha de endereço do cliente */}
        <div className="form-row">
          <div className="form-group">
            <label className="label">CEP *</label>
            <input
              type="text"
              name="cep"
              value={formData.cep}
              onChange={handleInputChange}
              onBlur={handleCepBlur}
              className="input"
              placeholder="Digite o CEP"
              maxLength={9}
              style={errors.cep ? { borderColor: '#ef4444' } : {}}
              autoComplete="postal-code"
            />
            {loadingCep && <small style={{ color: '#2563eb' }}>Buscando endereço...</small>}
            {errors.cep && (
              <small style={{ color: '#ef4444', fontSize: '12px' }}>{errors.cep}</small>
            )}
          </div>
          <div className="form-group">
            <label className="label">Rua</label>
            <input
              type="text"
              name="street"
              value={formData.street}
              onChange={handleInputChange}
              className="input"
              placeholder="Rua"
              autoComplete="street-address"
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="label">Bairro</label>
            <input
              type="text"
              name="neighborhood"
              value={formData.neighborhood}
              onChange={handleInputChange}
              className="input"
              placeholder="Bairro"
              autoComplete="address-level2"
            />
          </div>
          <div className="form-group">
            <label className="label">Cidade</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              className="input"
              placeholder="Cidade"
              autoComplete="address-level2"
            />
          </div>
          <div className="form-group">
            <label className="label">Estado</label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              className="input"
              placeholder="Estado"
              autoComplete="address-level1"
              maxLength={2}
            />
          </div>
        </div>

        {/* Campo de serviço desejado */}
        <div className="form-group">
          <label className="label">Serviço Desejado *</label>
          <select
            name="service"
            value={formData.service}
            onChange={handleServiceChange}
            className="select"
            style={errors.service ? { borderColor: '#ef4444' } : {}}
          >
            <option value="">Selecione um serviço</option>
            {services.map((service) => (
              <option key={service.id} value={service.name}>
                {service.name} - {service.price}
              </option>
            ))}
          </select>
          {/* Exibe erro de validação do serviço */}
          {errors.service && (
            <small style={{ color: '#ef4444', fontSize: '12px' }}>
              {errors.service}
            </small>
          )}
        </div>

        {/* Linha de campos data e horário */}
        <div className="form-row">
          <div className="form-group">
            <label className="label">Data *</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleDateTimeChange}
              className="input"
              min={today}
              style={errors.date ? { borderColor: '#ef4444' } : {}}
            />
            {/* Exibe erro de validação da data */}
            {errors.date && (
              <small style={{ color: '#ef4444', fontSize: '12px' }}>
                {errors.date}
              </small>
            )}
          </div>

          <div className="form-group">
            <label className="label">Horário *</label>
            <select
              name="time"
              value={formData.time}
              onChange={handleDateTimeChange}
              className="select"
              style={errors.time ? { borderColor: '#ef4444' } : {}}
            >
              <option value="">Selecione um horário</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot.value} value={slot.value}>
                  {slot.label}
                </option>
              ))}
            </select>
            {/* Exibe erro de validação do horário */}
            {errors.time && (
              <small style={{ color: '#ef4444', fontSize: '12px' }}>
                {errors.time}
              </small>
            )}
          </div>
        </div>

        {/* Botão de envio */}
        <button
          onClick={() => {
            console.log('🖱️ Botão "Agendar Horário" clicado no formulário de agendamento');
            handleSubmit();
          }}
          className="btn btn-primary hover-lift"
          style={{ width: '100%', fontSize: '18px', padding: '16px' }}
        >
          Confirmar Agendamento
        </button>

        {/* Instruções importantes para o usuário */}
        <div 
          style={{
            marginTop: '32px',
            padding: '16px',
            background: '#eff6ff',
            borderRadius: '8px'
          }}
        >
          <h4 style={{ fontWeight: 'bold', color: '#1e3a8a', marginBottom: '8px' }}>
            Instruções Importantes:
          </h4>
          <ul 
            style={{
              fontSize: '14px',
              color: '#1e40af',
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}
          >
            <li style={{ marginBottom: '4px' }}>• Agendamentos sujeitos à confirmação</li>
            <li style={{ marginBottom: '4px' }}>• Cancelamentos até 2 horas antes do horário</li>
            <li style={{ marginBottom: '4px' }}>• Em caso de atraso, o atendimento pode ser reagendado</li>
            <li>• WhatsApp: (11) 99999-9999</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// Exporta o componente para uso em outras partes do projeto
export default BookingForm;