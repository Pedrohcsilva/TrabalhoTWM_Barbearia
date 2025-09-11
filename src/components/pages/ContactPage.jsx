// Importa o React e os ícones utilizados na página de contato
import React from 'react';
import { Phone, MapPin, Clock, Mail, Instagram, MessageCircle } from 'lucide-react';
// Importa as informações de contato, o formulário de contato e o botão do WhatsApp
import { CONTACT_INFO } from '../../data';
import { ContactForm } from '../forms';
import { WhatsAppButton } from '../common';

// Componente principal da página de contato
const ContactPage = () => {
  // Função para lidar com o envio do formulário e abrir o WhatsApp com mensagem personalizada
  const handleFormSubmit = (formData) => {
    // Integração com WhatsApp personalizada
    const message = `Olá! Gostaria de mais informações.\n\nNome: ${formData.name}\nTelefone: ${formData.phone}\nMensagem: ${formData.message}`;
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    // Container principal da página de contato
    <div className="page-container" style={{ paddingTop: '80px', minHeight: '100vh', background: 'white' }}>
      <div className="container" style={{ padding: '64px 20px' }}>
        {/* Título da página */}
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
        
        {/* Grid principal: informações de contato e formulário */}
        <div className="grid grid-cols-2" style={{ maxWidth: '1000px', margin: '0 auto', gap: '48px' }}>
          {/* Informações de Contato */}
          <div>
            {/* Título das informações */}
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '32px' }}>
              Informações de Contato
            </h2>
            
            {/* Bloco de telefone */}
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

            {/* Bloco de endereço */}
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

            {/* Bloco de horário de funcionamento */}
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

            {/* Bloco de redes sociais */}
            <div>
              <h4 style={{ fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
                Nossas Redes Sociais
              </h4>
              <div style={{ display: 'flex', gap: '12px' }}>
                {/* Botão WhatsApp */}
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
                {/* Botão Instagram */}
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
                {/* Botão Email */}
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
            {/* Renderiza o formulário de contato e passa a função de envio */}
            <ContactForm onSubmit={handleFormSubmit} />
          </div>
        </div>

        {/* Mapa (apenas placeholder, pode ser integrado com Google Maps futuramente) */}
        <div style={{ marginTop: '64px' }}>
          <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '24px', textAlign: 'center' }}>
            Nossa Localização
          </h3>
          <div 
            style={{
              width: '100%',
              height: '300px',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
            }}
          >
            <iframe
              title="Mapa Uberlândia"
              width="100%"
              height="300"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(CONTACT_INFO.address.full)}&output=embed`}
            ></iframe>
          </div>
        </div>
      </div>
      
      {/* Botão flutuante do WhatsApp - apenas na página de contato */}
      <WhatsAppButton />
    </div>
  );
};

// Exporta o componente para uso em outras partes do projeto
export default ContactPage;