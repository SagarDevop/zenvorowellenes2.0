import React from 'react';
import { Mountain, ShieldCheck, Leaf, Zap, Award, CheckCircle } from 'lucide-react';

export const WhyZenvoro = () => {
  const pillars = [
    {
      icon: Mountain,
      title: 'Pristine 16,000+ ft Altitude Shilajit',
      description: 'Harvested strictly from untouched high-altitude Himalayan ranges where extreme pressure and centuries of decomposition yield peak fulvic acid and 84+ ionic trace minerals.'
    },
    {
      icon: Zap,
      title: 'BioPerine® Accelerated Uptake',
      description: 'Formulated with clinically studied BioPerine® (standardized black pepper extract) to enhance bio-absorption of active adaptogenic compounds by up to 2000%.'
    },
    {
      icon: Leaf,
      title: '100% Vegetarian Citrus Pectin Base',
      description: 'Zero pork or beef gelatin. Our gummies use naturally set plant-based citrus pectin, making them heat-stable, easy to chew, and 100% vegetarian.'
    },
    {
      icon: ShieldCheck,
      title: 'NABL Certified Heavy Metal Testing',
      description: 'Every single batch undergoes rigorous third-party NABL laboratory testing for lead, mercury, arsenic, and microbiological purity before sealing.'
    },
    {
      icon: Award,
      title: 'Zero Bitter Aftertaste Formulations',
      description: 'Infused with authentic natural fruit juices (Tamarind for Shilajit, Mixed Berry for Ashwagandha) so you enjoy your daily Ayurvedic nourishment.'
    },
    {
      icon: CheckCircle,
      title: 'Standardized Herbal Actives',
      description: 'Precision dosed: 250mg purified Shilajit resin per gummy, 150mg Ashwagandha extract with Vitamin B6, delivering consistent therapeutic potency.'
    }
  ];

  return (
    <section
      className="zenvoro-why-section"
      style={{
        backgroundColor: '#FAF7F0',
        color: '#30221C',
        padding: '80px 20px',
        borderBottom: '1px solid rgba(101, 67, 50, 0.15)'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#A77B5B',
              display: 'block',
              marginBottom: '10px'
            }}
          >
            The ZENVORO Quality Standard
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
            Why Conscious Performers Choose ZENVORO
          </h2>

          <p
            style={{
              fontSize: '16px',
              color: '#654332',
              maxWidth: '680px',
              margin: '0 auto',
              lineHeight: 1.6
            }}
          >
            Rooted in authentic rasayana scriptures, refined through modern pharmaceutical precision. Transparency, potency, and clean nourishment are our core commitments.
          </p>
        </div>

        {/* 6 Pillars Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px'
          }}
        >
          {pillars.map((pillar, index) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={index}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  border: '1px solid rgba(101, 67, 50, 0.12)',
                  padding: '32px 26px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  boxShadow: '0 4px 16px rgba(56, 37, 30, 0.04)',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(167, 123, 91, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#38251E'
                  }}
                >
                  <IconComponent size={24} color="#38251E" />
                </div>

                <h3
                  style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: '#38251E',
                    fontFamily: 'Playfair Display, Georgia, serif',
                    margin: 0,
                    lineHeight: 1.3
                  }}
                >
                  {pillar.title}
                </h3>

                <p
                  style={{
                    fontSize: '14px',
                    color: '#654332',
                    lineHeight: 1.7,
                    margin: 0
                  }}
                >
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
