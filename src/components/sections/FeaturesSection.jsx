// Importa o React, ícones utilizados e os dados das características
import React from 'react';
import { Award, Users, Star } from 'lucide-react';
import { FEATURES } from '../../data';

// Mapeia os nomes dos ícones para os componentes correspondentes
const iconComponents = {
  Award,
  Users,
  Star
};

// Componente da seção de características da barbearia
const FeaturesSection = () => {
  return (
    // Seção de características com cards e ícones
    <section 
      className="features-section"
      style={{ padding: '80px 0', background: 'white' }}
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
          Por que escolher a Barbearia do Pedro?
        </h2>
        
        {/* Linha decorativa */}
        <div className="divider" style={{ marginBottom: '64px' }}></div>
        
        {/* Grid de cards de características */}
        <div className="grid grid-cols-3 stagger-animation">
          {FEATURES.map((feature) => {
            // Seleciona o ícone correto para cada característica
            const IconComponent = iconComponents[feature.icon];
            
            return (
              // Card de característica
              <div 
                key={feature.id}
                className="card hover-lift animate-fadeIn"
                style={{ textAlign: 'center' }}
              >
                {/* Ícone da característica */}
                <IconComponent 
                  color="var(--secondary-500)" 
                  size={72} 
                  style={{ marginBottom: '24px' }} 
                />
                {/* Título e descrição */}
                <h3 className="card-title" style={{ fontSize: '24px', marginBottom: '16px' }}>{feature.title}</h3>
                <p className="card-text" style={{ fontSize: '16px', lineHeight: '1.7' }}>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Exporta o componente para uso em outras partes do projeto
export default FeaturesSection;