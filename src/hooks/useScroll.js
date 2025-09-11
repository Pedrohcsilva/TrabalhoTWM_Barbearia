// Importa os hooks useState e useEffect do React
import { useState, useEffect } from 'react';

// Hook personalizado para detectar se a página foi rolada além de um limite
export const useScroll = (threshold = 50) => {
  // Estado que indica se a rolagem passou do limite
  const [isScrolled, setIsScrolled] = useState(false);

  // Efeito para adicionar/remover o listener de scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > threshold);
    };
    window.addEventListener('scroll', handleScroll);
    // Remove o listener ao desmontar
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  // Retorna se está rolado ou não
  return isScrolled;
};