import { useState } from 'react';
import { Star, Eye } from 'lucide-react';
import { Product } from '../types';

interface Props {
  products: Product[];
  onProductClick: (id: string) => void;
}

const categories = [
  { id: 'all', label: 'الكل' },
  { id: 'takchita', label: 'تكشيطة' },
  { id: 'caftan', label: 'قفطان' },
  { id: 'men-suits', label: 'كستيمات رجالية' },
];

const typeFilters = [
  { id: 'all', label: 'الكل' },
  { id: 'sale', label: 'للبيع' },
  { id: 'rent', label: 'للكراء' },
];

export default function Products({ products, onProductClick }: Props) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeType, setActiveType] = useState('all');

  const filtered = products.filter(p => {
    if (activeCategory !== 'all' && p.category !== activeCategory) return false;
    if (activeType === 'sale' && !p.forSale) return false;
    if (activeType === 'rent' && !p.forRent) return false;
    return true;
  });

  return (
    <section id="products" className="py-20 md:py-28 px-4 moroccan-pattern">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <span className="text-gold/60 text-sm font-medium tracking-wider">تشكيلتنا المميزة</span>
          <h2 className="text-3xl md:text-5xl font-bold text-cream mt-3">أحدث المنتجات</h2>
          <div className="flex items-center justify-center gap-4 mt-5">
            <div className="w-12 h-px bg-gold" />
            <div className="w-2 h-2 rotate-45 bg-gold" />
            <div className="w-12 h-px bg-gold" />
          </div>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gold text-dark shadow-lg shadow-gold/20'
                  : 'border border-gold/20 text-gold/70 hover:bg-gold/10 hover:border-gold/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Type filters */}
        <div className="flex justify-center gap-3 mb-12">
          {typeFilters.map(type => (
            <button
              key={type.id}
              onClick={() => setActiveType(type.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                activeType === type.id
                  ? 'bg-gold/20 text-gold border border-gold/30'
                  : 'text-cream/40 hover:text-cream/60'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>

        {/* Products grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-cream/40 text-lg">لا توجد منتجات في هذا التصنيف</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => onProductClick(product.id)}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ProductCard({ product, onClick, index }: { product: Product; onClick: () => void; index: number }) {
  const categoryLabels: Record<string, string> = {
    'takchita': 'تكشيطة',
    'caftan': 'قفطان',
    'men-suits': 'كستيمات رجالية',
  };

  const gradients: Record<string, string> = {
    'takchita': 'from-rose-900/30 via-gold/10 to-amber-900/20',
    'caftan': 'from-emerald-900/30 via-gold/10 to-teal-900/20',
    'men-suits': 'from-slate-800/30 via-gold/10 to-gray-900/20',
  };

  return (
    <div
      className="group cursor-pointer animate-fade-in-up"
      style={{ animationDelay: `${index * 100}ms` }}
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br ${gradients[product.category] || 'from-gold/10 to-burgundy/10'}">
        <div className={`absolute inset-0 bg-gradient-to-br ${gradients[product.category] || 'from-gold/10 to-burgundy/10'}`} />
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/50 transition-all duration-500 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 bg-gold text-dark px-6 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 shadow-lg">
            <Eye size={16} />
            عرض التفاصيل
          </span>
        </div>

        {/* Featured badge */}
        {product.featured && (
          <div className="absolute top-3 right-3 bg-gold text-dark px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
            <Star size={10} fill="currentColor" />
            مميز
          </div>
        )}

        {/* Category badge */}
        <div className="absolute bottom-3 right-3 bg-dark/70 backdrop-blur-sm text-gold px-3 py-1 rounded-full text-xs font-medium">
          {categoryLabels[product.category]}
        </div>

        {/* Not available overlay */}
        {!product.available && (
          <div className="absolute inset-0 bg-dark/70 flex items-center justify-center">
            <span className="bg-red-500/90 text-white px-5 py-2 rounded-lg font-bold">غير متوفر حالياً</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="mt-5 space-y-2.5">
        <h3 className="text-cream font-bold text-lg group-hover:text-gold transition-colors duration-300">
          {product.name}
        </h3>
        <p className="text-cream/40 text-sm line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        <div className="flex items-center gap-3 pt-1">
          {product.forSale && (
            <span className="bg-gold/15 text-gold px-3 py-1 rounded-full text-xs font-medium">
              بيع: {product.price} درهم
            </span>
          )}
          {product.forRent && (
            <span className="bg-cream/5 text-cream/60 px-3 py-1 rounded-full text-xs font-medium border border-cream/10">
              كراء: {product.rentalPrice} درهم
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
