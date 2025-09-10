import React from 'react';
import { Phone } from 'lucide-react';
import { CONTACT_INFO } from '../../data';

const WhatsAppButton = ({ message = '' }) => {
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ''
  }`;

  return (
    <a 
      href={whatsappUrl}
      target="_blank" 
      rel="noopener noreferrer"
      className="whatsapp-button hover-scale animate-pulse"
      aria-label="Contato via WhatsApp"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        background: '#22c55e',
        color: 'white',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textDecoration: 'none',
        boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)',
        transition: 'all 0.3s ease',
        zIndex: 1000
      }}
    >
      <Phone size={24} />
    </a>
  );
};

export default WhatsAppButton;