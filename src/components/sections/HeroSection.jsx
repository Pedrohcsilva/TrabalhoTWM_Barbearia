// Importa o React e as informações do negócio
import React from 'react';
import { BUSINESS_INFO } from '../../data';

// Componente da seção principal (hero) da página inicial
const HeroSection = ({ setActiveTab }) => {
  return (
    // Seção hero com fundo gradiente e informações principais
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
      {/* Sobreposição escura para dar destaque ao conteúdo */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.3)'
        }}
      ></div>
      
      {/* Conteúdo principal do hero */}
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
        {/* Nome do negócio */}
        <h1 
          style={{
            fontSize: 'clamp(3rem, 8vw, 5rem)',
            fontWeight: 'bold',
            marginBottom: '24px'
          }}
        >
          {BUSINESS_INFO.name}
        </h1>
        
        {/* Slogan do negócio */}
        <p 
          style={{
            fontSize: 'clamp(1.2rem, 4vw, 1.5rem)',
            marginBottom: '32px',
            opacity: 0.9
          }}
        >
          {BUSINESS_INFO.tagline}
        </p>
        
        {/* Botões de ação principais */}
        <div 
          className="hero-buttons mobile-stack"
          style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center'
          }}
        >
          {/* Botão para agendar horário */}
          <button 
            onClick={() => setActiveTab('agendamento')}
            className="btn btn-primary hover-lift"
          >
            Agendar Horário
          </button>
          
          {/* Botão para ver serviços */}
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

// Exporta o componente para uso em outras partes do projeto
export default HeroSection;