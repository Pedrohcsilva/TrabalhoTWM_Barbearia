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
          className="gradient-text"
          style={{
            fontSize: '2.8rem',
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: '24px'
          }}
        >
          ⭐ O que nossos clientes dizem
        </h2>
        
        {/* Linha decorativa */}
        <div className="divider" style={{ marginBottom: '64px' }}></div>
        
        {/* Grid de cards de depoimentos */}
        <div className="grid grid-cols-3 stagger-animation">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            // Card de depoimento
            <div key={testimonial.id} className="card hover-lift">
              <div 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '20px'
                }}
              >
                {/* Avatar do cliente */}
                <div 
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'var(--gradient-primary)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    boxShadow: 'var(--shadow-primary)'
                  }}
                >
                  {testimonial.avatar}
                </div>
                
                {/* Nome e avaliação do cliente */}
                <div>
                  <p style={{ fontWeight: 'bold', color: 'var(--primary-800)', margin: 0, fontSize: '18px' }}>
                    {testimonial.name}
                  </p>
                  <div style={{ display: 'flex', gap: '3px', marginTop: '4px' }}>
                    {/* Estrelas de avaliação */}
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} color="var(--secondary-500)" fill="var(--secondary-500)" size={18} />
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Comentário do cliente */}
              <p className="card-text" style={{ marginBottom: '16px', fontStyle: 'italic', fontSize: '16px', lineHeight: '1.7' }}>
                "{testimonial.comment}"
              </p>
              
              {/* Serviço realizado */}
              <small style={{ color: 'var(--neutral-500)', fontWeight: '600', fontSize: '14px' }}>
                💼 Serviço: {testimonial.service}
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