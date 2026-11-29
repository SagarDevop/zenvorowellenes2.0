import React, { memo } from 'react';
import { Star, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCartWishlist } from '../../context/CartWishlistContext';

export const ProductCard = memo(({ product, onSelectProduct }) => {
  const navigate = useNavigate();
  const { wishlist, toggleWishlist, showToast } = useCartWishlist();
  const isWishlisted = wishlist && wishlist.has ? wishlist.has(product.id || product._id) : false;

  const handleCardClick = () => {
    if (onSelectProduct) {
      onSelectProduct(product);
    } else {
      navigate(`/product/${product.id || product._id}`);
    }
  };

  const handleHeartClick = (e) => {
    e.stopPropagation();
    if (toggleWishlist) {
      toggleWishlist(product.id || product._id);
    } else {
      showToast(`Added ${product.name} to wishlist`);
    }
  };

  // Select matching high-fidelity illustration based on product name/slug
  const getImage = () => {
    const nameLower = (product.name || '').toLowerCase();
    if (nameLower.includes('multi')) {
      return '/images/products/multivitamin_mockup.png';
    }
    if (nameLower.includes('ashwa')) {
      return '/images/products/ashwagandha_mockup.png';
    }
    if (nameLower.includes('shilajit')) {
      return '/images/products/shilajit_transparent.png';
    }
    return product.image || '/images/products/shilajit_transparent.png';
  };

  const cleanTitle = (product.name || '')
    .replace(/^zenvoro\s+/i, '')
    .replace(/\s*\([^)]*\)/g, '')
    .trim();

  const displayRating = product.rating || (product.name?.toLowerCase().includes('ashwa') ? '4.7 | 1.9K' : '4.8 | 2.3K');
  const displayPrice = product.price || (product.name?.toLowerCase().includes('ashwa') ? 399 : 424);

  return (
    <article
      className="zenvoro-product-card"
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
    >
      {/* Top Wishlist Heart Button */}
      <button
        type="button"
        className="zenvoro-card-heart-btn"
        onClick={handleHeartClick}
        aria-label="Add to wishlist"
      >
        <Heart
          size={16}
          color="#2C1E18"
          strokeWidth={1.8}
          fill={isWishlisted ? '#2C1E18' : 'none'}
        />
      </button>

      {/* Product Image Area */}
      <div className="zenvoro-card-img-wrap">
        <img
          src={getImage()}
          alt={product.name}
          className="zenvoro-card-img"
          loading="lazy"
        />
      </div>

      {/* Product Information */}
      <div className="zenvoro-card-info">
        <span className="zenvoro-card-brand">ZENVORO</span>
        <h4 className="zenvoro-card-title">{cleanTitle || product.name}</h4>

        {/* Rating and Price Row */}
        <div className="zenvoro-card-footer">
          <div className="zenvoro-card-rating">
            <Star size={12} fill="#F59E0B" color="#F59E0B" />
            <span>{displayRating}</span>
          </div>
          <span className="zenvoro-card-price">₹{displayPrice}</span>
        </div>
      </div>
    </article>
  );
});

export default ProductCard;
