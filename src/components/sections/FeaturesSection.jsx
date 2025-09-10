import React from 'react';
import { Award, Users, Star } from 'lucide-react';
import { FEATURES } from '../../data';

const iconComponents = {
  Award,
  Users,
  Star
};

const FeaturesSection = () => {
  return (
    <section 
      className="features-section"
      style={{ padding: '80px 0', background: 'white' }}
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
          Por que escolher a Barbearia do Pedro?
        </h2>
        
        <div className="grid grid-cols-3">
          {FEATURES.map((feature) => {
            const IconComponent = iconComponents[feature.icon];
            
            return (
              <div 
                key={feature.id}
                className="card hover-lift animate-fadeIn"
                style={{ textAlign: 'center' }}
              >
                <IconComponent 
                  color="#2563eb" 
                  size={64} 
                  style={{ marginBottom: '16px' }} 
                />
                <h3 className="card-title">{feature.title}</h3>
                <p className="card-text">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;