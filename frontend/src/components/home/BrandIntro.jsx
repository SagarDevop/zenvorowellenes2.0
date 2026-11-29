import React from 'react';
import { Sparkles, Award, HeartHandshake, Compass } from 'lucide-react';

export const BrandIntro = () => {
  return (
    <section
      className="zenvoro-brand-intro"
      style={{
        backgroundColor: '#FAF7F0',
        color: '#30221C',
        padding: '80px 20px',
        borderBottom: '1px solid rgba(101, 67, 50, 0.1)'
      }}
    >
      <div
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px'
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            color: '#A77B5B',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.15em',
            textTransform: 'uppercase'
          }}
        >
          <Sparkles size={14} />
          <span>The ZENVORO Philosophy</span>
        </div>

        <h2
          style={{
            fontSize: 'clamp(26px, 3.8vw, 42px)',
            fontWeight: 800,
            fontFamily: 'Playfair Display, Georgia, serif',
            lineHeight: 1.25,
            color: '#38251E',
            margin: 0
          }}
        >
          Sacred Botanicals Crafted For
          <br />
          <span style={{ color: '#654332', fontStyle: 'italic' }}>Effortless Daily Living</span>
        </h2>

        <div
          style={{
            width: '60px',
            height: '2px',
            backgroundColor: '#A77B5B',
            borderRadius: '2px',
            margin: '4px 0'
          }}
        />

        <p
          style={{
            fontSize: '16.5px',
            color: '#654332',
            lineHeight: 1.8,
            maxWidth: '780px',
            margin: 0
          }}
        >
          For millennia, ancient Ayurvedic traditions harnessed the potent vitality of high-altitude Himalayan Shilajit and adaptogenic Ashwagandha. Yet modern lifestyles demand convenience without compromise. <strong>ZENVORO</strong> bridges this threshold: delivering laboratory-standardized adaptogens and bio-optimized vitamins in delicious, 100% vegetarian gummies that make daily nourishment a ritual of pure pleasure.
        </p>

        {/* 3 Core Philosophical Pillars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px',
            width: '100%',
            marginTop: '32px'
          }}
        >
          <div
            style={{
              padding: '28px 20px',
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              border: '1px solid rgba(101, 67, 50, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
              boxShadow: '0 4px 16px rgba(56, 37, 30, 0.04)'
            }}
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                backgroundColor: 'rgba(167, 123, 91, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#38251E'
              }}
            >
              <Compass size={22} color="#38251E" />
            </div>
            <h3 style={{ fontSize: '17px', fontWeight: 700, margin: 0, color: '#38251E', fontFamily: 'Playfair Display, Georgia, serif' }}>
              Pristine Sourcing
            </h3>
            <p style={{ fontSize: '13.5px', color: '#8A6E5E', lineHeight: 1.6, margin: 0 }}>
              Ethically harvested from 16,000+ feet Himalayan altitudes and purified using traditional Ayurvedic Shodhana protocols.
            </p>
          </div>

          <div
            style={{
              padding: '28px 20px',
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              border: '1px solid rgba(101, 67, 50, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
              boxShadow: '0 4px 16px rgba(56, 37, 30, 0.04)'
            }}
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                backgroundColor: 'rgba(167, 123, 91, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#38251E'
              }}
            >
              <Award size={22} color="#38251E" />
            </div>
            <h3 style={{ fontSize: '17px', fontWeight: 700, margin: 0, color: '#38251E', fontFamily: 'Playfair Display, Georgia, serif' }}>
              Bio-Absorption Science
            </h3>
            <p style={{ fontSize: '13.5px', color: '#8A6E5E', lineHeight: 1.6, margin: 0 }}>
              Formulated with standardized active extracts, BioPerine® piperine, and cofactor vitamins for superior bioavailability.
            </p>
          </div>

          <div
            style={{
              padding: '28px 20px',
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              border: '1px solid rgba(101, 67, 50, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
              boxShadow: '0 4px 16px rgba(56, 37, 30, 0.04)'
            }}
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                backgroundColor: 'rgba(167, 123, 91, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#38251E'
              }}
            >
              <HeartHandshake size={22} color="#38251E" />
            </div>
            <h3 style={{ fontSize: '17px', fontWeight: 700, margin: 0, color: '#38251E', fontFamily: 'Playfair Display, Georgia, serif' }}>
              Clean Formulation
            </h3>
            <p style={{ fontSize: '13.5px', color: '#8A6E5E', lineHeight: 1.6, margin: 0 }}>
              100% vegetarian citrus pectin base with zero animal gelatin, harsh artificial chemicals, or heavy metal impurities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
