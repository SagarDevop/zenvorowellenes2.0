import React from 'react';
import { Sun, Sparkles, Moon, Clock, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const LifestyleSection = () => {
  const navigate = useNavigate();

  const steps = [
    {
      time: '08:00 AM',
      icon: Sun,
      title: 'Morning Awakening',
      subtitle: 'ZENVORO Shilajit Gummy',
      description: 'Chew one Tamarind Shilajit gummy with your morning routine. Ignite physical stamina, boost metabolic energy, and oxygenate muscle tissues for peak performance throughout your day.'
    },
    {
      time: '01:30 PM',
      icon: Sparkles,
      title: 'Midday Vitality & Defense',
      subtitle: 'ZENVORO Multivitamin Gummy',
      description: 'Consume with your afternoon meal to replenish essential Vitamins A, B-complex, C, D2, and Zinc. Counter afternoon fatigue, support immune shield, and sustain crisp mental focus.'
    },
    {
      time: '09:30 PM',
      icon: Moon,
      title: 'Evening Unwind & Recovery',
      subtitle: 'ZENVORO Ashwagandha Gummy',
      description: 'Take one mixed fruit Ashwagandha gummy before evening rest. Soothes cortisol spikes, calms nervous tension, and facilitates deep, rejuvenating REM sleep so you awaken restored.'
    }
  ];

  return (
    <section
      className="zenvoro-lifestyle-section"
      style={{
        backgroundColor: '#38251E',
        color: '#FAF7F0',
        padding: '96px 20px',
        borderBottom: '1px solid rgba(167, 123, 91, 0.25)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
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
            The Circadian Wellness Ritual
          </span>

          <h2
            style={{
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 800,
              fontFamily: 'Playfair Display, Georgia, serif',
              color: '#FAF7F0',
              margin: '0 0 16px 0',
              lineHeight: 1.2
            }}
          >
            Synchronized With Your Natural Rhythm
          </h2>

          <p
            style={{
              fontSize: '16px',
              color: '#D4C3B3',
              maxWidth: '680px',
              margin: '0 auto',
              lineHeight: 1.6
            }}
          >
            Ayurveda teaches that vitality is a continuous cycle of ignition, sustained nourishment, and restorative rest. Discover the effortless 3-step daily protocol.
          </p>
        </div>

        {/* 3 Step Timeline Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px'
          }}
        >
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <div
                key={idx}
                style={{
                  backgroundColor: 'rgba(250, 247, 240, 0.04)',
                  border: '1px solid rgba(167, 123, 91, 0.28)',
                  borderRadius: '20px',
                  padding: '36px 28px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '18px',
                  position: 'relative'
                }}
              >
                {/* Time Tag */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: '#A77B5B',
                      fontSize: '12px',
                      fontWeight: 700,
                      backgroundColor: 'rgba(167, 123, 91, 0.15)',
                      padding: '4px 10px',
                      borderRadius: '12px'
                    }}
                  >
                    <Clock size={13} />
                    <span>{step.time}</span>
                  </div>

                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(167, 123, 91, 0.18)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FAF7F0'
                    }}
                  >
                    <IconComponent size={19} color="#A77B5B" />
                  </div>
                </div>

                <div>
                  <h3
                    style={{
                      fontSize: '20px',
                      fontWeight: 700,
                      fontFamily: 'Playfair Display, Georgia, serif',
                      color: '#FAF7F0',
                      margin: '0 0 6px 0'
                    }}
                  >
                    {step.title}
                  </h3>
                  <span style={{ fontSize: '13px', color: '#A77B5B', fontWeight: 600 }}>
                    {step.subtitle}
                  </span>
                </div>

                <p
                  style={{
                    fontSize: '14px',
                    color: '#D4C3B3',
                    lineHeight: 1.7,
                    margin: 0
                  }}
                >
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Editorial Callout */}
        <div
          style={{
            marginTop: '56px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px'
          }}
        >
          <button
            onClick={() => navigate('/products')}
            style={{
              backgroundColor: '#A77B5B',
              color: '#FAF7F0',
              border: 'none',
              padding: '14px 32px',
              borderRadius: '30px',
              fontSize: '15px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 8px 24px rgba(167, 123, 91, 0.35)'
            }}
          >
            <span>Begin Your ZENVORO Ritual</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
