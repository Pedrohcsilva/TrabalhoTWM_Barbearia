
// Página inicial do site
import React from 'react';
// Importa as seções principais da home
import { 
  HeroSection, 
  FeaturesSection, 
  TestimonialsSection 
} from '../sections';

// Props:
// setActiveTab: função para trocar a aba ativa pelo botão da HeroSection
const HomePage = ({ setActiveTab }) => {
  return (
    <div className="home-page">
      {/* Seção principal com chamada para ação */}
      <HeroSection setActiveTab={setActiveTab} />
      {/* Seção de diferenciais da barbearia */}
      <FeaturesSection />
      {/* Seção de depoimentos de clientes */}
      <TestimonialsSection />
    </div>
  );
};

// Exporta a página para uso no App.jsx
export default HomePage;