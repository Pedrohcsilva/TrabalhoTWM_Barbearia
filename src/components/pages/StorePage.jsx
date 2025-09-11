// Página da loja de produtos da barbearia
import React, { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { products } from '../../data/products';
import ProductCard from '../sections/ProductCard';
import ShoppingCartModal from '../sections/ShoppingCartModal';

// Página da loja com produtos e carrinho
const StorePage = () => {
  // Estado do carrinho (array de {id, quantity})
  const [cartItems, setCartItems] = useState([]);
  
  // Estado do modal do carrinho
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Quantidade total de itens no carrinho
  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Adicionar produto ao carrinho
  const handleAddToCart = (product) => {
    console.log(`🛒 Adicionando "${product.name}" ao carrinho`);
    console.log(`💰 Preço unitário: ${product.price} | 📦 Categoria: ${product.category}`);
    
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        console.log(`📈 Aumentando quantidade de "${product.name}" para ${existingItem.quantity + 1}`);
        const updatedItems = prevItems.map(item =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        console.log(`🛒 Total de itens no carrinho: ${updatedItems.reduce((sum, item) => sum + item.quantity, 0)}`);
        return updatedItems;
      } else {
        console.log(`✨ Novo produto "${product.name}" adicionado ao carrinho`);
        const newItems = [...prevItems, { id: product.id, quantity: 1 }];
        console.log(`🛒 Total de itens no carrinho: ${newItems.reduce((sum, item) => sum + item.quantity, 0)}`);
        return newItems;
      }
    });
  };

  // Atualizar quantidade de um item
  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      handleRemoveItem(productId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId 
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // Remover item do carrinho
  const handleRemoveItem = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  // Finalizar compra (fake)
  const handleCheckout = (items, total) => {
    console.log('🎉 Compra finalizada com sucesso!');
    
    // Simulação de processo de checkout
    alert(`Compra realizada com sucesso!\n\nTotal: R$ ${total.toFixed(2).replace('.', ',')}\n\nObrigado por comprar na Barbearia do Pedro!`);
    
    // Limpa o carrinho
    setCartItems([]);
    setIsCartOpen(false);
    
    console.log('🧹 Carrinho limpo após compra');
  };

  // Obter quantidade de um produto no carrinho
  const getCartQuantity = (productId) => {
    const item = cartItems.find(item => item.id === productId);
    return item ? item.quantity : 0;
  };

  return (
    // Container principal da página da loja
    // Estrutura semântica para SEO e acessibilidade
    <div className="page-container" style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--neutral-50)' }}>
      <div className="container" style={{ padding: '64px 20px' }}>
        
        {/* Header da loja com título principal e call-to-action */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '32px'
        }}>
          <div>
            <h1 
              className="gradient-text"
              style={{
                fontSize: '2.8rem',
                fontWeight: 'bold',
                marginBottom: '8px'
              }}
            >
              🛍️ Loja da Barbearia
            </h1>
            <p style={{ 
              fontSize: '18px', 
              color: 'var(--neutral-600)',
              marginBottom: '16px'
            }}>
              Produtos profissionais para cuidados masculinos
            </p>
            <div className="divider" style={{ width: '120px', margin: '0' }}></div>
          </div>
          
          {/* Botão do carrinho */}
          <button
            onClick={() => {
              console.log(`🛒 Abrindo carrinho - ${totalCartItems} itens`);
              setIsCartOpen(true);
            }}
            className="btn btn-primary hover-lift"
            style={{ 
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <ShoppingCart size={20} />
            Carrinho
            {totalCartItems > 0 && (
              <span 
                style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  background: 'var(--secondary-500)',
                  color: 'var(--neutral-900)',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}
              >
                {totalCartItems}
              </span>
            )}
          </button>
        </div>

        {/* Grid de produtos */}
        <div className="grid grid-cols-3 stagger-animation" style={{ marginBottom: '64px' }}>
          {products.map(product => (
            <ProductCard 
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              cartQuantity={getCartQuantity(product.id)}
            />
          ))}
        </div>

        {/* Seção de informações adicionais */}
        <div 
          className="animate-fadeIn"
          style={{
            background: 'var(--gradient-primary)',
            color: 'white',
            padding: '48px',
            borderRadius: 'var(--radius-2xl)',
            textAlign: 'center',
            marginTop: '64px'
          }}
        >
          <h2 style={{ 
            fontSize: '28px', 
            fontWeight: 'bold', 
            marginBottom: '16px'
          }}>
            🚚 Entrega e Retirada
          </h2>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '40px',
            flexWrap: 'wrap',
            marginTop: '32px'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>🏪</div>
              <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>
                Retirada na Loja
              </h4>
              <p style={{ opacity: 0.9, fontSize: '14px' }}>Gratuita</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>🚚</div>
              <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>
                Entrega Local
              </h4>
              <p style={{ opacity: 0.9, fontSize: '14px' }}>R$ 10,00</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>💳</div>
              <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>
                Pagamento
              </h4>
              <p style={{ opacity: 0.9, fontSize: '14px' }}>Cartão ou PIX</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal do carrinho */}
      <ShoppingCartModal 
        cartItems={cartItems}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
};

// Exporta a página da loja
export default StorePage;
