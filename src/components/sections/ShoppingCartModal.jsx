// Componente do carrinho de compras
import React from 'react';
import { X, Plus, Minus, ShoppingCart } from 'lucide-react';
import { getProductById, calculateCartTotal, formatCartTotal } from '../../data/products';
import { formatPrice } from '../../utils';

// Props:
// cartItems: itens no carrinho [{id, quantity}]
// isOpen: se o carrinho está aberto
// onClose: função para fechar o carrinho
// onUpdateQuantity: função para atualizar quantidade
// onRemoveItem: função para remover item
// onCheckout: função para finalizar compra
const ShoppingCartModal = ({ 
  cartItems, 
  isOpen, 
  onClose, 
  onUpdateQuantity, 
  onRemoveItem, 
  onCheckout 
}) => {
  
  if (!isOpen) return null;

  // Calcula total do carrinho
  const total = calculateCartTotal(cartItems);

  // Handler para finalizar compra
  const handleCheckout = () => {
    console.log('💳 Finalizando compra do carrinho');
    console.log('🛒 Itens no carrinho:', cartItems.map(item => {
      const product = getProductById(item.id);
      return {
        produto: product.name,
        quantidade: item.quantity,
        precoUnitario: product.price,
        subtotal: formatPrice(product.priceNumber * item.quantity)
      };
    }));
    console.log('💰 Total da compra:', formatCartTotal(total));
    onCheckout(cartItems, total);
  };

  return (
    // Overlay do modal
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'flex-end'
      }}
      onClick={onClose}
    >
      {/* Modal do carrinho */}
      <div 
        style={{
          background: 'white',
          width: '400px',
          height: '100vh',
          padding: '24px',
          overflowY: 'auto',
          boxShadow: 'var(--shadow-2xl)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header do carrinho */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: 'bold', 
            color: 'var(--primary-800)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <ShoppingCart size={24} />
            Carrinho
          </h2>
          <button 
            onClick={() => {
              console.log('❌ Carrinho fechado');
              onClose();
            }}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: 'var(--radius-md)',
              transition: 'var(--transition-fast)'
            }}
          >
            <X size={24} color="var(--neutral-600)" />
          </button>
        </div>

        {/* Lista de itens */}
        {cartItems.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px 20px',
            color: 'var(--neutral-500)'
          }}>
            <ShoppingCart size={48} color="var(--neutral-300)" style={{ marginBottom: '16px' }} />
            <p style={{ fontSize: '18px' }}>Seu carrinho está vazio</p>
            <p style={{ fontSize: '14px', marginTop: '8px' }}>Adicione alguns produtos para começar!</p>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: '24px' }}>
              {cartItems.map(item => {
                const product = getProductById(item.id);
                const subtotal = product.priceNumber * item.quantity;
                
                return (
                  <div 
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '16px',
                      border: '1px solid var(--neutral-200)',
                      borderRadius: 'var(--radius-lg)',
                      marginBottom: '12px',
                      background: 'var(--neutral-50)'
                    }}
                  >
                    {/* Emoji do produto */}
                    <div style={{ fontSize: '32px', marginRight: '12px' }}>
                      {product.image}
                    </div>
                    
                    {/* Informações do produto */}
                    <div style={{ flex: 1 }}>
                      <h4 style={{ 
                        fontSize: '16px', 
                        fontWeight: 'bold', 
                        color: 'var(--primary-800)',
                        marginBottom: '4px'
                      }}>
                        {product.name}
                      </h4>
                      <p style={{ 
                        fontSize: '14px', 
                        color: 'var(--neutral-500)',
                        marginBottom: '8px'
                      }}>
                        {product.price} cada
                      </p>
                      <p style={{ 
                        fontSize: '14px', 
                        fontWeight: 'bold',
                        color: 'var(--secondary-600)'
                      }}>
                        Subtotal: {formatPrice(subtotal)}
                      </p>
                    </div>
                    
                    {/* Controles de quantidade */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button 
                        onClick={() => {
                          console.log(`➖ Diminuindo quantidade de "${product.name}"`);
                          onUpdateQuantity(item.id, Math.max(0, item.quantity - 1));
                        }}
                        style={{
                          background: 'var(--neutral-200)',
                          border: 'none',
                          width: '32px',
                          height: '32px',
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <Minus size={16} />
                      </button>
                      
                      <span style={{ 
                        minWidth: '24px', 
                        textAlign: 'center',
                        fontWeight: 'bold'
                      }}>
                        {item.quantity}
                      </span>
                      
                      <button 
                        onClick={() => {
                          console.log(`➕ Aumentando quantidade de "${product.name}"`);
                          onUpdateQuantity(item.id, item.quantity + 1);
                        }}
                        style={{
                          background: 'var(--primary-500)',
                          border: 'none',
                          width: '32px',
                          height: '32px',
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white'
                        }}
                      >
                        <Plus size={16} />
                      </button>
                      
                      <button 
                        onClick={() => {
                          console.log(`🗑️ Removendo "${product.name}" do carrinho`);
                          onRemoveItem(item.id);
                        }}
                        style={{
                          background: 'var(--error)',
                          border: 'none',
                          width: '32px',
                          height: '32px',
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          marginLeft: '8px'
                        }}
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Total e checkout */}
            <div style={{ 
              borderTop: '2px solid var(--neutral-200)',
              paddingTop: '20px'
            }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                <span style={{ 
                  fontSize: '20px', 
                  fontWeight: 'bold',
                  color: 'var(--primary-800)'
                }}>
                  Total:
                </span>
                <span style={{ 
                  fontSize: '24px', 
                  fontWeight: 'bold',
                  color: 'var(--secondary-600)'
                }}>
                  {formatCartTotal(total)}
                </span>
              </div>
              
              <button 
                onClick={handleCheckout}
                className="btn btn-primary hover-lift"
                style={{ 
                  width: '100%',
                  fontSize: '18px',
                  padding: '16px'
                }}
              >
                🛒 Finalizar Compra
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Exporta o componente do carrinho
export default ShoppingCartModal;
