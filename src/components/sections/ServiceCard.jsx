import React from 'react';
import { formatPrice } from '../../utils';

const ServiceCard = ({ service, onClick }) => {
  const handleClick = () => {
    if (onClick) onClick(service);
  };

  return (
    <div 
      className="card hover-lift service-card"
      onClick={handleClick}
      style={{
        textAlign: 'center',
        cursor: onClick ? 'pointer' : 'default'
      }}
    >
      <div className="card-icon">{service.icon}</div>
      
      <h3 className="card-title">{service.name}</h3>
      
      <div className="price-section" style={{ marginBottom: '12px' }}>
        <p className="card-price">{service.price}</p>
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
      
      <p className="card-text" style={{ marginBottom: '8px' }}>
        {service.description}
      </p>
      
      <small style={{ color: '#6b7280' }}>
        Duração: {service.duration}
      </small>
    </div>
  );
};

export default ServiceCard;