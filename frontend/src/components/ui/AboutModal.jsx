import React from 'react';
import { X, Sparkles, ShieldCheck, Zap, Heart, Leaf, Award } from 'lucide-react';

export const AboutModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="about-modal-backdrop" onClick={onClose}>
      <div className="about-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="about-modal-header">
          <div className="about-brand-row">
            <img src="/images/logo.png" alt="ZENVORO Logo" className="about-logo" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
            <div>
              <h3 className="about-title" style={{ fontFamily: 'var(--font-serif)', color: '#38251E' }}>About ZENVORO</h3>
              <p className="about-subtitle" style={{ color: '#A77B5B' }}>Mindful Ayurvedic Wellness Rituals</p>
            </div>
          </div>
          <button className="about-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className="about-body">
          <p className="about-intro" style={{ color: '#30221C', lineHeight: 1.6 }}>
            <strong>ZENVORO</strong> bridges Himalayan herbal science with contemporary bio-absorption technology. We craft 100% pectin-based, vegan wellness gummies formulated for pure cellular vitality, stress relief, and cognitive equilibrium.
          </p>

          <div className="about-features-grid">
            <div className="about-feature-card">
              <div className="about-feature-icon" style={{ background: '#FAF7F0', color: '#654332' }}>
                <ShieldCheck size={20} color="#654332" />
              </div>
              <div className="about-feature-info">
                <h4>Himalayan Gold Grade Shilajit</h4>
                <p>Pure resin harvested at 18,000+ ft altitude, standardized to &gt;75% Fulvic Acid.</p>
              </div>
            </div>

            <div className="about-feature-card">
              <div className="about-feature-icon" style={{ background: '#FAF7F0', color: '#654332' }}>
                <Leaf size={20} color="#654332" />
              </div>
              <div className="about-feature-info">
                <h4>Full-Spectrum KSM-66® Ashwagandha</h4>
                <p>Clinically studied root extract that naturally modulates cortisol and alleviates stress.</p>
              </div>
            </div>

            <div className="about-feature-card">
              <div className="about-feature-icon" style={{ background: '#FAF7F0', color: '#654332' }}>
                <Zap size={20} color="#654332" />
              </div>
              <div className="about-feature-info">
                <h4>100% Pectin-Based &amp; Vegan</h4>
                <p>Free from animal gelatin, artificial dyes, refined sugar, and synthetic preservatives.</p>
              </div>
            </div>

            <div className="about-feature-card">
              <div className="about-feature-icon" style={{ background: '#FAF7F0', color: '#654332' }}>
                <Award size={20} color="#654332" />
              </div>
              <div className="about-feature-info">
                <h4>NABL Third-Party Tested</h4>
                <p>Every single batch is verified for heavy metals, microbial safety, and active potency.</p>
              </div>
            </div>
          </div>

          <div className="about-contact-box" style={{ background: '#FAF7F0', border: '1px solid #E9DDCC', borderRadius: '12px', padding: '16px' }}>
            <h4 style={{ color: '#38251E', margin: '0 0 8px 0' }}>Patron Concierge &amp; Inquiries</h4>
            <p style={{ margin: '4px 0', fontSize: '13px' }}>Helpline: <strong>+91 90566 06053</strong></p>
            <p style={{ margin: '4px 0', fontSize: '13px' }}>Email: <strong>support@zenvoro.com</strong></p>
            <p style={{ margin: '4px 0', fontSize: '13px', color: '#654332' }}>ZENVORO Wellness Maison, Connaught Place, New Delhi 110001</p>
          </div>
        </div>

        <div className="about-footer">
          <button className="about-done-btn" onClick={onClose} style={{ background: '#38251E', color: '#FAF7F0', borderRadius: '8px', padding: '10px 20px', border: 'none', cursor: 'pointer' }}>
            Explore Wellness Formulations
          </button>
        </div>
      </div>
    </div>
  );
};
