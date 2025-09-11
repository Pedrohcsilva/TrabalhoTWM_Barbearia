
// Página de serviços da barbearia
import React from 'react';
// Lista de serviços disponíveis
import { services } from '../../data';
// Card de serviço individual
import { ServiceCard } from '../sections';

// Props:
// setActiveTab: função para trocar a aba ativa (usada para agendamento)
const ServicesPage = ({ setActiveTab }) => {
  // Função chamada ao clicar em um serviço (pode ser expandida para mostrar detalhes)
  const handleServiceClick = (service) => {
    console.log(`🎯 Serviço "${service.name}" clicado na página de serviços`);
    setActiveTab('agendamento');
  };

  // Renderiza a página de serviços
  return (
    <div className="page-container" style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--neutral-50)' }}>
      <div className="container" style={{ padding: '64px 20px' }}>
        {/* Título da página */}
        <h1 
          className="gradient-text"
          style={{
            fontSize: '2.8rem',
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: '16px'
          }}
        >
          Nossos Serviços
        </h1>
        {/* Linha decorativa */}
        <div className="divider"></div>
        
        {/* Lista de serviços em cards */}
        <div className="grid grid-cols-4 stagger-animation" style={{ marginBottom: '80px' }}>
          {services.map((service) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              onClick={handleServiceClick}
            />
          ))}
        </div>

        {/* Seção de Produtos Premium */}
        <div 
          className="animate-fadeIn hover-lift"
          style={{
            background: 'var(--gradient-primary)',
            color: 'white',
            padding: '64px 48px',
            borderRadius: 'var(--radius-2xl)',
            textAlign: 'center',
            boxShadow: 'var(--shadow-primary)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Elemento decorativo */}
          <div 
            style={{
              position: 'absolute',
              top: '-50%',
              right: '-10%',
              width: '300px',
              height: '300px',
              background: 'var(--gradient-secondary)',
              borderRadius: '50%',
              opacity: 0.1
            }}
          ></div>
          
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '24px', position: 'relative' }}>
            ✨ Produtos Premium
          </h2>
          <p style={{ fontSize: '20px', marginBottom: '48px', opacity: 0.95, position: 'relative' }}>
            Utilizamos apenas produtos de alta qualidade para garantir o melhor resultado e cuidado com seus cabelos e pele.
          </p>
          {/* Cards de produtos premium */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', flexWrap: 'wrap', marginBottom: '32px' }}>
            <div className="hover-scale" style={{ textAlign: 'center', padding: '24px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: 'var(--radius-lg)', backdropFilter: 'blur(10px)' }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>🧴</div>
              <h4 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>Shampoos</h4>
              <p style={{ opacity: 0.9 }}>Marcas premium para todos os tipos de cabelo</p>
            </div>
            <div className="hover-scale" style={{ textAlign: 'center', padding: '24px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: 'var(--radius-lg)', backdropFilter: 'blur(10px)' }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>✨</div>
              <h4 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>Óleos</h4>
              <p style={{ opacity: 0.9 }}>Hidratação e brilho natural</p>
            </div>
            <div className="hover-scale" style={{ textAlign: 'center', padding: '24px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: 'var(--radius-lg)', backdropFilter: 'blur(10px)' }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>💎</div>
              <h4 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>Pomadas</h4>
              <p style={{ opacity: 0.9 }}>Fixação e modelagem duradoura</p>
            </div>

          {/* Botão para agendar horário */}
          <button 
            onClick={() => {
              console.log('🗓️ Botão "Agende seu Horário" clicado na seção de Produtos Premium');
              setActiveTab('agendamento');
            }}
            className="btn btn-secondary hover-lift"
            style={{ 
              fontSize: '20px',
              padding: '20px 40px',
              position: 'relative'
            }}
          >
            🗓️ Agende seu Horário
          </button>
        </div>
      </div>

        {/* Seção de Dicas de cuidados */}
        <div style={{ marginTop: '96px' }}>
          <h2 
            className="gradient-text"
            style={{
              fontSize: '2.4rem',
              fontWeight: 'bold',
              textAlign: 'center',
              marginBottom: '24px'
            }}
          >
            💡 Dicas de Cuidados
          </h2>
          <div className="divider" style={{ marginBottom: '64px' }}></div>
          
          {/* Cards de dicas */}
          <div className="grid grid-cols-3 stagger-animation">
            <div className="card hover-lift">
              <div style={{ fontSize: '48px', textAlign: 'center', marginBottom: '20px' }}>💇‍♂️</div>
              <h4 style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--primary-800)', marginBottom: '16px', textAlign: 'center' }}>
                Cuidados com o Cabelo
              </h4>
              <p style={{ color: 'var(--neutral-600)', lineHeight: '1.8', textAlign: 'center' }}>
                Lave o cabelo a cada 2-3 dias, use produtos adequados ao seu tipo de cabelo e evite água muito quente.
              </p>
            </div>
            <div className="card hover-lift">
              <div style={{ fontSize: '48px', textAlign: 'center', marginBottom: '20px' }}>🧔</div>
              <h4 style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--primary-800)', marginBottom: '16px', textAlign: 'center' }}>
                Manutenção da Barba
              </h4>
              <p style={{ color: 'var(--neutral-600)', lineHeight: '1.8', textAlign: 'center' }}>
                Use óleos específicos para barba, escove diariamente e mantenha a higiene com produtos adequados.
              </p>
            </div>
            <div className="card hover-lift">
              <div style={{ fontSize: '48px', textAlign: 'center', marginBottom: '20px' }}>⏰</div>
              <h4 style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--primary-800)', marginBottom: '16px', textAlign: 'center' }}>
                Frequência Ideal
              </h4>
              <p style={{ color: 'var(--neutral-600)', lineHeight: '1.8', textAlign: 'center' }}>
                Corte: 3-4 semanas • Barba: 1-2 semanas • Sobrancelha: 2-3 semanas
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Exporta a página para uso no App.jsx
export default ServicesPage;