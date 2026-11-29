import React, { useState, useEffect, useRef } from 'react';
import { Cross, Pill, Search, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SearchOverlay } from '../search/SearchOverlay';
import { ChemistModal } from './ChemistModal';

const SLIDES = [
  {
    id: 'trio-intro',
    tag: '#DAILY WELLNESS',
    title: 'Upto 20% OFF',
    subtitle: 'On ZENVORO\nWellness Gummies',
    ctaText: 'Shop Now',
    image: '/images/banners/hero_trio_pedestal.png',
    link: '#best-sale-products',
    category: 'all'
  },
  {
    id: 'multivitamin-intro',
    tag: '#DAILY NUTRITION',
    title: 'Upto 15% OFF',
    subtitle: 'On ZENVORO\nMultivitamin Gummies',
    ctaText: 'Shop Now',
    image: '/images/products/multivitamin_transparent.png',
    link: '/categories/wellness',
    category: 'wellness'
  },
  {
    id: 'ashwagandha-intro',
    tag: '#STRESS RELIEF',
    title: 'Upto 15% OFF',
    subtitle: 'On ZENVORO\nAshwagandha Gummies',
    ctaText: 'Shop Now',
    image: '/images/products/ashwagandha_transparent.png',
    link: '/categories/brain',
    category: 'brain'
  },
  {
    id: 'shilajit-intro',
    tag: '#PURE VITALITY',
    title: 'Upto 20% OFF',
    subtitle: 'On ZENVORO\nShilajit Gummies',
    ctaText: 'Shop Now',
    image: '/images/products/shilajit_transparent.png',
    link: '/categories/protein',
    category: 'protein'
  }
];

export const TopPosterHero = ({ onExploreCategory }) => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isChemistModalOpen, setIsChemistModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartXRef = useRef(0);
  const touchEndXRef = useRef(0);

  // Auto-slide every 4.5 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused]);

  // Track window scroll: as soon as the top header row scrolls out, search bar sticks to top!
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartXRef.current - touchEndXRef.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        // Swiped left -> next slide
        setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
      } else {
        // Swiped right -> prev slide
        setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
      }
    }
  };

  const handleSlideClick = (slide) => {
    if (slide.category === 'all' || slide.id === 'trio-intro') {
      const el = document.getElementById('best-sale-products');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/categories');
      }
    } else if (slide.category) {
      if (onExploreCategory) {
        onExploreCategory(slide.category);
        const el = document.getElementById('best-sale-products');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate(`/categories/${slide.category}`);
      }
    }
  };

  return (
    <div
      className="zenvoro-top-poster-hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* 1. Full-Bleed Carousel Track */}
      <div className="zenvoro-poster-carousel">
        {SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;

          return (
            <div
              key={slide.id}
              className={`zenvoro-poster-slide ${isActive ? 'active' : ''}`}
              onClick={() => handleSlideClick(slide)}
              role="button"
              tabIndex={0}
              aria-label={`Slide ${index + 1}: ${slide.title || slide.tag}`}
            >
              <div className="zenvoro-trio-slide-inner">
                <div className="zenvoro-trio-content">
                  <span className="zenvoro-trio-tag">{slide.tag}</span>
                  <h2 className="zenvoro-trio-title">{slide.title}</h2>
                  <p className="zenvoro-trio-sub">
                    {slide.subtitle.split('\n').map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i === 0 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                  <button
                    type="button"
                    className="zenvoro-trio-cta"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSlideClick(slide);
                    }}
                  >
                    <span>{slide.ctaText}</span>
                    <span className="zenvoro-cta-arrow">&rarr;</span>
                  </button>
                </div>
                <div className="zenvoro-trio-visual">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="zenvoro-trio-img"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. Floating Header Overlay (Positioned on top of the Poster Image) */}
      <div className="zenvoro-floating-header-overlay">
        {/* Brand Row: Logo + ZENVORO WELLNESS + Cart & Bell */}
        <div className="zenvoro-overlay-brand-row">
          <div className="zenvoro-overlay-brand" onClick={() => navigate('/')}>
            <img
              src="/images/leaf_logo.png"
              alt="ZENVORO Leaf"
              className="zenvoro-overlay-leaf"
            />
            <div className="zenvoro-overlay-title-col">
              <span className="zenvoro-overlay-title">ZENVORO</span>
              <span className="zenvoro-overlay-subtitle">WELLNESS</span>
            </div>
          </div>

          <div className="zenvoro-overlay-actions">
            {/* Chemist / Medical Store Button */}
            <button
              type="button"
              className="zenvoro-overlay-chemist-btn"
              onClick={() => setIsChemistModalOpen(true)}
              aria-label="Chemist & Medical Stores"
              title="Chemist & Medical Stores"
            >
              <div className="zenvoro-chemist-badge-icon">
                <Cross size={12} color="#FFFFFF" strokeWidth={2.8} />
              </div>
              <span className="zenvoro-chemist-label">Chemist</span>
            </button>
          </div>
        </div>

        {/* Search Bar Row: Crisp White Pill floating directly on the poster */}
        <div className="zenvoro-overlay-search-row">
          <div
            className="zenvoro-floating-search-pill"
            onClick={() => setIsSearchOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setIsSearchOpen(true);
            }}
          >
            <Search size={18} color="#8E8278" className="zenvoro-search-ico" />
            <input
              type="text"
              className="zenvoro-floating-search-input"
              placeholder="Search for Gummies, Wellness & more..."
              readOnly
              onClick={(e) => {
                e.stopPropagation();
                setIsSearchOpen(true);
              }}
            />
          </div>
        </div>
      </div>

      {/* 3. Sleek Carousel Indicator Dots */}
      <div className="zenvoro-poster-dots" aria-hidden="true">
        {SLIDES.map((_, dotIdx) => (
          <button
            key={`dot-${dotIdx}`}
            type="button"
            className={`zenvoro-poster-dot ${dotIdx === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(dotIdx)}
            aria-label={`Go to slide ${dotIdx + 1}`}
          />
        ))}
      </div>

      {/* Sticky Top Bar: ONLY the Search Bar stays pinned at the top when scrolling! */}
      <div className={`zenvoro-sticky-compact-header ${isScrolled ? 'visible' : ''}`}>
        <div className="zenvoro-sticky-inner">
          <div
            className="zenvoro-sticky-search-pill-full"
            onClick={() => setIsSearchOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setIsSearchOpen(true);
            }}
          >
            <Search size={18} color="#8E8278" className="zenvoro-search-ico" />
            <input
              type="text"
              className="zenvoro-floating-search-input"
              placeholder="Search for Gummies, Wellness & more..."
              readOnly
              onClick={(e) => {
                e.stopPropagation();
                setIsSearchOpen(true);
              }}
            />
          </div>
        </div>
      </div>

      {/* Chemist & Medical Store Modal */}
      <ChemistModal
        isOpen={isChemistModalOpen}
        onClose={() => setIsChemistModalOpen(false)}
      />

      {/* Search Overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
};

export default TopPosterHero;
