
// Componente do botão flutuante do WhatsApp
import React from 'react';
// Ícone de telefone
import { Phone } from 'lucide-react';
// Informações de contato (número do WhatsApp)
import { CONTACT_INFO } from '../../data';

// Props:
// message: mensagem pré-definida para enviar no WhatsApp
const WhatsAppButton = ({ message = '' }) => {
  // Monta a URL do WhatsApp com mensagem, se houver
  // Se houver mensagem, adiciona como parâmetro na URL
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

  // Renderiza o botão flutuante no canto inferior direito
  return (
    <a 
      href={whatsappUrl}
      target="_blank" 
      rel="noopener noreferrer"
      className="whatsapp-button hover-scale animate-pulse"
      aria-label="Contato via WhatsApp"
      onClick={() => {
        console.log('💬 Botão WhatsApp clicado - Redirecionando para WhatsApp');
        console.log(`📱 URL WhatsApp: ${whatsappUrl}`);
      }}
      style={{
        position: 'fixed', // Fixa o botão na tela
        bottom: '24px', // Distância do rodapé
        right: '24px', // Distância da lateral
        background: '#22c55e', // Cor verde WhatsApp
        color: 'white',
        width: '60px',
        height: '60px',
        borderRadius: '50%', // Botão redondo
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textDecoration: 'none',
        boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)',
        transition: 'all 0.3s ease',
        zIndex: 1000 // Sempre acima dos outros elementos
      }}
    >
      {/* Ícone de telefone */}
      <Phone size={24} />
    </a>
  );
};

// Exporta o botão para uso no App.jsx
export default WhatsAppButton;