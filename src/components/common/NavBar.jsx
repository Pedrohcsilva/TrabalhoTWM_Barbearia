
// Componente da barra de navegação principal do site
import React from 'react';
// Ícones do menu e da tesoura
import { Menu, X, Scissors } from 'lucide-react';
// Hook para detectar se a página foi rolada
import { useScroll } from '../../hooks';
// Tabs de navegação (Início, Sobre, etc.)
import { NAVIGATION_TABS } from '../../data';

// Props:
// activeTab: aba ativa
// setActiveTab: função para trocar aba
// isMenuOpen: estado do menu mobile
// setIsMenuOpen: função para abrir/fechar menu mobile
const NavBar = ({ activeTab, setActiveTab, isMenuOpen, setIsMenuOpen }) => {
  // Detecta se a página foi rolada para aplicar fundo escuro
  const isScrolled = useScroll(50);

  // Troca a aba ativa e fecha o menu mobile
  const handleTabClick = (tabId) => {
    console.log(`📱 Menu navegação: "${tabId}" clicado`);
    setActiveTab(tabId);
    setIsMenuOpen(false);
  };

  // Renderiza a barra de navegação
  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : 'navbar-transparent'}`}>
      <div className="nav-content">
        {/* Logo e nome da barbearia */}
        <div className="logo">
          <Scissors color="white" size={32} />
          <h1 className="logo-text">Barbearia do Pedro</h1>
        </div>
        {/* Menu desktop */}
        <div className="desktop-menu desktop-only">
          {NAVIGATION_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`nav-button ${activeTab === tab.id ? 'nav-button-active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {/* Botão para abrir/fechar menu mobile */}
        <button
          className="mobile-menu-button mobile-only"
          onClick={() => {
            console.log(`🍔 Menu mobile ${isMenuOpen ? 'fechado' : 'aberto'}`);
            setIsMenuOpen(!isMenuOpen);
          }}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {/* Menu mobile aberto */}
      {isMenuOpen && (
        <div className="mobile-menu mobile-only">
          {NAVIGATION_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`mobile-menu-item ${
                activeTab === tab.id ? 'mobile-menu-item-active' : ''
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

// Exporta o componente para uso no App.jsx
export default NavBar;