import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TopPosterHero } from '../components/ui/TopPosterHero';
import { CategoryScroller } from '../components/ui/CategoryScroller';
import { ProductSection } from '../components/ui/ProductSection';
import { BottomNav } from '../components/navigation/BottomNav';
import { SEOHead } from '../components/seo/SEOHead';
import { api } from '../services/api';

export const HomePage = () => {
  const navigate = useNavigate();
  const [allProducts, setAllProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const prods = await api.getProducts();
      setAllProducts(prods || []);
    } catch (err) {
      console.error('Failed to load home page products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSelectProduct = (product) => {
    navigate(`/product/${product.id || product._id}`);
  };

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      // Show all products
    } else if (catId === 'brain') {
      // Filter for Ashwagandha / brain
    } else if (catId === 'protein') {
      // Filter for Shilajit / protein / vitality
    } else if (catId === 'wellness') {
      // Filter for Multivitamin / wellness
    }
  };

  // Filter products by selected category or search query
  const displayedProducts = allProducts.filter((p) => {
    const nameLower = (p.name || '').toLowerCase();
    const descLower = (p.description || '').toLowerCase();

    if (searchQuery) {
      if (!nameLower.includes(searchQuery.toLowerCase()) && !descLower.includes(searchQuery.toLowerCase())) {
        return false;
      }
    }

    if (selectedCategory === 'brain') {
      return nameLower.includes('ashwa') || (p.category === 'brain_focus');
    }
    if (selectedCategory === 'protein') {
      return nameLower.includes('shilajit') || (p.category === 'inner_power');
    }
    if (selectedCategory === 'wellness') {
      return nameLower.includes('multi') || (p.category === 'deep_recovery');
    }
    return true;
  });

  return (
    <div className="zenvoro-app-frame">
      <SEOHead
        title="ZENVORO WELLNESS — Daily Wellness Gummies | Official Store"
        description="ZENVORO: India's premier wellness gummies. High-potency Multivitamin, KSM-66® Ashwagandha, and Himalayan Shilajit 100% Pectin Vegan Gummies."
        canonical="/"
        ogImage="/images/banners/hero_trio_pedestal.png"
      />

      <div className="zenvoro-screen-shell zenvoro-screen-has-poster">
        {/* Full-Bleed Top Poster Hero with Overlaid Logo, Search Bar & Cart */}
        <TopPosterHero
          onExploreCategory={handleCategorySelect}
        />

        <main className="zenvoro-main-flow">
          {/* Category Quick Filter Row: All Products (active), Brain, Protein, Wellness */}
          <CategoryScroller
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategorySelect}
          />

          {/* Product Section: Best Sale Product + See more → */}
          <ProductSection
            title="Best Sale Product"
            actionText="See more →"
            products={displayedProducts.length > 0 ? displayedProducts : allProducts}
            loading={loading}
            onActionClick={() => navigate('/categories')}
            onSelectProduct={handleSelectProduct}
          />
        </main>

        {/* Fixed Bottom Navigation: Home (active), Products, About, Cart, Account */}
        <BottomNav activeTab="home" />
      </div>
    </div>
  );
};

export default HomePage;
