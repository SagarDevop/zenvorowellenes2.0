import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'Are ZENVORO gummies 100% vegetarian and gelatin-free?',
      answer: 'Yes, completely. Unlike traditional gummy supplements that use animal gelatin derived from beef or pork, ZENVORO formulations are 100% plant-based using citrus pectin. They carry the green vegetarian dot, are cruelty-free, and suitable for all dietary preferences.'
    },
    {
      question: 'How many gummies should I take daily, and what is the best time?',
      answer: 'For ZENVORO Shilajit Gummies: Take 1 to 2 gummies daily in the morning with warm water or breakfast. For ZENVORO Ashwagandha Gummies: Take 1 gummy in the evening after dinner to support relaxation. For ZENVORO Multivitamin Gummies: 1 gummy daily for children (4-6 years) and 1 to 2 gummies daily for adults.'
    },
    {
      question: 'Do ZENVORO Shilajit Gummies have a bitter aftertaste?',
      answer: 'Not at all. While pure raw Shilajit resin is notorious for its sharp, pungent, and bitter flavor, ZENVORO has innovated an authentic natural Tamarind and fruit formulation that completely neutralizes bitterness while preserving the full potency of 250mg purified resin per gummy.'
    },
    {
      question: 'What are the delivery timelines and shipping charges across India?',
      answer: 'We provide Free Express Shipping across all serviceable pin codes in India for orders above ₹499. Orders are dispatched within 24 hours of confirmation. Delivery timelines range from 2 to 4 business days for major metro cities (Delhi, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata) and 4 to 6 business days for other regional destinations.'
    },
    {
      question: 'What is your return and replacement policy?',
      answer: 'Because our products are ingestible Ayurvedic and nutritional supplements, safety regulations prohibit returns of opened or unsealed bottles. However, if your order arrives damaged, defective, or incorrect, simply email support@zenvoro.com or message us on WhatsApp with parcel photos within 48 hours for an immediate free replacement.'
    },
    {
      question: 'Can I consume all three ZENVORO gummies together?',
      answer: 'Yes, absolutely. The ZENVORO Trio (Shilajit, Ashwagandha, and Multivitamins) is specifically formulated to be complementary. Shilajit fuels physical ATP stamina, Multivitamins ensure micronutrient completeness, and Ashwagandha calms nervous stress and promotes restorative recovery.'
    }
  ];

  return (
    <section
      className="zenvoro-faq-section"
      style={{
        backgroundColor: '#E9DDCC',
        color: '#30221C',
        padding: '80px 20px',
        borderBottom: '1px solid rgba(101, 67, 50, 0.15)'
      }}
    >
      <div style={{ maxWidth: '860px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#654332',
              display: 'block',
              marginBottom: '10px'
            }}
          >
            Clarity &amp; Answers
          </span>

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
            Frequently Asked Questions
          </h2>

          <p style={{ fontSize: '16px', color: '#654332', lineHeight: 1.6, margin: 0 }}>
            Everything you need to know about our formulations, ingredients, shipping, and daily wellness protocols.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                style={{
                  backgroundColor: '#FAF7F0',
                  borderRadius: '16px',
                  border: '1px solid rgba(101, 67, 50, 0.14)',
                  overflow: 'hidden',
                  transition: 'all 0.2s ease',
                  boxShadow: isOpen ? '0 4px 16px rgba(56, 37, 30, 0.06)' : 'none'
                }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  style={{
                    width: '100%',
                    padding: '20px 24px',
                    backgroundColor: 'transparent',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                  aria-expanded={isOpen}
                >
                  <span
                    style={{
                      fontSize: '16px',
                      fontWeight: 700,
                      color: '#38251E',
                      fontFamily: 'Playfair Display, Georgia, serif',
                      lineHeight: 1.35
                    }}
                  >
                    {faq.question}
                  </span>
                  <div
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      backgroundColor: isOpen ? '#38251E' : 'rgba(101, 67, 50, 0.1)',
                      color: isOpen ? '#FAF7F0' : '#38251E',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'transform 0.2s, background-color 0.2s'
                    }}
                  >
                    <ChevronDown
                      size={16}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.2s ease'
                      }}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div
                    style={{
                      padding: '0 24px 22px 24px',
                      fontSize: '14.5px',
                      color: '#654332',
                      lineHeight: 1.7,
                      borderTop: '1px solid rgba(101, 67, 50, 0.08)',
                      paddingTop: '16px'
                    }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
