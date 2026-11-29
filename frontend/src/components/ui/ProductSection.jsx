import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductCard } from './ProductCard';

export const ProductSection = ({
  title = 'Best Sale Product',
  actionText = 'See more →',
  products = [],
  loading = false,
  onActionClick,
  onSelectProduct
}) => {
  const navigate = useNavigate();

  const handleSeeMore = () => {
    if (onActionClick) {
      onActionClick();
    } else {
      navigate('/categories');
    }
  };

  if (!loading && (!products || products.length === 0)) return null;

  return (
    <section className="zenvoro-product-section" id="best-sale-products" aria-label={title}>
      {/* Section Header: Best Sale Product + See more */}
      <div className="zenvoro-section-header">
        <h3 className="zenvoro-section-title">{title}</h3>
        {actionText && (
          <button
            type="button"
            className="zenvoro-see-more-btn"
            onClick={handleSeeMore}
            aria-label={`${actionText} ${title}`}
          >
            <span>{actionText}</span>
          </button>
        )}
      </div>

      {/* 2-Column Grid */}
      <div className="zenvoro-product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id || product._id}
            product={product}
            onSelectProduct={onSelectProduct}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
