// Importa o React, ícone de estrela e os dados dos depoimentos
import React from 'react';
import { Star } from 'lucide-react';
import { testimonials } from '../../data';

// Componente da seção de depoimentos dos clientes
const TestimonialsSection = () => {
  return (
    // Seção de depoimentos com cards e avaliações
    <section 
      className="testimonials-section"
      style={{ padding: '80px 0', background: '#f9fafb' }}
    >
      <div className="container">
        {/* Título da seção */}
        <h2 
          style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            textAlign: 'center',
            color: '#1e3a8a',
            marginBottom: '64px'
          }}
        >
          O que nossos clientes dizem
        </h2>
        
        {/* Grid de cards de depoimentos */}
        <div className="grid grid-cols-3">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            // Card de depoimento
            <div key={testimonial.id} className="card hover-lift">
              <div 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '16px'
                }}
              >
                {/* Avatar do cliente */}
                <div 
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: '#1e3a8a',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }}
                >
                  {testimonial.avatar}
                </div>
                
                {/* Nome e avaliação do cliente */}
                <div>
                  <p style={{ fontWeight: 'bold', color: '#1e3a8a', margin: 0 }}>
                    {testimonial.name}
                  </p>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {/* Estrelas de avaliação */}
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} color="#fbbf24" fill="#fbbf24" size={16} />
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Comentário do cliente */}
              <p className="card-text" style={{ marginBottom: '12px', fontStyle: 'italic' }}>
                "{testimonial.comment}"
              </p>
              
              {/* Serviço realizado */}
              <small style={{ color: '#6b7280' }}>
                Serviço: {testimonial.service}
              </small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Exporta o componente para uso em outras partes do projeto
export default TestimonialsSection;