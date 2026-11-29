import React, { useState, useEffect } from 'react';
import {
  Mountain,
  ShieldCheck,
  Leaf,
  Zap,
  Award,
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { SEOHead } from '../components/seo/SEOHead';

export const AboutPage = () => {
  const navigate = useNavigate();

  const pillars = [
    {
      icon: Mountain,
      title: 'Pristine Himalayan Harvest',
      description: 'Our Shilajit resin is strictly sourced from altitudes above 16,000 feet in the pristine Himalayas, where geological pressure produces the richest concentration of fulvic acid and 84+ ionic trace minerals.'
    },
    {
      icon: Zap,
      title: 'Bio-Enhanced Bioavailability',
      description: 'Active herbal botanicals can be wasted if the body cannot absorb them. We infuse clinically validated BioPerine® (standardized piperine) and Vitamin B6 to enhance adaptogenic cellular uptake by up to 2000%.'
    },
    {
      icon: Leaf,
      title: '100% Plant-Based Pectin Base',
      description: 'We believe wellness should harm no living being. Our gummies are 100% vegetarian, formulated with citrus peel pectin instead of animal gelatin, making them clean, gelatin-free, and heat stable.'
    },
    {
      icon: ShieldCheck,
      title: 'Rigorous NABL Lab Certification',
      description: 'Every formulation batch is subjected to comprehensive third-party NABL laboratory assays for heavy metals (lead, arsenic, mercury), microbial safety, and active compound potency before dispatch.'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#E9DDCC' }}>
      <SEOHead
        title="About ZENVORO — The Luxury Ayurvedic Wellness Maison"
        description="Discover the story and philosophy of ZENVORO Wellness. Where ancient Himalayan Ayurvedic wisdom meets modern bioavailability science in 100% vegetarian functional gummies."
        canonical="/about-us"
      />

      <Header />

      <main style={{ flex: 1, padding: '48px 20px 80px 20px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '64px' }}>
          {/* Hero Header */}
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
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
              <span>The ZENVORO Story</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(32px, 4.5vw, 50px)',
                fontWeight: 800,
                fontFamily: 'Playfair Display, Georgia, serif',
                color: '#38251E',
                margin: '0 0 16px 0',
                lineHeight: 1.2
              }}
            >
              Sacred Botanical Wisdom.
              <br />
              <span style={{ color: '#654332', fontStyle: 'italic' }}>Effortless Modern Rituals.</span>
            </h1>

            <p style={{ fontSize: '16.5px', color: '#654332', lineHeight: 1.7, margin: 0 }}>
              ZENVORO was founded with a singular conviction: the profound restorative powers of traditional Ayurvedic adaptogens like Himalayan Shilajit and Ashwagandha should not be held back by unpleasant taste, messy resins, or compromised absorption.
            </p>
          </div>

          {/* Philosophy Narrative Card */}
          <div
            style={{
              backgroundColor: '#FAF7F0',
              borderRadius: '24px',
              padding: '48px 40px',
              border: '1px solid rgba(101, 67, 50, 0.16)',
              boxShadow: '0 8px 30px rgba(56, 37, 30, 0.05)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '40px',
              alignItems: 'center'
            }}
          >
            <div>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#A77B5B', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Our Genesis
              </span>
              <h2
                style={{
                  fontSize: '26px',
                  fontWeight: 800,
                  fontFamily: 'Playfair Display, Georgia, serif',
                  color: '#38251E',
                  margin: '8px 0 16px 0'
                }}
              >
                Why We Crafted The Gummy Form
              </h2>
              <p style={{ fontSize: '14.5px', color: '#654332', lineHeight: 1.8, marginBottom: '14px' }}>
                For centuries, traditional Shilajit users endured tar-like bitter pastes, while pill supplements frequently pass through digestive systems with less than 20% bioavailability.
              </p>
              <p style={{ fontSize: '14.5px', color: '#654332', lineHeight: 1.8, margin: 0 }}>
                By formulating standardized herbal extracts within a chewable citrus pectin matrix, absorption begins immediately via sublingual micro-capillaries. Combined with natural fruit concentrates like tangy Tamarind, daily wellness transforms from a chore into a luxurious ritual.
              </p>
            </div>

            <div
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                backgroundColor: '#38251E',
                position: 'relative'
              }}
            >
              <img
                src="/images/banners/zenvoro_himalayan_philosophy.jpg"
                alt="Himalayan Mountain Peaks"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  objectFit: 'cover'
                }}
                onError={(e) => {
                  e.target.src = '/images/banners/zenvoro_banner_shilajit.jpg';
                }}
              />
            </div>
          </div>

          {/* Core Pillars */}
          <div>
            <div style={{ textAlign: 'center', marginBottom: '36px' }}>
              <h2
                style={{
                  fontSize: '28px',
                  fontWeight: 800,
                  fontFamily: 'Playfair Display, Georgia, serif',
                  color: '#38251E',
                  margin: '0 0 10px 0'
                }}
              >
                The Four Pillars of ZENVORO Integrity
              </h2>
              <p style={{ fontSize: '15px', color: '#654332', margin: 0 }}>
                Uncompromising scientific standards behind every gummy in our trio.
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '24px'
              }}
            >
              {pillars.map((pillar, idx) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: '#FAF7F0',
                      borderRadius: '16px',
                      border: '1px solid rgba(101, 67, 50, 0.14)',
                      padding: '28px 22px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px'
                    }}
                  >
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(167, 123, 91, 0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#38251E'
                      }}
                    >
                      <IconComponent size={22} color="#38251E" />
                    </div>
                    <h3 style={{ fontSize: '16.5px', fontWeight: 700, color: '#38251E', margin: 0, fontFamily: 'Playfair Display, Georgia, serif' }}>
                      {pillar.title}
                    </h3>
                    <p style={{ fontSize: '13.5px', color: '#654332', lineHeight: 1.65, margin: 0 }}>
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact & Support Section */}
          <div
            id="contact"
            style={{
              backgroundColor: '#38251E',
              color: '#FAF7F0',
              borderRadius: '24px',
              padding: '48px 40px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '36px',
              alignItems: 'center'
            }}
          >
            <div>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#A77B5B', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                Customer Concierge
              </span>
              <h2
                style={{
                  fontSize: '26px',
                  fontWeight: 800,
                  fontFamily: 'Playfair Display, Georgia, serif',
                  color: '#FAF7F0',
                  margin: '8px 0 14px 0'
                }}
              >
                We Are Here For Your Journey
              </h2>
              <p style={{ fontSize: '14.5px', color: '#D4C3B3', lineHeight: 1.7, margin: 0 }}>
                Have questions regarding our formulations, dosage recommendations, or bulk orders? Our Ayurvedic wellness advisory team is available Monday through Saturday.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '14px', color: '#FAF7F0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Mail size={18} color="#A77B5B" />
                <span>support@zenvoro.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Phone size={18} color="#A77B5B" />
                <span>+91 90566 06053 (Mon - Sat, 9:00 AM – 6:00 PM IST)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <MapPin size={18} color="#A77B5B" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span>ZENVORO Wellness Maison, Connaught Place, New Delhi 110001, India</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
