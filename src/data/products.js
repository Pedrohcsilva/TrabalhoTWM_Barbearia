// Importa as imagens dos produtos
import gelFixadorImg from '../assets/geldecabelo.webp';
import pomadaModeladoraImg from '../assets/pomadamodeladora.webp';
import gelMolhadoImg from '../assets/gelefeito molhado.webp';
import oleoCapilarImg from '../assets/oleocapilar.avif';
import shampooPremiumImg from '../assets/shampoo.png';
import condicionadorImg from '../assets/condicionador.png';
import penteMadeiraImg from '../assets/pentedemadeira.webp';
import escovaBarbeiraImg from '../assets/escovadebarba.webp';

// Lista de produtos disponíveis para venda na barbearia
export const products = [
  // Géis e Pomadas
  {
    id: 1,
    name: 'Gel Fixador Premium',
    price: 'R$ 25,00',
    priceNumber: 25,
    originalPrice: 30,
    discount: 17,
    description: 'Gel de alta fixação para cabelos masculinos, ideal para penteados modernos',
    category: 'gel',
    image: gelFixadorImg,
    brand: 'Barbearia Pedro',
    inStock: true,
    quantity: 0
  },
  {
    id: 2,
    name: 'Pomada Modeladora Strong',
    price: 'R$ 35,00',
    priceNumber: 35,
    description: 'Pomada de fixação forte com brilho natural, perfeita para estilos clássicos',
    category: 'pomada',
    image: pomadaModeladoraImg,
    brand: 'Premium Barber',
    inStock: true,
    quantity: 0
  },
  {
    id: 3,
    name: 'Gel Efeito Molhado',
    price: 'R$ 22,00',
    priceNumber: 22,
    description: 'Gel com efeito molhado duradouro, ideal para looks despojados',
    category: 'gel',
    image: gelMolhadoImg,
    brand: 'Barbearia Pedro',
    inStock: true,
    quantity: 0
  },
  
  // Óleos e Tratamentos
  {
    id: 4,
    name: 'Óleo para Barba Premium',
    price: 'R$ 45,00',
    priceNumber: 45,
    originalPrice: 55,
    discount: 18,
    description: 'Óleo nutritivo para barba, hidrata e dá brilho natural',
    category: 'oleo',
    image: gelFixadorImg, // Usando uma imagem placeholder por enquanto
    brand: 'Beard Master',
    inStock: true,
    quantity: 0
  },
  {
    id: 5,
    name: 'Óleo Capilar Reparador',
    price: 'R$ 38,00',
    priceNumber: 38,
    description: 'Óleo reparador para cabelos danificados, com vitamina E',
    category: 'oleo',
    image: oleoCapilarImg,
    brand: 'Hair Care Pro',
    inStock: true,
    quantity: 0
  },
  
  // Shampoos e Condicionadores
  {
    id: 6,
    name: 'Shampoo Anticaspa Premium',
    price: 'R$ 28,00',
    priceNumber: 28,
    description: 'Shampoo especial para combate à caspa, com ingredientes naturais',
    category: 'shampoo',
    image: shampooPremiumImg,
    brand: 'Clean Hair',
    inStock: true,
    quantity: 0
  },
  {
    id: 7,
    name: 'Condicionador Hidratante',
    price: 'R$ 25,00',
    priceNumber: 25,
    description: 'Condicionador hidratante para cabelos ressecados',
    category: 'condicionador',
    image: condicionadorImg,
    brand: 'Hydro Care',
    inStock: false,
    quantity: 0
  },
  
  // Acessórios
  {
    id: 8,
    name: 'Pente de Madeira Profissional',
    price: 'R$ 15,00',
    priceNumber: 15,
    description: 'Pente de madeira natural, antiestático e durável',
    category: 'acessorio',
    image: penteMadeiraImg,
    brand: 'Wood Style',
    inStock: true,
    quantity: 0
  },
  {
    id: 9,
    name: 'Escova de Barba Natural',
    price: 'R$ 32,00',
    priceNumber: 32,
    originalPrice: 40,
    discount: 20,
    description: 'Escova de cerdas naturais para modelagem e cuidado da barba',
    category: 'acessorio',
    image: escovaBarbeiraImg,
    brand: 'Brush Master',
    inStock: true,
    quantity: 0
  },
  
  // Kits e Combos
  {
    id: 10,
    name: 'Kit Completo Barba',
    price: 'R$ 85,00',
    priceNumber: 85,
    originalPrice: 110,
    discount: 23,
    description: 'Kit completo: óleo, shampoo para barba, escova e pente',
    category: 'kit',
    image: escovaBarbeiraImg, // Usando uma imagem placeholder por enquanto
    brand: 'Barbearia Pedro',
    inStock: true,
    quantity: 0
  }
];

// Categorias de produtos
export const productCategories = [
  { id: 'all', name: 'Todos os Produtos', icon: '🛍️' },
  { id: 'gel', name: 'Géis', icon: '💧' },
  { id: 'pomada', name: 'Pomadas', icon: '💎' },
  { id: 'oleo', name: 'Óleos', icon: '✨' },
  { id: 'shampoo', name: 'Shampoos', icon: '🧴' },
  { id: 'condicionador', name: 'Condicionadores', icon: '💆‍♂️' },
  { id: 'acessorio', name: 'Acessórios', icon: '🪄' },
  { id: 'kit', name: 'Kits', icon: '🎁' }
];

// Funções utilitárias para produtos
// Sistema de busca e filtros para a loja

// Busca produto por ID único
export const getProductById = (id) => {
  const product = products.find(product => product.id === id);
  if (!product) {
    console.warn(`⚠️ Produto não encontrado com ID: ${id}`);
  }
  return product;
};

// Filtra produtos por categoria
export const getProductsByCategory = (category) => {
  if (category === 'all') {
    console.log(`🏷️ Listando todos os produtos: ${products.length} itens`);
    return products;
  }
  
  const filtered = products.filter(product => product.category === category);
  console.log(`🏷️ Produtos da categoria "${category}": ${filtered.length} itens`);
  return filtered;
};

// Retorna apenas produtos em estoque
export const getProductsInStock = () => {
  const inStock = products.filter(product => product.inStock);
  console.log(`📦 Produtos em estoque: ${inStock.length}/${products.length}`);
  return inStock;
};

// Calcula total do carrinho com logs detalhados
export const calculateCartTotal = (cartItems) => {
  console.log(`🧮 Calculando total do carrinho com ${cartItems.length} tipos de produto`);
  
  const total = cartItems.reduce((total, item) => {
    const product = getProductById(item.id);
    if (!product) {
      console.error(`❌ Produto não encontrado no cálculo: ID ${item.id}`);
      return total;
    }
    
    const itemTotal = product.priceNumber * item.quantity;
    console.log(`📊 ${product.name}: ${item.quantity}x R$ ${product.priceNumber} = R$ ${itemTotal}`);
    return total + itemTotal;
  }, 0);
  
  console.log(`💰 Total do carrinho: R$ ${total.toFixed(2)}`);
  return total;
};

// Formata valor monetário brasileiro
export const formatCartTotal = (total) => {
  const formatted = `R$ ${total.toFixed(2).replace('.', ',')}`;
  console.log(`💱 Valor formatado: ${formatted}`);
  return formatted;
};
