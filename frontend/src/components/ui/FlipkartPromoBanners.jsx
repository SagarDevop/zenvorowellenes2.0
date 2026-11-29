import React, { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { api } from '../../services/api';

export const FlipkartPromoBanners = ({ products: productsProp, onSelectProduct, onNavigateCategories }) => {
  const [liveProducts, setLiveProducts] = useState(productsProp || []);

  useEffect(() => {
    if (Array.isArray(productsProp) && productsProp.length > 0) {
      setLiveProducts(productsProp);
    } else {
      let isMounted = true;
      api.getProducts().then((data) => {
        if (isMounted && Array.isArray(data)) {
          setLiveProducts(data);
        }
      }).catch(() => {});
      return () => { isMounted = false; };
    }
  }, [productsProp]);

  const shilajitProd = liveProducts.find((p) => (p.slug || '').includes('shilajit') || (p.id || '').includes('1')) || {};
  const ashwaProd = liveProducts.find((p) => (p.slug || '').includes('ashwagandha') || (p.id || '').includes('2')) || {};

  const comboProducts = [
    {
      id: shilajitProd.id || 'prod_1',
      badge: 'VITALITY ₹480',
      title: shilajitProd.name || 'ZENVORO Himalayan Shilajit Gummies',
      size: '60 Pectin Gummies',
      price: shilajitProd.price || 480,
      mrp: 999,
      discount: '52% off',
      image: '/images/products/shilazeetgummy.jpeg'
    },
    {
      id: ashwaProd.id || 'prod_2',
      badge: 'CALM ₹424',
      title: ashwaProd.name || 'ZENVORO Ashwagandha Gummies',
      size: '60 Pectin Gummies',
      price: ashwaProd.price || 424,
      mrp: 899,
      discount: '53% off',
      image: '/images/products/Aswganthagusmmy.jpeg'
    }
  ];

  const handleCardClick = (id) => {
    if (onSelectProduct) {
      onSelectProduct({ id });
    }
  };

  return (
    <section className="fk-minimal-promo-section" aria-label="Special Offers and Guarantees">
      <div className="fk-combo-poster-block" aria-label="ZENVORO Wellness Combo">
        <div className="fk-combo-header" style={{ padding: '16px', background: '#FAF7F0', borderBottom: '1px solid #E9DDCC' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', color: '#38251E', margin: 0 }}>ZENVORO Signature Pairings</h3>
          <p style={{ color: '#654332', fontSize: '13px', margin: '4px 0 0 0' }}>Synergistic Ayurvedic combinations for peak daily performance</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', padding: '16px' }}>
          {comboProducts.map((p) => (
            <div
              key={p.id}
              onClick={() => handleCardClick(p.id)}
              style={{
                background: '#FFFFFF',
                borderRadius: '12px',
                padding: '16px',
                border: '1px solid #E9DDCC',
                cursor: 'pointer',
                display: 'flex',
                gap: '12px',
                alignItems: 'center'
              }}
            >
              <img src={p.image} alt={p.title} style={{ width: '64px', height: '64px', objectFit: 'contain', borderRadius: '8px' }} />
              <div>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#A77B5B', textTransform: 'uppercase' }}>{p.badge}</span>
                <h4 style={{ fontSize: '14px', margin: '4px 0', color: '#38251E' }}>{p.title}</h4>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <strong style={{ color: '#38251E' }}>₹{p.price}</strong>
                  <span style={{ fontSize: '12px', textDecoration: 'line-through', color: '#999' }}>₹{p.mrp}</span>
                  <span style={{ fontSize: '11px', color: '#16A34A', fontWeight: 600 }}>{p.discount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlipkartPromoBanners;
