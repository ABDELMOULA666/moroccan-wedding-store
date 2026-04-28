import { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart } from 'lucide-react';

interface Props {
  cartCount: number;
  onCartClick: () => void;
}

const navLinks = [
  { href: '#home', label: 'الرئيسية' },
  { href: '#products', label: 'المنتجات' },
  { href: '#about', label: 'من نحن' },
  { href: '#contact', label: 'اتصل بنا' },
];

export default function Navbar({ cartCount, onCartClick }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-dark/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-gold/5' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="flex-shrink-0">
            <span className="text-2xl md:text-3xl font-bold tracking-wider">
              <span className="text-gradient-gold" style={{ fontFamily: "'Playfair Display', serif" }}>BILAL</span>
              <span className="text-cream mr-1" style={{ fontFamily: "'Playfair Display', serif" }}> STYLE</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} className="text-cream/70 hover:text-gold transition-colors duration-300 text-base font-medium relative after:absolute after:bottom-0 after:right-0 after:w-0 hover:after:w-full after:h-0.5 after:bg-gold after:transition-all after:duration-300">
                {link.label}
              </a>
            ))}
            {/* Cart */}
            <button onClick={onCartClick} className="relative text-cream/70 hover:text-gold transition-colors duration-300 p-1">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -left-2 bg-gold text-dark text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-scale-in">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <button onClick={onCartClick} className="relative text-cream/70 hover:text-gold transition-colors p-1">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -left-2 bg-gold text-dark text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-cream hover:text-gold transition-colors">
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-dark/95 backdrop-blur-md border-t border-gold/10 px-4 py-4 space-y-1">
          {navLinks.map(link => (
            <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="block text-cream/70 hover:text-gold hover:bg-gold/5 transition-all py-3 px-4 rounded-lg text-base font-medium">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
