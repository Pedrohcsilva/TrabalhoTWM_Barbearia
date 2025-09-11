// Importa os hooks useState e useEffect do React
import { useState, useEffect } from 'react';

// Hook personalizado para detectar se a página foi rolada além de um limite
// Usado principalmente para aplicar efeitos visuais na navbar
export const useScroll = (threshold = 50) => {
  // Estado que indica se a rolagem passou do limite
  const [isScrolled, setIsScrolled] = useState(false);

  // Efeito para adicionar/remover o listener de scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const shouldBeScrolled = scrollTop > threshold;
      
      // Log apenas quando o estado muda para evitar spam no console
      if (shouldBeScrolled !== isScrolled) {
        console.log(`📜 Scroll: ${scrollTop}px (threshold: ${threshold}px) - Navbar ${shouldBeScrolled ? 'com fundo' : 'transparente'}`);
        setIsScrolled(shouldBeScrolled);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    console.log(`🎣 Hook useScroll ativo com threshold: ${threshold}px`);
    
    // Remove o listener ao desmontar
    return () => {
      window.removeEventListener('scroll', handleScroll);
      console.log(`🧹 Hook useScroll removido (cleanup)`);
    };
  }, [threshold, isScrolled]);

  // Retorna se está rolado ou não
  return isScrolled;
};