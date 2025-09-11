// Componente de card de produto para a loja
import React from 'react';
import { formatPrice } from '../../utils';

// Props:
// product: dados do produto
// onAddToCart: função para adicionar ao carrinho
// cartQuantity: quantidade atual no carrinho
const ProductCard = ({ product, onAddToCart, cartQuantity = 0 }) => {
  
  // Handler para adicionar produto ao carrinho
  const handleAddToCart = () => {
    console.log(`🛒 Produto "${product.name}" adicionado ao carrinho`);
    console.log(`💰 Preço: ${product.price} | Categoria: ${product.category}`);
    onAddToCart(product);
  };

  return (
    <div 
      className="card hover-lift product-card"
      style={{
        textAlign: 'center',
        position: 'relative',
        opacity: product.inStock ? 1 : 0.6
      }}
    >
      {/* Badge de desconto */}
      {product.discount && (
        <div 
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'var(--gradient-secondary)',
            color: 'var(--neutral-900)',
            padding: '6px 10px',
            borderRadius: 'var(--radius-full)',
            fontSize: '12px',
            fontWeight: 'bold',
            zIndex: 1
          }}
        >
          -{product.discount}%
        </div>
      )}

      {/* Badge de estoque */}
      {!product.inStock && (
        <div 
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            background: 'var(--error)',
            color: 'white',
            padding: '6px 10px',
            borderRadius: 'var(--radius-full)',
            fontSize: '12px',
            fontWeight: 'bold',
            zIndex: 1
          }}
        >
          Esgotado
        </div>
      )}

      {/* Imagem do produto */}
      <div 
        className="product-image"
        style={{ 
          marginBottom: '20px',
          filter: product.inStock ? 'none' : 'grayscale(100%)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          backgroundColor: 'var(--neutral-100)'
        }}
      >
        <img 
          src={product.image} 
          alt={product.name}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderRadius: 'var(--radius-lg)'
          }}
          onError={(e) => {
            console.log(`❌ Erro ao carregar imagem do produto: ${product.name}`);
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        {/* Fallback emoji caso a imagem não carregue */}
        <div 
          style={{ 
            fontSize: '64px',
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            height: '200px',
            backgroundColor: 'var(--neutral-100)',
            borderRadius: 'var(--radius-lg)'
          }}
        >
          🛍️
        </div>
      </div>
      
      {/* Nome do produto */}
      <h3 className="card-title" style={{ fontSize: '20px', marginBottom: '8px' }}>
        {product.name}
      </h3>
      
      {/* Marca do produto */}
      <p style={{ 
        color: 'var(--neutral-500)', 
        fontSize: '14px', 
        marginBottom: '12px',
        fontWeight: '500'
      }}>
        {product.brand}
      </p>

      {/* Seção de preços */}
      <div className="price-section" style={{ marginBottom: '16px' }}>
        <p className="card-price" style={{ fontSize: '24px', fontWeight: '800', marginBottom: '4px' }}>
          {product.price}
        </p>
        
        {/* Preço original riscado */}
        {product.originalPrice && (
          <p 
            style={{
              textDecoration: 'line-through',
              color: 'var(--neutral-400)',
              fontSize: '16px',
              margin: '0'
            }}
          >
            {formatPrice(product.originalPrice)}
          </p>
        )}
      </div>
      
      {/* Descrição do produto */}
      <p className="card-text" style={{ marginBottom: '20px', lineHeight: '1.6' }}>
        {product.description}
      </p>

      {/* Quantidade no carrinho (se houver) */}
      {cartQuantity > 0 && (
        <div 
          style={{
            background: 'var(--gradient-primary)',
            color: 'white',
            padding: '8px 16px',
            borderRadius: 'var(--radius-lg)',
            marginBottom: '16px',
            fontSize: '14px',
            fontWeight: 'bold'
          }}
        >
          🛒 {cartQuantity} no carrinho
        </div>
      )}
      
      {/* Botão de adicionar ao carrinho */}
      <button
        onClick={handleAddToCart}
        disabled={!product.inStock}
        className={`btn ${product.inStock ? 'btn-primary' : 'btn-disabled'} hover-lift`}
        style={{ 
          width: '100%',
          opacity: product.inStock ? 1 : 0.5,
          cursor: product.inStock ? 'pointer' : 'not-allowed'
        }}
      >
        {product.inStock ? '🛒 Adicionar ao Carrinho' : '❌ Esgotado'}
      </button>
    </div>
  );
};

// Exporta o componente para uso na loja
export default ProductCard;
