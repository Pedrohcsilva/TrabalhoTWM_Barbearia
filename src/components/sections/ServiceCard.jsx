// Importa o React e função utilitária para formatar preço
import React from 'react';
import { formatPrice } from '../../utils';

// Componente de card de serviço
const ServiceCard = ({ service, onClick }) => {
  // Função para lidar com clique no card
  const handleClick = () => {
    console.log(`🎯 Card do serviço "${service.name}" clicado`);
    console.log(`💰 Preço: ${service.price} | ⏱️ Duração: ${service.duration}`);
    if (onClick) onClick(service);
  };

  return (
    // Card de serviço com informações, preço, desconto e duração
    <div 
      className="card hover-lift service-card"
      onClick={handleClick}
      style={{
        textAlign: 'center',
        cursor: onClick ? 'pointer' : 'default'
      }}
    >
      {/* Ícone do serviço */}
      <div className="card-icon">{service.icon}</div>
      
      {/* Nome do serviço */}
      <h3 className="card-title">{service.name}</h3>
      
      {/* Seção de preço, preço original e desconto */}
      <div className="price-section" style={{ marginBottom: '12px' }}>
        <p className="card-price">{service.price}</p>
        {/* Preço original, se houver */}
        {service.originalPrice && (
          <p 
            style={{
              textDecoration: 'line-through',
              color: '#9ca3af',
              fontSize: '16px',
              margin: '0'
            }}
          >
            {formatPrice(service.originalPrice)}
          </p>
        )}
        {/* Desconto, se houver */}
        {service.discount && (
          <span 
            style={{
              background: '#ef4444',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              fontWeight: 'bold'
            }}
          >
            -{service.discount}%
          </span>
        )}
      </div>
      
      {/* Descrição do serviço */}
      <p className="card-text" style={{ marginBottom: '8px' }}>
        {service.description}
      </p>
      
      {/* Duração do serviço */}
      <small style={{ color: '#6b7280' }}>
        Duração: {service.duration}
      </small>
    </div>
  );
};

// Exporta o componente para uso em outras partes do projeto
export default ServiceCard;