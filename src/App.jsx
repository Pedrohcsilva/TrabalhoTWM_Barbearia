
// Importa React e o hook useState para gerenciar estados
import React, { useState } from 'react';
// Importa componentes comuns da aplicação
import { NavBar } from './components/common';
// Importa as páginas principais do site
import { 
  HomePage, 
  AboutPage, 
  ServicesPage, 
  ContactPage, 
  BookingPage,
  StorePage
} from './components/pages';
// Importa os estilos globais
import './styles/index.css';
import './styles/components.css';
import './styles/animations.css';

// Componente principal da aplicação
const BarbeariaPedro = () => {
  // Estado para controlar a aba ativa do menu
  // Gerencia toda navegação SPA (Single Page Application)
  const [activeTab, setActiveTab] = useState('inicio');
  
  // Estado para controlar se o menu mobile está aberto
  // Usado para responsividade em dispositivos móveis
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Função que retorna a página de acordo com a aba ativa
  // Router manual para navegação entre páginas sem library externa
  const renderPage = () => {
    console.log(`🏠 Renderizando página: ${activeTab}`);
    console.log(`📱 Menu mobile está: ${isMenuOpen ? 'aberto' : 'fechado'}`);
    
    switch (activeTab) {
      case 'inicio':
        return <HomePage setActiveTab={setActiveTab} />;
      case 'sobre':
        return <AboutPage />;
      case 'serviços':
        return <ServicesPage setActiveTab={setActiveTab} />;
      case 'loja':
        return <StorePage />;
      case 'contato':
        return <ContactPage />;
      case 'agendamento':
        return <BookingPage />;
      default:
        console.warn(`⚠️ Aba não reconhecida: ${activeTab}, redirecionando para início`);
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
    </div>
  );
};

// Exporta o componente principal para ser usado no main.jsx
export default BarbeariaPedro;