// Importa o React e o componente de formulário de agendamento
import React from 'react';
import { BookingForm } from '../forms';

// Componente principal da página de agendamento
const BookingPage = () => {
  // Função para lidar com o envio do formulário e mostrar apenas alerta de confirmação
  const handleBookingSubmit = (formData) => {
    alert('Horário marcado com sucesso! Obrigado por agendar conosco.');
  };

  return (
    // Container principal da página de agendamento
    <div className="page-container" style={{ paddingTop: '80px', minHeight: '100vh', background: '#f9fafb' }}>
      <div className="container" style={{ padding: '64px 20px' }}>
        {/* Título da página */}
        <h1 
          style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            textAlign: 'center',
            color: '#1e3a8a',
            marginBottom: '16px'
          }}
        >
          Agendar Horário
        </h1>
        
        {/* Descrição da página */}
        <p 
          style={{
            textAlign: 'center',
            color: '#6b7280',
            fontSize: '18px',
            marginBottom: '48px',
            maxWidth: '600px',
            margin: '0 auto 48px auto'
          }}
        >
          Escolha o serviço, data e horário que melhor se adequam à sua agenda. 
          Entraremos em contato via WhatsApp para confirmação.
        </p>

        {/* Formulário de agendamento */}
        <BookingForm onSubmit={handleBookingSubmit} />

        {/* Informações adicionais sobre o processo de agendamento */}
        <div style={{ marginTop: '48px', maxWidth: '600px', margin: '48px auto 0' }}>
          <div 
            style={{
              background: 'white',
              padding: '24px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
          >
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '16px' }}>
              Como funciona o agendamento?
            </h3>
            
            <div style={{ display: 'grid', gap: '16px' }}>
              {/* Passo 1 */}
              <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                <div 
                  style={{
                    background: '#2563eb',
                    color: 'white',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    flexShrink: 0
                  }}
                >
                  1
                </div>
                <p style={{ color: '#6b7280', margin: 0 }}>
                  Preencha o formulário com seus dados e preferências
                </p>
              </div>
              
              {/* Passo 2 */}
              <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                <div 
                  style={{
                    background: '#2563eb',
                    color: 'white',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    flexShrink: 0
                  }}
                >
                  2
                </div>
                <p style={{ color: '#6b7280', margin: 0 }}>
                  Você será redirecionado para nosso WhatsApp
                </p>
              </div>
              
              {/* Passo 3 */}
              <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                <div 
                  style={{
                    background: '#2563eb',
                    color: 'white',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    flexShrink: 0
                  }}
                >
                  3
                </div>
                <p style={{ color: '#6b7280', margin: 0 }}>
                  Confirmaremos seu agendamento e enviaremos um lembrete
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Exporta o componente para uso em outras partes do projeto
export default BookingPage;