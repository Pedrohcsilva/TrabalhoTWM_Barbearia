import React from 'react';
import { Menu, X, Scissors } from 'lucide-react';
import { useScroll } from '../../hooks';
import { NAVIGATION_TABS } from '../../data';

const NavBar = ({ activeTab, setActiveTab, isMenuOpen, setIsMenuOpen }) => {
  const isScrolled = useScroll(50);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setIsMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : 'navbar-transparent'}`}>
      <div className="nav-content">
        <div className="logo">
          <Scissors color="white" size={32} />
          <h1 className="logo-text">Barbearia do Pedro</h1>
        </div>
        
        {/* Desktop Menu */}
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

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-button mobile-only"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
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

export default NavBar;