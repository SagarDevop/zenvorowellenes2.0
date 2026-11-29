import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const HeroBanner = ({ onExplore }) => {
  const navigate = useNavigate();

  const handleShopNow = () => {
    if (onExplore) {
      onExplore();
    } else {
      const el = document.getElementById('best-sale-products');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/categories');
      }
    }
  };

  return (
    <section className="zenvoro-hero-section" aria-label="Special Offers">
      <div className="zenvoro-hero-card">
        {/* Left Side: Editorial Typography & CTA */}
        <div className="zenvoro-hero-content">
          <span className="zenvoro-hero-tag">#DAILY WELLNESS</span>
          <h2 className="zenvoro-hero-title">Upto 20% OFF</h2>
          <p className="zenvoro-hero-sub">
            On ZENVORO<br />Wellness Gummies
          </p>
          <button
            type="button"
            className="zenvoro-hero-cta"
            onClick={handleShopNow}
          >
            <span>Shop Now</span>
            <span className="zenvoro-cta-arrow">&rarr;</span>
          </button>
        </div>

        {/* Right Side: Authentic 3 Gummy Bottles on Pedestal */}
        <div className="zenvoro-hero-visual">
          <img
            src="/images/banners/hero_trio_pedestal.png"
            alt="ZENVORO Ashwagandha, Multivitamin & Shilajit Gummies"
            className="zenvoro-hero-img"
            loading="eager"
          />
        </div>
      </div>

      {/* 2 Carousel Indicator Dots */}
      <div className="zenvoro-carousel-dots" aria-hidden="true">
        <span className="zenvoro-dot active" />
        <span className="zenvoro-dot" />
      </div>
    </section>
  );
};

export default HeroBanner;
