import React from 'react';
import { LayoutGrid, Brain, Dumbbell, Leaf } from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All Products', icon: LayoutGrid },
  { id: 'brain', label: 'Brain', icon: Brain },
  { id: 'protein', label: 'Protein', icon: Dumbbell },
  { id: 'wellness', label: 'Wellness', icon: Leaf }
];

export const CategoryScroller = ({ selectedCategory = 'all', onSelectCategory }) => {
  return (
    <section className="zenvoro-category-row-section" aria-label="Product Categories">
      <div className="zenvoro-category-grid">
        {CATEGORIES.map((cat) => {
          const IconComp = cat.icon;
          const isSelected = (!selectedCategory && cat.id === 'all') || selectedCategory === cat.id || selectedCategory === 'all-products' && cat.id === 'all';

          return (
            <button
              key={cat.id}
              type="button"
              className={`zenvoro-cat-card ${isSelected ? 'active' : ''}`}
              onClick={() => onSelectCategory && onSelectCategory(cat.id)}
              aria-pressed={isSelected}
            >
              <div className="zenvoro-cat-icon-wrap">
                <IconComp size={24} color="#2C1E18" strokeWidth={1.8} />
              </div>
              <span className="zenvoro-cat-label">{cat.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default CategoryScroller;
