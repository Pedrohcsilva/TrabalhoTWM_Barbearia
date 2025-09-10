import React from 'react';
import { Phone, MapPin, Clock, Mail, Instagram, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../../data';
import { ContactForm } from '../forms';

const ContactPage = () => {
  const handleFormSubmit = (formData) => {
    // Integração com WhatsApp personalizada
    const message = `Olá! Gostaria de mais informações.\n\nNome: ${formData.name}\nTelefone: ${formData.phone}\nMensagem: ${formData.message}`;
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="page-container" style={{ paddingTop: '80px', minHeight: '100vh', background: 'white' }}>
      <div className="container" style={{ padding: '64px 20px' }}>
        <h1 
          style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            textAlign: 'center',
            color: '#1e3a8a',
            marginBottom: '64px'
          }}
        >
          Entre em Contato
        </h1>
        
        <div className="grid grid-cols-2" style={{ maxWidth: '1000px', margin: '0 auto', gap: '48px' }}>
          {/* Informações de Contato */}
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '32px' }}>
              Informações de Contato
            </h2>
            
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '32px' }}>
              <Phone color="#2563eb" size={24} style={{ marginTop: '4px', flexShrink: 0 }} />
              <div>
                <h4 style={{ fontWeight: 'bold', color: '#1f2937', marginBottom: '4px' }}>
                  Telefone
                </h4>
                <p style={{ color: '#6b7280', marginBottom: '4px' }}>{CONTACT_INFO.phone}</p>
                <small style={{ color: '#9ca3af' }}>WhatsApp disponível</small>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '32px' }}>
              <MapPin color="#2563eb" size={24} style={{ marginTop: '4px', flexShrink: 0 }} />
              <div>
                <h4 style={{ fontWeight: 'bold', color: '#1f2937', marginBottom: '4px' }}>
                  Endereço
                </h4>
                <p style={{ color: '#6b7280', marginBottom: '4px' }}>{CONTACT_INFO.address.street}</p>
                <p style={{ color: '#6b7280', marginBottom: '4px' }}>
                  {CONTACT_INFO.address.neighborhood} - {CONTACT_INFO.address.city}, {CONTACT_INFO.address.state}
                </p>
                <p style={{ color: '#6b7280' }}>{CONTACT_INFO.address.zipCode}</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '32px' }}>
              <Clock color="#2563eb" size={24} style={{ marginTop: '4px', flexShrink: 0 }} />
              <div>
                <h4 style={{ fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
                  Horário de Funcionamento
                </h4>
                <p style={{ color: '#6b7280', marginBottom: '4px' }}>
                  <strong>Segunda a Sexta:</strong> {CONTACT_INFO.hours.weekdays}
                </p>
                <p style={{ color: '#6b7280', marginBottom: '4px' }}>
                  <strong>Sábado:</strong> {CONTACT_INFO.hours.saturday}
                </p>
                <p style={{ color: '#6b7280', marginBottom: '4px' }}>
                  <strong>Domingo:</strong> {CONTACT_INFO.hours.sunday}
                </p>
                <small style={{ color: '#9ca3af' }}>
                  Horário de almoço: {CONTACT_INFO.hours.lunch}
                </small>
              </div>
            </div>

            {/* Redes Sociais */}
            <div>
              <h4 style={{ fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
                Nossas Redes Sociais
              </h4>
              <div style={{ display: 'flex', gap: '12px' }}>
                <a 
                  href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-scale"
                  style={{
                    background: '#22c55e',
                    color: 'white',
                    padding: '12px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <MessageCircle size={20} />
                </a>
                <a 
                  href={`https://instagram.com/${CONTACT_INFO.social.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-scale"
                  style={{
                    background: '#e1306c',
                    color: 'white',
                    padding: '12px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover-scale"
                  style={{
                    background: '#3b82f6',
                    color: 'white',
                    padding: '12px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Formulário de Contato */}
          <div>
            <ContactForm onSubmit={handleFormSubmit} />
          </div>
        </div>

        {/* Mapa (Placeholder) */}
        <div style={{ marginTop: '64px' }}>
          <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '24px', textAlign: 'center' }}>
            Nossa Localização
          </h3>
          <div 
            style={{
              width: '100%',
              height: '300px',
              background: '#f3f4f6',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px dashed #d1d5db'
            }}
          >
            <div style={{ textAlign: 'center', color: '#6b7280' }}>
              <MapPin size={48} style={{ marginBottom: '16px', color: '#9ca3af' }} />
              <p style={{ fontSize: '18px', fontWeight: '500' }}>Mapa Interativo</p>
              <p>Integração com Google Maps</p>
              <small>{CONTACT_INFO.address.full}</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;