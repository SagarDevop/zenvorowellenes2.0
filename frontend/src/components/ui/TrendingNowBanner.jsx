import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * ZENVORO – "Trending Rituals" Promotional Banner
 * Clean, full-width responsive banner component for wellness rituals.
 */
export const TrendingNowBanner = ({ banners, onNavigateCategory }) => {
  const navigate = useNavigate();

  const bannerImage = banners?.trendingBanner?.image || '/images/banners/hero_banner.jpeg';
  const targetCategory = banners?.trendingBanner?.category || 'trio_ritual';

  const handleBannerClick = () => {
    if (onNavigateCategory) {
      onNavigateCategory(targetCategory);
    } else {
      navigate(`/categories?category=${targetCategory}`, { state: { category: targetCategory } });
    }
  };

  return (
    <section className="zenvoro-trending-banner-section" aria-label="ZENVORO Trending Formulations Banner">
      <div
        className="zenvoro-trending-banner-wrap"
        onClick={handleBannerClick}
        role="button"
        tabIndex={0}
        aria-label="ZENVORO Trending Rituals - Pure Himalayan Ayurvedic Formulations. Shop Now"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleBannerClick();
          }
        }}
      >
        <img
          src={bannerImage}
          alt="ZENVORO Trending Rituals - Pure Ayurvedic Formulations"
          className="zenvoro-trending-banner-img"
          width="1024"
          height="524"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
};

export const DiwaliSaleSection = TrendingNowBanner;
export default TrendingNowBanner;
