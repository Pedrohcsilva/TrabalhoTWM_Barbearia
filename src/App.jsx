import React, { useState } from 'react';
import { NavBar, WhatsAppButton } from './components/common';
import { 
  HomePage, 
  AboutPage, 
  ServicesPage, 
  ContactPage, 
  BookingPage 
} from './components/pages';
import './styles/index.css';
import './styles/components.css';
import './styles/animations.css';

const BarbeariaPedro = () => {
  const [activeTab, setActiveTab] = useState('inicio');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

  return (
    <div className="app">
      <NavBar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />
      
      <main>
        {renderPage()}
      </main>
      
      <WhatsAppButton />
    </div>
  );
};

export default BarbeariaPedro;