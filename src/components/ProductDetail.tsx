import { useState } from 'react';
import { X, MessageCircle, Star, ShoppingCart, Check } from 'lucide-react';
import { Product, ContactData } from '../types';
import { useStore } from '../context/StoreContext';

interface Props {
  product: Product;
  contact: ContactData;
  onClose: () => void;
}

const categoryLabels: Record<string, string> = {
  'takchita': 'تكشيطة', 'caftan': 'قفطان', 'men-suits': 'كستيمات رجالية',
};

export default function ProductDetail({ product, contact, onClose }: Props) {
  const { addToCart } = useStore();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [orderType, setOrderType] = useState<'sale' | 'rent'>(product.forSale ? 'sale' : 'rent');
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      rentalPrice: product.rentalPrice,
      image: product.image,
      size: selectedSize || '',
      color: selectedColor || '',
      quantity: 1,
      type: orderType,
      category: product.category,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWhatsApp = () => {
    const parts = [
      'مرحبا، أريد الاستفسار عن:', '',
      `المنتج: ${product.name}`,
      `الصنف: ${categoryLabels[product.category]}`,
    ];
    if (selectedSize) parts.push(`المقاس: ${selectedSize}`);
    if (selectedColor) parts.push(`اللون: ${selectedColor}`);
    parts.push(`النوع: ${orderType === 'sale' ? 'بيع' : 'كراء'}`);
    parts.push(`السعر: ${orderType === 'sale' ? product.price : product.rentalPrice} درهم`);
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(parts.join('\n'))}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-3 md:p-6">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 bg-dark-lighter rounded-3xl overflow-hidden max-w-4xl w-full max-h-[92vh] overflow-y-auto animate-scale-in shadow-2xl shadow-black/50">
        <button onClick={onClose} className="absolute top-4 left-4 z-20 bg-dark/60 backdrop-blur-sm text-cream/70 hover:text-gold p-2.5 rounded-full transition-colors">
          <X size={18} />
        </button>

        <div className="flex flex-col md:flex-row">
          {/* Image */}
          <div className="md:w-1/2 relative">
            <div className="aspect-square md:aspect-auto md:min-h-[500px] bg-gradient-to-br from-gold/15 to-burgundy/15">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" onError={e => (e.target as HTMLImageElement).style.display = 'none'} />
            </div>
            {product.featured && (
              <div className="absolute top-4 right-4 bg-gold text-dark px-3 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5 shadow-lg">
                <Star size={14} fill="currentColor" />مميز
              </div>
            )}
          </div>

          {/* Details */}
          <div className="md:w-1/2 p-6 md:p-8 space-y-5">
            <div>
              <span className="text-gold/70 text-sm font-medium tracking-wider">{categoryLabels[product.category]}</span>
              <h2 className="text-2xl md:text-3xl font-bold text-cream mt-2">{product.name}</h2>
            </div>
            <p className="text-cream/50 leading-relaxed text-sm">{product.description}</p>

            {/* Price selection */}
            <div className="flex gap-3">
              {product.forSale && (
                <button onClick={() => setOrderType('sale')} className={`flex-1 py-4 rounded-xl text-center font-bold transition-all duration-300 ${orderType === 'sale' ? 'bg-gold text-dark shadow-lg shadow-gold/20' : 'bg-dark/50 border border-gold/15 text-gold/70 hover:border-gold/30'}`}>
                  <div className="text-[10px] opacity-70 mb-1">سعر البيع</div>
                  <div className="text-xl">{product.price.toLocaleString()}</div>
                  <div className="text-[10px] opacity-70">درهم</div>
                </button>
              )}
              {product.forRent && (
                <button onClick={() => setOrderType('rent')} className={`flex-1 py-4 rounded-xl text-center font-bold transition-all duration-300 ${orderType === 'rent' ? 'bg-gold text-dark shadow-lg shadow-gold/20' : 'bg-dark/50 border border-gold/15 text-gold/70 hover:border-gold/30'}`}>
                  <div className="text-[10px] opacity-70 mb-1">سعر الكراء</div>
                  <div className="text-xl">{product.rentalPrice.toLocaleString()}</div>
                  <div className="text-[10px] opacity-70">درهم</div>
                </button>
              )}
            </div>

            {/* Sizes */}
            {product.sizes.length > 0 && (
              <div>
                <h4 className="text-cream/70 text-sm mb-3 font-medium">المقاس</h4>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button key={size} onClick={() => setSelectedSize(selectedSize === size ? null : size)} className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${selectedSize === size ? 'bg-gold text-dark shadow-md' : 'bg-dark/40 border border-gold/15 text-cream/50 hover:border-gold/30'}`}>
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colors */}
            {product.colors.length > 0 && (
              <div>
                <h4 className="text-cream/70 text-sm mb-3 font-medium">الألوان المتوفرة</h4>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(color => (
                    <button key={color} onClick={() => setSelectedColor(selectedColor === color ? null : color)} className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${selectedColor === color ? 'bg-gold text-dark shadow-md' : 'bg-dark/40 border border-gold/15 text-cream/50 hover:border-gold/30'}`}>
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              {/* Add to Cart */}
              <button onClick={handleAddToCart} disabled={!product.available} className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 ${
                !product.available ? 'bg-gray-600 text-gray-400 cursor-not-allowed' :
                addedToCart ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' :
                'bg-gradient-to-l from-gold to-gold-dark hover:from-gold-light hover:to-gold text-dark shadow-lg shadow-gold/10 hover:-translate-y-0.5'
              }`}>
                {addedToCart ? <><Check size={22} />تمت الإضافة ✓</> : <><ShoppingCart size={22} />أضف إلى السلة</>}
              </button>

              {/* WhatsApp */}
              <button onClick={handleWhatsApp} disabled={!product.available} className={`w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300 ${
                product.available ? 'bg-green-500/10 text-green-400 hover:bg-green-500/20 border border-green-500/20' : 'bg-gray-600/10 text-gray-500 cursor-not-allowed border border-gray-600/20'
              }`}>
                <MessageCircle size={18} />
                {product.available ? 'استفسار عبر واتساب' : 'غير متوفر حالياً'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
