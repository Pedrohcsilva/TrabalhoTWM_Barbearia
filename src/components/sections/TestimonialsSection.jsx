import React from 'react';
import { Star } from 'lucide-react';
import { testimonials } from '../../data';

const TestimonialsSection = () => {
  return (
    <section 
      className="testimonials-section"
      style={{ padding: '80px 0', background: '#f9fafb' }}
    >
      <div className="container">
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
        
        <div className="grid grid-cols-3">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div key={testimonial.id} className="card hover-lift">
              <div 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '16px'
                }}
              >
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
                
                <div>
                  <p style={{ fontWeight: 'bold', color: '#1e3a8a', margin: 0 }}>
                    {testimonial.name}
                  </p>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} color="#fbbf24" fill="#fbbf24" size={16} />
                    ))}
                  </div>
                </div>
              </div>
              
              <p className="card-text" style={{ marginBottom: '12px', fontStyle: 'italic' }}>
                "{testimonial.comment}"
              </p>
              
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

export default TestimonialsSection;