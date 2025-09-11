// Importa o React e as informações do negócio
import React from 'react';
import { BUSINESS_INFO } from '../../data';

// Componente da seção principal (hero) da página inicial
const HeroSection = ({ setActiveTab }) => {
  return (
    // Seção hero com fundo gradiente e informações principais
    <section 
      className="hero-section pattern-bg"
      style={{
        position: 'relative',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--gradient-hero)',
        color: 'white',
        overflow: 'hidden'
      }}
    >
      {/* Elementos decorativos */}
      <div 
        style={{
          position: 'absolute',
          top: '10%',
          right: '10%',
          width: '200px',
          height: '200px',
          background: 'var(--gradient-secondary)',
          borderRadius: '50%',
          opacity: 0.1,
          animation: 'float 6s ease-in-out infinite'
        }}
      ></div>
      <div 
        style={{
          position: 'absolute',
          bottom: '20%',
          left: '5%',
          width: '150px',
          height: '150px',
          background: 'var(--gradient-secondary)',
          borderRadius: '50%',
          opacity: 0.08,
          animation: 'float 8s ease-in-out infinite reverse'
        }}
      ></div>
      
      {/* Sobreposição sutil para dar destaque ao conteúdo */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.2)'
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
          className="gradient-text"
          style={{
            fontSize: 'clamp(3rem, 8vw, 5rem)',
            fontWeight: 'bold',
            marginBottom: '24px',
            textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
            background: 'linear-gradient(45deg, white, var(--secondary-300))',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          {BUSINESS_INFO.name}
        </h1>
        
        {/* Linha decorativa */}
        <div className="divider" style={{ width: '120px', margin: '0 auto 32px auto' }}></div>
        
        {/* Slogan do negócio */}
        <p 
          style={{
            fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
            marginBottom: '48px',
            opacity: 0.95,
            fontWeight: 300,
            letterSpacing: '1px',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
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
            onClick={() => {
              console.log('🗓️ Botão "Agendar Horário" clicado na Hero Section');
              setActiveTab('agendamento');
            }}
            className="btn btn-primary hover-lift"
          >
            Agendar Horário
          </button>
          
          {/* Botão para ver serviços */}
          <button 
            onClick={() => {
              console.log('✂️ Botão "Nossos Serviços" clicado na Hero Section');
              setActiveTab('serviços');
            }}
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