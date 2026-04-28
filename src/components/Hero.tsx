import { useEffect, useState, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { HeroData } from '../types';

interface Props {
  data: HeroData;
}

const stats = [
  { value: '+500', label: 'عميل سعيد' },
  { value: '+200', label: 'منتج فاخر' },
  { value: '+10', label: 'سنوات خبرة' },
  { value: '100%', label: 'ضمان الجودة' },
];

export default function Hero({ data }: Props) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVisible(true);
  }, []);

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-burgundy/30 via-dark to-dark" />
        <img
          src="/images/hero.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-dark/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/80 via-transparent to-dark/80" />
      </div>

      {/* Moroccan pattern */}
      <div className="absolute inset-0 moroccan-pattern opacity-60" />

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 border border-gold/10 rounded-full animate-float hidden lg:block" />
      <div className="absolute bottom-1/3 right-16 w-20 h-20 border border-gold/10 rotate-45 animate-float hidden lg:block" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className={`relative z-10 text-center px-4 max-w-4xl mx-auto transition-all duration-1000 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        {/* Decorative ornament */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="w-16 md:w-24 h-px bg-gradient-to-r from-transparent to-gold/60" />
          <div className="w-3 h-3 rotate-45 border-2 border-gold/60" />
          <div className="w-16 md:w-24 h-px bg-gradient-to-l from-transparent to-gold/60" />
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-wider" style={{ fontFamily: "'Playfair Display', serif" }}>
          <span className="text-gradient-gold">{data.title}</span>
        </h1>

        <h2 className="text-2xl md:text-3xl lg:text-4xl text-cream/90 font-light mb-6 tracking-wide">
          {data.subtitle}
        </h2>

        <div className="gold-line w-32 mx-auto mb-6" />

        <p className="text-cream/50 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          {data.description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#products"
            className="bg-gold hover:bg-gold-light text-dark px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-gold/20 hover:-translate-y-0.5"
          >
            تصفح المنتجات
          </a>
          <a
            href="#contact"
            className="border-2 border-gold/40 text-gold hover:bg-gold/10 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300"
          >
            تواصل معنا
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToProducts}
        className="absolute bottom-28 left-1/2 -translate-x-1/2 text-gold/40 hover:text-gold transition-colors animate-bounce"
      >
        <ArrowDown size={28} />
      </button>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 glass-gold">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-gold">{stat.value}</div>
              <div className="text-cream/50 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
