import React from 'react';
import { BUSINESS_INFO } from '../../data';

const HeroSection = ({ setActiveTab }) => {
  return (
    <section 
      className="hero-section"
      style={{
        position: 'relative',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #1e293b 100%)',
        color: 'white'
      }}
    >
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.3)'
        }}
      ></div>
      
      <div 
        className="hero-content animate-fadeInUp"
        style={{
          position: 'relative',
          textAlign: 'center',
          padding: '0 20px',
          maxWidth: '800px',
          margin: '0 auto'
        }}
      >
        <h1 
          style={{
            fontSize: 'clamp(3rem, 8vw, 5rem)',
            fontWeight: 'bold',
            marginBottom: '24px'
          }}
        >
          {BUSINESS_INFO.name}
        </h1>
        
        <p 
          style={{
            fontSize: 'clamp(1.2rem, 4vw, 1.5rem)',
            marginBottom: '32px',
            opacity: 0.9
          }}
        >
          {BUSINESS_INFO.tagline}
        </p>
        
        <div 
          className="hero-buttons mobile-stack"
          style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center'
          }}
        >
          <button 
            onClick={() => setActiveTab('agendamento')}
            className="btn btn-primary hover-lift"
          >
            Agendar Horário
          </button>
          
          <button 
            onClick={() => setActiveTab('serviços')}
            className="btn btn-secondary hover-lift"
          >
            Nossos Serviços
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;