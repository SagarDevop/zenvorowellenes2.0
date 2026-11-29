import React from 'react';
import { ArrowRight, ShoppingBag, Check, Sparkles, Flame, Brain, Moon, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCartWishlist } from '../../context/CartWishlistContext';

export const ProductShowcase = () => {
  const navigate = useNavigate();
  const { addToCart, showToast } = useCartWishlist();

  const handleQuickAdd = async (productData) => {
    try {
      await addToCart(productData, 1);
      showToast(`Added ${productData.name} to cart!`);
    } catch {
      showToast('Could not add to cart');
    }
  };

  return (
    <section
      className="zenvoro-product-showcase"
      style={{
        backgroundColor: '#E9DDCC',
        color: '#30221C',
        padding: '96px 20px',
        borderBottom: '1px solid rgba(101, 67, 50, 0.15)'
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '96px'
        }}
      >
        {/* Section Heading */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#654332',
              display: 'block',
              marginBottom: '10px'
            }}
          >
            In-Depth Formulations
          </span>
          <h2
            style={{
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 800,
              fontFamily: 'Playfair Display, Georgia, serif',
              color: '#38251E',
              margin: '0 0 16px 0',
              lineHeight: 1.2
            }}
          >
            Engineered For Pure Potency
          </h2>
          <p style={{ fontSize: '16px', color: '#654332', lineHeight: 1.6, margin: 0 }}>
            Every gummy is crafted with targeted therapeutic intention. Explore how each formulation elevates your mind, body, and vitality.
          </p>
        </div>

        {/* ========================================================
            SHOWCASE 1: ZENVORO Shilajit Gummies (Visual Left, Content Right)
            ======================================================== */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '56px',
            alignItems: 'center',
            backgroundColor: '#FAF7F0',
            borderRadius: '24px',
            padding: '48px 36px',
            border: '1px solid rgba(101, 67, 50, 0.16)',
            boxShadow: '0 8px 32px rgba(56, 37, 30, 0.05)'
          }}
        >
          {/* Visual Column */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '440px',
                aspectRatio: '1',
                borderRadius: '20px',
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(101, 67, 50, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px',
                overflow: 'hidden'
              }}
            >
              <img
                src="/images/products/shilazeetgummy.jpeg"
                alt="ZENVORO Shilajit Gummies"
                style={{
                  maxWidth: '90%',
                  maxHeight: '90%',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 12px 24px rgba(56, 37, 30, 0.15))'
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  backgroundColor: '#38251E',
                  color: '#FAF7F0',
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '4px 10px',
                  borderRadius: '20px'
                }}
              >
                HIMALAYAN STAMINA
              </span>
            </div>
          </div>

          {/* Editorial Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#A77B5B' }}>
              <Flame size={18} />
              <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Inner Power &amp; Male Vitality
              </span>
            </div>

            <h3
              style={{
                fontSize: 'clamp(24px, 3vw, 36px)',
                fontWeight: 800,
                fontFamily: 'Playfair Display, Georgia, serif',
                color: '#38251E',
                margin: 0,
                lineHeight: 1.2
              }}
            >
              ZENVORO Shilajit Gummies
            </h3>

            <p style={{ fontSize: '15px', color: '#654332', lineHeight: 1.7, margin: 0 }}>
              Formulated with <strong>250mg Purified Himalayan Shilajit Resin</strong> per chewable gummy. Naturally rich in Fulvic Acid and over 84+ essential trace minerals, it revitalizes physical endurance, supports testosterone balance, and accelerates muscle recovery without the bitter resin taste.
            </p>

            {/* Bullet Points */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                '250mg Purified Himalayan Shilajit Resin per gummy',
                'Rich in natural Fulvic Acid & 84+ ionic trace minerals',
                'Natural tangy Tamarind flavour with zero bitter resin taste',
                'Supports physical endurance, energy synthesis & male health'
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      backgroundColor: '#38251E',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: '2px',
                      flexShrink: 0
                    }}
                  >
                    <Check size={11} color="#FAF7F0" />
                  </div>
                  <span style={{ fontSize: '14px', color: '#38251E', fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>

            {/* Price & Action */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '12px', flexWrap: 'wrap' }}>
              <div>
                <span style={{ fontSize: '26px', fontWeight: 800, color: '#38251E' }}>₹480</span>
                <span style={{ fontSize: '15px', color: '#8A6E5E', textDecoration: 'line-through', marginLeft: '8px' }}>
                  ₹599
                </span>
                <span style={{ fontSize: '12.5px', color: '#A77B5B', fontWeight: 700, marginLeft: '8px' }}>
                  (20% OFF)
                </span>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={() =>
                    handleQuickAdd({
                      id: 'prod_1',
                      name: 'ZENVORO Shilajit Gummies (Strength, Stamina & Vitality)',
                      price: 480,
                      image: '/images/products/shilazeetgummy.jpeg'
                    })
                  }
                  style={{
                    backgroundColor: '#38251E',
                    color: '#FAF7F0',
                    border: 'none',
                    padding: '12px 22px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <ShoppingBag size={16} />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={() => navigate('/product/prod_1')}
                  style={{
                    backgroundColor: 'transparent',
                    color: '#38251E',
                    border: '1.5px solid rgba(101, 67, 50, 0.35)',
                    padding: '12px 20px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <span>Explore</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            SHOWCASE 2: ZENVORO Ashwagandha Gummies (Content Left, Visual Right)
            ======================================================== */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '56px',
            alignItems: 'center',
            backgroundColor: '#FAF7F0',
            borderRadius: '24px',
            padding: '48px 36px',
            border: '1px solid rgba(101, 67, 50, 0.16)',
            boxShadow: '0 8px 32px rgba(56, 37, 30, 0.05)'
          }}
        >
          {/* Editorial Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#654332' }}>
              <Brain size={18} />
              <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Stress Relief &amp; Deep Rest
              </span>
            </div>

            <h3
              style={{
                fontSize: 'clamp(24px, 3vw, 36px)',
                fontWeight: 800,
                fontFamily: 'Playfair Display, Georgia, serif',
                color: '#38251E',
                margin: 0,
                lineHeight: 1.2
              }}
            >
              ZENVORO Ashwagandha Gummies
            </h3>

            <p style={{ fontSize: '15px', color: '#654332', lineHeight: 1.7, margin: 0 }}>
              Engineered with <strong>150mg Standardized Ashwagandha Extract</strong> paired with <strong>5mg BioPerine®</strong> and Vitamin B6. Clinically regarded for lowering elevated cortisol levels, soothing nervous exhaustion, and promoting tranquil, restorative sleep.
            </p>

            {/* Bullet Points */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                '150mg Premium Ashwagandha Root Extract per chewable gummy',
                'Enhanced with 5mg BioPerine® for maximum adaptogenic absorption',
                'Fortified with Vitamin B6 to support neurotransmitter health',
                'Delicious mixed fruit flavour with zero gelatin and zero bitterness'
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      backgroundColor: '#38251E',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: '2px',
                      flexShrink: 0
                    }}
                  >
                    <Check size={11} color="#FAF7F0" />
                  </div>
                  <span style={{ fontSize: '14px', color: '#38251E', fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>

            {/* Price & Action */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '12px', flexWrap: 'wrap' }}>
              <div>
                <span style={{ fontSize: '26px', fontWeight: 800, color: '#38251E' }}>₹424</span>
                <span style={{ fontSize: '15px', color: '#8A6E5E', textDecoration: 'line-through', marginLeft: '8px' }}>
                  ₹499
                </span>
                <span style={{ fontSize: '12.5px', color: '#A77B5B', fontWeight: 700, marginLeft: '8px' }}>
                  (15% OFF)
                </span>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={() =>
                    handleQuickAdd({
                      id: 'prod_2',
                      name: 'ZENVORO Ashwagandha Gummies (Stress Relief & Vitality)',
                      price: 424,
                      image: '/images/products/Aswgantha gummy.jpeg'
                    })
                  }
                  style={{
                    backgroundColor: '#38251E',
                    color: '#FAF7F0',
                    border: 'none',
                    padding: '12px 22px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <ShoppingBag size={16} />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={() => navigate('/product/prod_2')}
                  style={{
                    backgroundColor: 'transparent',
                    color: '#38251E',
                    border: '1.5px solid rgba(101, 67, 50, 0.35)',
                    padding: '12px 20px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <span>Explore</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* Visual Column */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '440px',
                aspectRatio: '1',
                borderRadius: '20px',
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(101, 67, 50, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px',
                overflow: 'hidden'
              }}
            >
              <img
                src="/images/products/Aswgantha gummy.jpeg"
                alt="ZENVORO Ashwagandha Gummies"
                style={{
                  maxWidth: '90%',
                  maxHeight: '90%',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 12px 24px rgba(56, 37, 30, 0.15))'
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  backgroundColor: '#654332',
                  color: '#FAF7F0',
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '4px 10px',
                  borderRadius: '20px'
                }}
              >
                STRESS RELIEF
              </span>
            </div>
          </div>
        </div>

        {/* ========================================================
            SHOWCASE 3: ZENVORO Multivitamin Gummies (Visual Left, Content Right)
            ======================================================== */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '56px',
            alignItems: 'center',
            backgroundColor: '#FAF7F0',
            borderRadius: '24px',
            padding: '48px 36px',
            border: '1px solid rgba(101, 67, 50, 0.16)',
            boxShadow: '0 8px 32px rgba(56, 37, 30, 0.05)'
          }}
        >
          {/* Visual Column */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '440px',
                aspectRatio: '1',
                borderRadius: '20px',
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(101, 67, 50, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px',
                overflow: 'hidden'
              }}
            >
              <img
                src="/images/products/Multivitamin gummy.jpeg"
                alt="ZENVORO Multivitamin Gummies"
                style={{
                  maxWidth: '90%',
                  maxHeight: '90%',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 12px 24px rgba(56, 37, 30, 0.15))'
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  backgroundColor: '#A77B5B',
                  color: '#FAF7F0',
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '4px 10px',
                  borderRadius: '20px'
                }}
              >
                DAILY IMMUNITY
              </span>
            </div>
          </div>

          {/* Editorial Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#A77B5B' }}>
              <Moon size={18} />
              <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Complete Daily Nutrition
              </span>
            </div>

            <h3
              style={{
                fontSize: 'clamp(24px, 3vw, 36px)',
                fontWeight: 800,
                fontFamily: 'Playfair Display, Georgia, serif',
                color: '#38251E',
                margin: 0,
                lineHeight: 1.2
              }}
            >
              ZENVORO Multivitamin Gummies
            </h3>

            <p style={{ fontSize: '15px', color: '#654332', lineHeight: 1.7, margin: 0 }}>
              A delicious daily health supplement packed with essential <strong>Vitamins A, B-Complex (B1, B2, B3, B6, Biotin), C &amp; D2</strong>, plus vital trace minerals including <strong>Zinc, Iron, Magnesium and Selenium</strong>. Ensures zero nutritional gaps for radiant skin, clear vision, and strong immune defense.
            </p>

            {/* Bullet Points */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                'Full spectrum of essential vitamins & bio-available minerals',
                'Fortified with Zinc & Selenium for immune barrier integrity',
                'Promotes cellular energy metabolism, hair strength & eye health',
                'Juicy mix fruit chewable, loved by both adults and children'
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      backgroundColor: '#38251E',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: '2px',
                      flexShrink: 0
                    }}
                  >
                    <Check size={11} color="#FAF7F0" />
                  </div>
                  <span style={{ fontSize: '14px', color: '#38251E', fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>

            {/* Price & Action */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '12px', flexWrap: 'wrap' }}>
              <div>
                <span style={{ fontSize: '26px', fontWeight: 800, color: '#38251E' }}>₹424</span>
                <span style={{ fontSize: '15px', color: '#8A6E5E', textDecoration: 'line-through', marginLeft: '8px' }}>
                  ₹499
                </span>
                <span style={{ fontSize: '12.5px', color: '#A77B5B', fontWeight: 700, marginLeft: '8px' }}>
                  (15% OFF)
                </span>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={() =>
                    handleQuickAdd({
                      id: 'prod_3',
                      name: 'ZENVORO Multivitamin Gummies (Complete Daily Nutrition)',
                      price: 424,
                      image: '/images/products/Multivitamin gummy.jpeg'
                    })
                  }
                  style={{
                    backgroundColor: '#38251E',
                    color: '#FAF7F0',
                    border: 'none',
                    padding: '12px 22px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <ShoppingBag size={16} />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={() => navigate('/product/prod_3')}
                  style={{
                    backgroundColor: 'transparent',
                    color: '#38251E',
                    border: '1.5px solid rgba(101, 67, 50, 0.35)',
                    padding: '12px 20px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <span>Explore</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
