
// Importa React e o hook useState para gerenciar estados
import React, { useState } from 'react';
// Importa componentes comuns da aplicação
import { NavBar, WhatsAppButton } from './components/common';
// Importa as páginas principais do site
import { 
  HomePage, 
  AboutPage, 
  ServicesPage, 
  ContactPage, 
  BookingPage 
} from './components/pages';
// Importa os estilos globais
import './styles/index.css';
import './styles/components.css';
import './styles/animations.css';

// Componente principal da aplicação
const BarbeariaPedro = () => {
  // Estado para controlar a aba ativa do menu
  const [activeTab, setActiveTab] = useState('inicio');
  // Estado para controlar se o menu mobile está aberto
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Função que retorna a página de acordo com a aba ativa
  const renderPage = () => {
    switch (activeTab) {
      case 'inicio':
        return <HomePage setActiveTab={setActiveTab} />;
      case 'sobre':
        return <AboutPage />;
      case 'serviços':
        return <ServicesPage setActiveTab={setActiveTab} />;
      case 'contato':
        return <ContactPage />;
      case 'agendamento':
        return <BookingPage />;
      default:
        return <HomePage setActiveTab={setActiveTab} />;
    }
  };

  // Renderiza a estrutura principal do site
  return (
    <div className="app">
      {/* Barra de navegação fixa no topo */}
      <NavBar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />
      {/* Conteúdo principal da página */}
      <main>
        {renderPage()}
      </main>
      {/* Botão flutuante do WhatsApp */}
      <WhatsAppButton />
    </div>
  );
};

// Exporta o componente principal para ser usado no main.jsx
export default BarbeariaPedro;