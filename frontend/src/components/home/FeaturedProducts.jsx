import React, { useState } from 'react';
import { ShoppingBag, Star, Check, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCartWishlist } from '../../context/CartWishlistContext';

export const FeaturedProducts = ({ products = [] }) => {
  const navigate = useNavigate();
  const { addToCart, showToast } = useCartWishlist();
  const [addingId, setAddingId] = useState(null);

  // If products are passed from API, sort or ensure the 3 primary gummies
  const displayProducts = products.length > 0
    ? products.slice(0, 3)
    : [
        {
          id: 'prod_1',
          name: 'ZENVORO Shilajit Gummies (Strength, Stamina & Vitality)',
          shortName: 'ZENVORO Shilajit Gummies',
          price: 480,
          originalPrice: 599,
          discountPercent: 20,
          rating: 4.9,
          reviewCount: '1,840',
          image: '/images/products/shilazeetgummy.jpeg',
          badge: '20% OFF',
          size: '30 Gummies (Bottle)',
          description: 'Pure Himalayan Shilajit with 250mg resin per gummy in delicious tamarind flavour. Boosts stamina and vitality.'
        },
        {
          id: 'prod_2',
          name: 'ZENVORO Ashwagandha Gummies (Stress Relief & Vitality)',
          shortName: 'ZENVORO Ashwagandha Gummies',
          price: 424,
          originalPrice: 499,
          discountPercent: 15,
          rating: 4.8,
          reviewCount: '1,210',
          image: '/images/products/Aswgantha gummy.jpeg',
          badge: '15% OFF',
          size: '30 Gummies (Bottle)',
          description: '150mg Ashwagandha extract with BioPerine® and Vitamin B6. Relieves stress, calms mind and supports restorative rest.'
        },
        {
          id: 'prod_3',
          name: 'ZENVORO Multivitamin Gummies (Complete Daily Nutrition)',
          shortName: 'ZENVORO Multivitamin Gummies',
          price: 424,
          originalPrice: 499,
          discountPercent: 15,
          rating: 4.9,
          reviewCount: '980',
          image: '/images/products/Multivitamin gummy.jpeg',
          badge: '15% OFF',
          size: '30 Gummies (Bottle)',
          description: 'Daily spectrum of Vitamins A, B-Complex, C, D2 & Zinc. Fortifies immune shield and fuels sustained energy.'
        }
      ];

  const handleAddToCart = async (e, product) => {
    e.stopPropagation();
    try {
      setAddingId(product.id);
      await addToCart(product, 1);
      showToast(`Added ${product.shortName || product.name} to cart`);
    } catch (err) {
      showToast('Could not add to cart. Please try again.');
    } finally {
      setTimeout(() => setAddingId(null), 600);
    }
  };

  return (
    <section
      id="featured-products"
      className="zenvoro-featured-products"
      style={{
        backgroundColor: '#E9DDCC',
        color: '#30221C',
        padding: '80px 20px',
        borderBottom: '1px solid rgba(101, 67, 50, 0.15)'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: '#654332',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '10px'
            }}
          >
            <Sparkles size={14} color="#A77B5B" />
            <span>The Core Functional Collection</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 800,
              fontFamily: 'Playfair Display, Georgia, serif',
              color: '#38251E',
              margin: '0 0 14px 0',
              lineHeight: 1.2
            }}
          >
            Three Formulations. Pure Elevation.
          </h2>

          <p
            style={{
              fontSize: '16px',
              color: '#654332',
              maxWidth: '640px',
              margin: '0 auto',
              lineHeight: 1.6
            }}
          >
            Formulated without fillers or artificial shortcuts. Choose your ritual or experience the synergy of the complete Ayurvedic trio.
          </p>
        </div>

        {/* 3 Product Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px'
          }}
        >
          {displayProducts.map((prod) => {
            const isAdding = addingId === prod.id;
            return (
              <div
                key={prod.id}
                onClick={() => navigate(`/product/${prod.id}`)}
                style={{
                  backgroundColor: '#FAF7F0',
                  borderRadius: '20px',
                  border: '1px solid rgba(101, 67, 50, 0.16)',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: '0 4px 20px rgba(56, 37, 30, 0.06)'
                }}
                className="zenvoro-product-card"
              >
                {/* Product Image Stage */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    paddingTop: '80%',
                    backgroundColor: '#FFFFFF',
                    borderBottom: '1px solid rgba(101, 67, 50, 0.08)',
                    overflow: 'hidden'
                  }}
                >
                  <img
                    src={prod.image}
                    alt={prod.name}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      padding: '24px',
                      transition: 'transform 0.4s ease'
                    }}
                    className="zenvoro-product-image"
                  />

                  {/* Discount Badge */}
                  {prod.badge && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '16px',
                        left: '16px',
                        backgroundColor: '#38251E',
                        color: '#FAF7F0',
                        fontSize: '11px',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        padding: '4px 10px',
                        borderRadius: '20px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                      }}
                    >
                      {prod.badge}
                    </span>
                  )}

                  {/* Size Indicator */}
                  <span
                    style={{
                      position: 'absolute',
                      top: '16px',
                      right: '16px',
                      backgroundColor: 'rgba(250, 247, 240, 0.9)',
                      border: '1px solid rgba(101, 67, 50, 0.18)',
                      color: '#654332',
                      fontSize: '11px',
                      fontWeight: 600,
                      padding: '3px 8px',
                      borderRadius: '12px'
                    }}
                  >
                    {prod.size || '30 Gummies'}
                  </span>
                </div>

                {/* Product Meta Body */}
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, gap: '14px' }}>
                  {/* Rating if present */}
                  {prod.rating && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          backgroundColor: '#38251E',
                          color: '#FAF7F0',
                          padding: '2px 8px',
                          borderRadius: '6px',
                          fontSize: '12px',
                          fontWeight: 700
                        }}
                      >
                        <span>{prod.rating}</span>
                        <Star size={11} fill="#A77B5B" stroke="#A77B5B" />
                      </div>
                      <span style={{ fontSize: '12.5px', color: '#8A6E5E' }}>
                        ({prod.reviewCount || '1,000+'} verified reviews)
                      </span>
                    </div>
                  )}

                  {/* Product Title */}
                  <h3
                    style={{
                      fontSize: '18px',
                      fontWeight: 700,
                      color: '#30221C',
                      fontFamily: 'Playfair Display, Georgia, serif',
                      lineHeight: 1.35,
                      margin: 0
                    }}
                  >
                    {prod.name}
                  </h3>

                  {/* Brief Description */}
                  <p
                    style={{
                      fontSize: '13.5px',
                      color: '#654332',
                      lineHeight: 1.6,
                      margin: 0,
                      flex: 1
                    }}
                  >
                    {prod.description}
                  </p>

                  {/* Price Row */}
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginTop: '6px' }}>
                    <span style={{ fontSize: '24px', fontWeight: 800, color: '#38251E' }}>
                      ₹{prod.price}
                    </span>
                    {prod.originalPrice && (
                      <span style={{ fontSize: '15px', color: '#8A6E5E', textDecoration: 'line-through' }}>
                        ₹{prod.originalPrice}
                      </span>
                    )}
                    {prod.discountPercent && (
                      <span style={{ fontSize: '13px', fontWeight: 700, color: '#A77B5B' }}>
                        Save {prod.discountPercent}%
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '10px', marginTop: '8px' }}>
                    <button
                      onClick={(e) => handleAddToCart(e, prod)}
                      disabled={isAdding}
                      style={{
                        backgroundColor: '#38251E',
                        color: '#FAF7F0',
                        border: 'none',
                        padding: '12px 18px',
                        borderRadius: '12px',
                        fontSize: '13.5px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        transition: 'background-color 0.2s ease'
                      }}
                    >
                      <ShoppingBag size={16} color="#FAF7F0" />
                      <span>{isAdding ? 'Adding...' : 'Add to Cart'}</span>
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/product/${prod.id}`);
                      }}
                      style={{
                        backgroundColor: 'transparent',
                        color: '#38251E',
                        border: '1.5px solid rgba(101, 67, 50, 0.3)',
                        padding: '12px 16px',
                        borderRadius: '12px',
                        fontSize: '13.5px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '4px'
                      }}
                    >
                      <span>View</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
