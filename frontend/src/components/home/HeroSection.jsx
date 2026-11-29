import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Leaf, Flame } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const HeroSection = ({ onShopNow }) => {
  const navigate = useNavigate();

  const handleShopClick = () => {
    if (onShopNow) {
      onShopNow();
    } else {
      const el = document.getElementById('featured-products');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else navigate('/products');
    }
  };

  return (
    <section
      className="zenvoro-hero-section"
      style={{
        backgroundColor: '#38251E',
        color: '#FAF7F0',
        padding: '64px 20px 80px 20px',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(167, 123, 91, 0.25)'
      }}
    >
      {/* Background Decorative Glow */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(167, 123, 91, 0.15) 0%, rgba(56, 37, 30, 0) 70%)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }}
      />

      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '48px',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2
        }}
      >
        {/* Left Column: Editorial Headline & Copy */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          {/* Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'rgba(167, 123, 91, 0.18)',
              border: '1px solid rgba(167, 123, 91, 0.4)',
              padding: '6px 14px',
              borderRadius: '24px',
              fontSize: '11.5px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#FAF7F0',
              width: 'fit-content'
            }}
          >
            <Sparkles size={13} color="#A77B5B" />
            <span>100% Vegetarian Ayurvedic Functional Gummies</span>
          </div>

          {/* Headline */}
          <h1
            style={{
              fontSize: 'clamp(32px, 4.5vw, 54px)',
              fontWeight: 800,
              fontFamily: 'Playfair Display, Georgia, serif',
              lineHeight: 1.15,
              color: '#FAF7F0',
              letterSpacing: '-0.02em',
              margin: 0
            }}
          >
            Ancient Himalayan Wisdom.
            <br />
            <span style={{ color: '#A77B5B', fontStyle: 'italic' }}>Modern Daily Vitality.</span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: '16px',
              color: '#D4C3B3',
              lineHeight: 1.7,
              margin: 0,
              maxWidth: '560px'
            }}
          >
            Pure 16,000+ ft Himalayan Shilajit, BioPerine®-accelerated Ashwagandha, and essential daily multivitamins. Formulated in delicious, gelatin-free chewable gummies for peak energy, stress resilience, and deep balance.
          </p>

          {/* Action CTAs */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              flexWrap: 'wrap',
              marginTop: '8px'
            }}
          >
            <button
              onClick={handleShopClick}
              style={{
                backgroundColor: '#A77B5B',
                color: '#FAF7F0',
                border: 'none',
                padding: '14px 32px',
                borderRadius: '30px',
                fontSize: '15px',
                fontWeight: 700,
                letterSpacing: '0.04em',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 8px 24px rgba(167, 123, 91, 0.35)',
                transition: 'all 0.2s ease'
              }}
            >
              <span>Shop The Gummy Trio</span>
              <ArrowRight size={17} />
            </button>

            <button
              onClick={() => navigate('/about-us')}
              style={{
                backgroundColor: 'transparent',
                color: '#FAF7F0',
                border: '1.5px solid rgba(167, 123, 91, 0.45)',
                padding: '13px 26px',
                borderRadius: '30px',
                fontSize: '14.5px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Our Philosophy
            </button>
          </div>

          {/* Trust Highlights */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
              gap: '16px',
              marginTop: '16px',
              paddingTop: '20px',
              borderTop: '1px solid rgba(167, 123, 91, 0.2)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Leaf size={16} color="#A77B5B" />
              <span style={{ fontSize: '12.5px', color: '#D4C3B3', fontWeight: 600 }}>Zero Gelatin</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Flame size={16} color="#A77B5B" />
              <span style={{ fontSize: '12.5px', color: '#D4C3B3', fontWeight: 600 }}>250mg Shilajit Resin</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={16} color="#A77B5B" />
              <span style={{ fontSize: '12.5px', color: '#D4C3B3', fontWeight: 600 }}>Lab Certified Purity</span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Visual Product Photography */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '520px',
              borderRadius: '20px',
              overflow: 'hidden',
              backgroundColor: '#2A1A14',
              border: '1.5px solid rgba(167, 123, 91, 0.3)',
              boxShadow: '0 20px 48px -8px rgba(0, 0, 0, 0.4)'
            }}
          >
            <img
              src="/images/banners/zenvoro_banner_shilajit.jpg"
              alt="ZENVORO Functional Gummies Collection"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                objectFit: 'cover'
              }}
              onError={(e) => {
                e.target.src = '/images/products/shilazeetgummy.jpeg';
              }}
            />

            {/* Floating Brand Stamp */}
            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                right: '16px',
                background: 'rgba(56, 37, 30, 0.85)',
                backdropFilter: 'blur(8px)',
                padding: '12px 18px',
                borderRadius: '12px',
                border: '1px solid rgba(167, 123, 91, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <span style={{ fontSize: '11px', color: '#A77B5B', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  The Trio Ritual
                </span>
                <p style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#FAF7F0' }}>
                  Shilajit • Ashwagandha • Multivitamins
                </p>
              </div>
              <span
                style={{
                  fontSize: '12px',
                  backgroundColor: '#A77B5B',
                  color: '#FAF7F0',
                  padding: '4px 10px',
                  borderRadius: '20px',
                  fontWeight: 700
                }}
              >
                Up to 20% OFF
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
