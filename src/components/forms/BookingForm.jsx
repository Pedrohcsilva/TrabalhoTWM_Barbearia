import React from 'react';
import { useFormData } from '../../hooks';
import { services, TIME_SLOTS } from '../../data';
import { validateBookingForm, formatWhatsAppMessage } from '../../utils';

const BookingForm = ({ onSubmit }) => {
  const initialData = {
    name: '',
    phone: '',
    service: '',
    date: '',
    time: ''
  };

  const { formData, errors, handleInputChange, resetForm, setErrors } = useFormData(initialData);

  const handleSubmit = () => {
    const validation = validateBookingForm(formData);
    
    if (validation.isValid) {
      if (onSubmit) {
        onSubmit(formData);
      } else {
        // Default WhatsApp integration
        const message = formatWhatsAppMessage(formData);
        window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
        alert('Redirecionando para WhatsApp para confirmação do agendamento!');
      }
      resetForm();
    } else {
      setErrors(validation.errors);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="container" style={{ maxWidth: '600px' }}>
      <div 
        style={{
          background: 'white',
          padding: '32px',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
        }}
      >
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
          <label className="label">Serviço Desejado *</label>
          <select
            name="service"
            value={formData.service}
            onChange={handleInputChange}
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
          {errors.service && (
            <small style={{ color: '#ef4444', fontSize: '12px' }}>
              {errors.service}
            </small>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="label">Data *</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              className="input"
              min={today}
              style={errors.date ? { borderColor: '#ef4444' } : {}}
            />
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
              onChange={handleInputChange}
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
            {errors.time && (
              <small style={{ color: '#ef4444', fontSize: '12px' }}>
                {errors.time}
              </small>
            )}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="btn btn-primary hover-lift"
          style={{ width: '100%', fontSize: '18px', padding: '16px' }}
        >
          Confirmar Agendamento
        </button>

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

export default BookingForm;