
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
    setActiveTab('agendamento');
  };

  // Renderiza a página de serviços
  return (
    <div className="page-container" style={{ paddingTop: '80px', minHeight: '100vh', background: '#f9fafb' }}>
      <div className="container" style={{ padding: '64px 20px' }}>
        {/* Título da página */}
        <h1 
          style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            textAlign: 'center',
            color: '#1e3a8a',
            marginBottom: '64px'
          }}
        >
          Nossos Serviços
        </h1>
        {/* Lista de serviços em cards */}
        <div className="grid grid-cols-4" style={{ marginBottom: '64px' }}>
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
          className="animate-fadeIn"
          style={{
            background: '#1e3a8a',
            color: 'white',
            padding: '48px',
            borderRadius: '16px',
            textAlign: 'center',
            boxShadow: '0 10px 25px rgba(30, 58, 138, 0.3)'
          }}
        >
          <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '16px' }}>
            Produtos Premium
          </h2>
          <p style={{ fontSize: '18px', marginBottom: '32px', opacity: 0.9 }}>
            Utilizamos apenas produtos de alta qualidade para garantir o melhor resultado e cuidado com seus cabelos e pele.
          </p>
          {/* Cards de produtos premium */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', flexWrap: 'wrap', marginBottom: '32px' }}>
            <div style={{ textAlign: 'center' }}>
              <h4 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>Shampoos</h4>
              <p style={{ opacity: 0.8 }}>Marcas premium para todos os tipos de cabelo</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h4 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>Óleos</h4>
              <p style={{ opacity: 0.8 }}>Hidratação e brilho natural</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h4 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>Pomadas</h4>
              <p style={{ opacity: 0.8 }}>Fixação e modelagem duradoura</p>
            </div>
          </div>

          {/* Botão para agendar horário */}
          <button 
            onClick={() => setActiveTab('agendamento')}
            className="btn btn-secondary hover-lift"
            style={{ 
              background: 'white',
              color: '#1e3a8a',
              border: 'none',
              fontSize: '18px',
              padding: '16px 32px'
            }}
          >
            Agende seu Horário
          </button>
        </div>

        {/* Seção de Dicas de cuidados */}
        <div style={{ marginTop: '64px' }}>
          <h2 
            style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              textAlign: 'center',
              color: '#1e3a8a',
              marginBottom: '48px'
            }}
          >
            Dicas de Cuidados
          </h2>
          {/* Cards de dicas */}
          <div className="grid grid-cols-3">
            <div className="card hover-lift">
              <h4 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '12px' }}>
                Cuidados com o Cabelo
              </h4>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                Lave o cabelo a cada 2-3 dias, use produtos adequados ao seu tipo de cabelo e evite água muito quente.
              </p>
            </div>
            <div className="card hover-lift">
              <h4 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '12px' }}>
                Manutenção da Barba
              </h4>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                Use óleos específicos para barba, escove diariamente e mantenha a higiene com produtos adequados.
              </p>
            </div>
            <div className="card hover-lift">
              <h4 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '12px' }}>
                Frequência Ideal
              </h4>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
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