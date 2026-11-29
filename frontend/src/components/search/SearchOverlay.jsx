import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Search,
  X,
  ChevronRight,
  Star,
  Sparkles,
  Flame,
  Brain,
  Moon,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';

const TRENDING_SEARCHES = [
  { text: 'ZENVORO Shilajit Gummies (Strength & Stamina)', query: 'Shilajit' },
  { text: 'ZENVORO Ashwagandha Gummies (Stress Relief)', query: 'Ashwagandha' },
  { text: 'ZENVORO Multivitamin Gummies (Daily Nutrition)', query: 'Multivitamin' },
  { text: 'Pure Himalayan Shilajit Resin 250mg', query: 'Shilajit' },
  { text: 'BioPerine® Enhanced Ashwagandha', query: 'Ashwagandha' },
  { text: '100% Vegetarian Ayurvedic Gummy Trio', query: 'Gummies' }
];

const RITUAL_CARDS = [
  {
    id: 'prod_1',
    category: 'inner_power',
    name: 'ZENVORO Shilajit Gummies',
    subtitle: 'Strength, Stamina & Male Vitality',
    discount: '20% OFF',
    icon: Flame,
    color: '#38251E'
  },
  {
    id: 'prod_2',
    category: 'brain_focus',
    name: 'ZENVORO Ashwagandha Gummies',
    subtitle: 'Stress Relief, Calm Mind & Rest',
    discount: '15% OFF',
    icon: Brain,
    color: '#654332'
  },
  {
    id: 'prod_3',
    category: 'deep_recovery',
    name: 'ZENVORO Multivitamin Gummies',
    subtitle: 'Complete Daily Spectrum & Immunity',
    discount: '15% OFF',
    icon: Moon,
    color: '#A77B5B'
  }
];

export const SearchOverlay = ({ isOpen, onClose, initialQuery = '' }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 80);
      api.getProducts().then((res) => {
        if (Array.isArray(res)) setAllProducts(res);
      }).catch(() => {});
    } else {
      document.body.style.overflow = '';
      setQuery('');
      setResults([]);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const q = query.toLowerCase().trim();
    const filtered = allProducts.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.shortName?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q)
    );
    setResults(filtered);
  }, [query, allProducts]);

  if (!isOpen) return null;

  const handleSelectProduct = (product) => {
    onClose();
    navigate(`/product/${product.id}`);
  };

  const handleSelectQuery = (text) => {
    setQuery(text);
  };

  return (
    <div
      className="zenvoro-search-overlay"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(56, 37, 30, 0.65)',
        backdropFilter: 'blur(6px)',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <div
        style={{
          backgroundColor: '#FAF7F0',
          borderBottom: '1px solid rgba(101, 67, 50, 0.15)',
          padding: '16px 20px',
          boxShadow: '0 8px 30px rgba(56, 37, 30, 0.12)'
        }}
      >
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}
        >
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#30221C',
              padding: '6px',
              cursor: 'pointer',
              display: 'flex'
            }}
            aria-label="Back"
          >
            <ArrowLeft size={22} />
          </button>

          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(167, 123, 91, 0.4)',
              borderRadius: '10px',
              padding: '8px 16px',
              gap: '10px'
            }}
          >
            <Search size={18} color="#A77B5B" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search Shilajit, Ashwagandha, Multivitamin gummies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                flex: 1,
                border: 'none',
                background: 'transparent',
                fontSize: '15px',
                color: '#30221C',
                outline: 'none'
              }}
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#8A6E5E',
                  cursor: 'pointer',
                  display: 'flex'
                }}
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results / Suggestions Container */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          backgroundColor: '#FAF7F0',
          padding: '24px 20px'
        }}
      >
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {results.length > 0 ? (
            <div>
              <h3
                style={{
                  fontSize: '14px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: '#654332',
                  marginBottom: '16px'
                }}
              >
                Products Found ({results.length})
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {results.map((prod) => (
                  <div
                    key={prod.id}
                    onClick={() => handleSelectProduct(prod)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '12px 16px',
                      backgroundColor: '#FFFFFF',
                      borderRadius: '12px',
                      border: '1px solid rgba(101, 67, 50, 0.12)',
                      cursor: 'pointer',
                      transition: 'transform 0.15s, box-shadow 0.15s'
                    }}
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      style={{
                        width: '56px',
                        height: '56px',
                        objectFit: 'contain',
                        borderRadius: '8px',
                        backgroundColor: '#FAF7F0'
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '15px', fontWeight: 700, color: '#30221C', margin: '0 0 4px 0' }}>
                        {prod.name}
                      </h4>
                      <p style={{ fontSize: '13px', color: '#654332', margin: 0 }}>
                        ₹{prod.price}{' '}
                        {prod.originalPrice && (
                          <span style={{ textDecoration: 'line-through', color: '#8A6E5E', marginLeft: '6px' }}>
                            ₹{prod.originalPrice}
                          </span>
                        )}
                      </p>
                    </div>
                    <ChevronRight size={18} color="#A77B5B" />
                  </div>
                ))}
              </div>
            </div>
          ) : query.trim() ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#654332' }}>
              <p style={{ fontSize: '16px', fontWeight: 600 }}>No products found matching "{query}"</p>
              <p style={{ fontSize: '13px', color: '#8A6E5E' }}>Try searching for "Shilajit", "Ashwagandha", or "Multivitamin".</p>
            </div>
          ) : (
            <div>
              {/* Featured Wellness Ritual Trio */}
              <div style={{ marginBottom: '32px' }}>
                <h3
                  style={{
                    fontSize: '13px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#654332',
                    marginBottom: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <Sparkles size={14} color="#A77B5B" />
                  <span>The ZENVORO Ayurvedic Trio</span>
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
                  {RITUAL_CARDS.map((card) => {
                    const IconComponent = card.icon;
                    return (
                      <div
                        key={card.id}
                        onClick={() => {
                          onClose();
                          navigate(`/product/${card.id}`);
                        }}
                        style={{
                          backgroundColor: '#FFFFFF',
                          border: '1px solid rgba(101, 67, 50, 0.12)',
                          borderRadius: '12px',
                          padding: '16px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px'
                        }}
                      >
                        <div
                          style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '10px',
                            backgroundColor: 'rgba(167, 123, 91, 0.12)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          <IconComponent size={20} color="#38251E" />
                        </div>
                        <div style={{ flex: 1 }}>
                          <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#30221C', margin: 0 }}>
                            {card.name}
                          </h4>
                          <span style={{ fontSize: '12px', color: '#8A6E5E' }}>{card.subtitle}</span>
                        </div>
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: 700,
                            color: '#38251E',
                            backgroundColor: 'rgba(167, 123, 91, 0.15)',
                            padding: '3px 8px',
                            borderRadius: '12px'
                          }}
                        >
                          {card.discount}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Trending Searches */}
              <div>
                <h3
                  style={{
                    fontSize: '13px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#654332',
                    marginBottom: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <TrendingUp size={14} color="#A77B5B" />
                  <span>Popular Searches</span>
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {TRENDING_SEARCHES.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectQuery(item.query)}
                      style={{
                        backgroundColor: '#FFFFFF',
                        border: '1px solid rgba(101, 67, 50, 0.15)',
                        borderRadius: '20px',
                        padding: '6px 14px',
                        fontSize: '12.5px',
                        color: '#30221C',
                        cursor: 'pointer'
                      }}
                    >
                      {item.text}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
