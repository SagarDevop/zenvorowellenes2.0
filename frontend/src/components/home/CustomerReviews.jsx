import React, { useState } from 'react';
import { Star, ShieldCheck, MapPin, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export const CustomerReviews = () => {
  const verifiedReviews = [
    {
      author: 'Vikramaditya Rathore',
      location: 'Mumbai, Maharashtra',
      rating: 5,
      date: 'Verified Buyer',
      product: 'ZENVORO Shilajit Gummies',
      title: 'Delicious taste and great energy boost!',
      comment: 'I hated the bitter taste of Shilajit resin, but these gummies taste amazing with tamarind flavor. Within 4 days my afternoon fatigue was completely gone. 10/10 product!'
    },
    {
      author: 'Rohan Mehta',
      location: 'Gurugram, Haryana',
      rating: 5,
      date: 'Verified Buyer',
      product: 'ZENVORO Ashwagandha Gummies',
      title: 'Calms stress and helps sleep peacefully',
      comment: 'Taking one gummy after work has made a huge difference. Stress dissolves easily and I wake up fresh without feeling groggy.'
    },
    {
      author: 'Kavita Chawla',
      location: 'New Delhi, Delhi',
      rating: 5,
      date: 'Verified Buyer',
      product: 'ZENVORO Multivitamin Gummies',
      title: 'Best tasting daily multivitamin!',
      comment: 'My whole family loves these gummies. It covers all daily essentials from Vitamin A to Zinc, and taking vitamins has never been this tasty and enjoyable.'
    },
    {
      author: 'Arjun Singhania',
      location: 'Bengaluru, Karnataka',
      rating: 5,
      date: 'Verified Buyer',
      product: 'ZENVORO Shilajit Gummies',
      title: 'Authentic Shilajit benefits in gummy form',
      comment: 'Very convenient to take daily. The packaging is premium and the gummies are soft and fresh. Highly recommended.'
    },
    {
      author: 'Ananya Deshmukh',
      location: 'Pune, Maharashtra',
      rating: 5,
      date: 'Verified Buyer',
      product: 'ZENVORO Ashwagandha Gummies',
      title: 'Great fruit taste, effective results',
      comment: 'Love the mixed fruit flavor. Helped immensely with work stress.'
    },
    {
      author: 'Siddharth Nair',
      location: 'Hyderabad, Telangana',
      rating: 5,
      date: 'Verified Buyer',
      product: 'ZENVORO Multivitamin Gummies',
      title: 'Energy and immunity boost in a gummy',
      comment: 'Noticed a clear improvement in my daily energy and immunity. 100% vegetarian and gentle on the stomach.'
    }
  ];

  return (
    <section
      className="zenvoro-reviews-section"
      style={{
        backgroundColor: '#FAF7F0',
        color: '#30221C',
        padding: '80px 20px',
        borderBottom: '1px solid rgba(101, 67, 50, 0.15)'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: '#A77B5B',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '10px'
            }}
          >
            <ShieldCheck size={15} color="#A77B5B" />
            <span>Verified Customer Experiences</span>
          </div>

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
            Endorsed By Daily Ritual Performers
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
            Genuine, unedited feedback from customers who have made ZENVORO an essential part of their everyday wellness routine.
          </p>
        </div>

        {/* Reviews Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px'
          }}
        >
          {verifiedReviews.map((rev, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid rgba(101, 67, 50, 0.12)',
                padding: '28px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                boxShadow: '0 4px 16px rgba(56, 37, 30, 0.04)',
                position: 'relative'
              }}
            >
              {/* Top Row: Stars & Product Badge */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <div style={{ display: 'flex', gap: '3px' }}>
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={15} fill="#A77B5B" stroke="#A77B5B" />
                  ))}
                </div>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    backgroundColor: 'rgba(167, 123, 91, 0.12)',
                    color: '#654332',
                    padding: '3px 8px',
                    borderRadius: '10px'
                  }}
                >
                  {rev.product}
                </span>
              </div>

              {/* Title & Comment */}
              <div>
                <h4
                  style={{
                    fontSize: '15.5px',
                    fontWeight: 700,
                    color: '#30221C',
                    margin: '0 0 8px 0',
                    fontFamily: 'Playfair Display, Georgia, serif'
                  }}
                >
                  "{rev.title}"
                </h4>
                <p
                  style={{
                    fontSize: '14px',
                    color: '#654332',
                    lineHeight: 1.7,
                    margin: 0
                  }}
                >
                  {rev.comment}
                </p>
              </div>

              {/* Author & Verification Footer */}
              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '16px',
                  borderTop: '1px solid rgba(101, 67, 50, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '12px'
                }}
              >
                <div>
                  <strong style={{ color: '#38251E', display: 'block', fontSize: '13px' }}>{rev.author}</strong>
                  <span style={{ color: '#8A6E5E', display: 'flex', alignItems: 'center', gap: '3px', marginTop: '2px' }}>
                    <MapPin size={11} /> {rev.location}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#654332', fontWeight: 600 }}>
                  <ShieldCheck size={14} color="#A77B5B" />
                  <span>{rev.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
