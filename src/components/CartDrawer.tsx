import { useState } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, MessageCircle, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: Props) {
  const { cart, removeFromCart, updateCartQty, clearCart, cartTotal, cartCount, storeData, addOrder } = useStore();
  const [selectedCity, setSelectedCity] = useState(storeData.settings.delivery[0]?.id || 'other');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);

  const deliveryZone = storeData.settings.delivery.find(z => z.id === selectedCity);
  const deliveryFee = deliveryZone
    ? (cartTotal >= deliveryZone.freeAbove ? 0 : deliveryZone.fee)
    : (cartTotal >= storeData.settings.freeDeliveryAbove ? 0 : storeData.settings.defaultDeliveryFee);
  const isFreeDelivery = deliveryFee === 0;
  const grandTotal = cartTotal + deliveryFee;

  const categoryLabels: Record<string, string> = { 'takchita': 'تكشيطة', 'caftan': 'قفطان', 'men-suits': 'كستيمات رجالية' };

  const handleCheckout = () => {
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) return;

    const lines = [
      '🛒 *طلب جديد من Bilal Style*',
      '',
      `👤 الاسم: ${customerName}`,
      `📞 الهاتف: ${customerPhone}`,
      `📍 العنوان: ${customerAddress}`,
      `🏙️ المدينة: ${deliveryZone?.name || 'أخرى'}`,
      '',
      '━━━━━━━━━━━━━━━━━━━',
      '📦 *تفاصيل الطلب:*',
      '',
    ];

    cart.forEach((item, i) => {
      const price = item.type === 'sale' ? item.price : item.rentalPrice;
      const total = price * item.quantity;
      lines.push(`${i + 1}. *${item.name}*`);
      lines.push(`   الصنف: ${categoryLabels[item.category] || item.category}`);
      if (item.size) lines.push(`   المقاس: ${item.size}`);
      if (item.color) lines.push(`   اللون: ${item.color}`);
      lines.push(`   النوع: ${item.type === 'sale' ? 'بيع' : 'كراء'}`);
      lines.push(`   الكمية: ${item.quantity} × ${price.toLocaleString()} = ${total.toLocaleString()} درهم`);
      lines.push('');
    });

    lines.push('━━━━━━━━━━━━━━━━━━━');
    lines.push(`💰 المجموع الفرعي: ${cartTotal.toLocaleString()} درهم`);
    lines.push(`🚚 التوصيل: ${isFreeDelivery ? 'مجاني ✅' : `${deliveryFee} درهم`}`);
    if (deliveryZone && !isFreeDelivery) {
      lines.push(`   (التوصيل المجاني فوق ${deliveryZone.freeAbove.toLocaleString()} درهم)`);
    }
    lines.push(`\n✅ *الإجمالي: ${grandTotal.toLocaleString()} درهم*`);

    window.open(`https://wa.me/${storeData.contact.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');

    // Save order locally
    addOrder({
      id: Date.now().toString(),
      orderNumber: `BS-${Date.now().toString(36).toUpperCase()}`,
      customerName,
      customerPhone,
      customerAddress,
      city: deliveryZone?.name || 'أخرى',
      items: cart.map(item => ({ ...item })),
      subtotal: cartTotal,
      deliveryFee: isFreeDelivery ? 0 : deliveryFee,
      total: grandTotal,
      status: 'new',
      notes: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    clearCart();
    setShowCheckout(false);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div className={`fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 bottom-0 z-[85] w-full max-w-md bg-[#0d0d22] border-l border-gold/10 shadow-2xl shadow-black/60 transition-transform duration-500 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gold/10 bg-[#0a0a1a]">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} className="text-gold" />
            <h2 className="text-lg font-bold text-cream">سلة التسوق</h2>
            {cartCount > 0 && (
              <span className="bg-gold text-dark text-xs font-bold px-2.5 py-1 rounded-full">{cartCount}</span>
            )}
          </div>
          <button onClick={onClose} className="text-cream/40 hover:text-cream p-2 rounded-lg hover:bg-cream/5 transition-all">
            <X size={20} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <div className="w-20 h-20 rounded-full bg-gold/5 flex items-center justify-center mb-4">
              <ShoppingBag size={32} className="text-gold/30" />
            </div>
            <p className="text-cream/30 text-lg font-medium mb-2">سلتك فارغة</p>
            <p className="text-cream/15 text-sm text-center">تصفح المنتجات وأضف ما يعجبك إلى السلة</p>
            <button onClick={onClose} className="mt-6 bg-gold/10 text-gold px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-gold/20 transition-all">
              تصفح المنتجات
            </button>
          </div>
        ) : showCheckout ? (
          /* ===== Checkout Form ===== */
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            <button onClick={() => setShowCheckout(false)} className="text-cream/40 hover:text-cream text-sm flex items-center gap-1 transition-colors">
              ← العودة للسلة
            </button>

            <h3 className="text-cream font-bold text-lg">إتمام الطلب</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-cream/50 text-xs mb-2 font-medium">الاسم الكامل *</label>
                <input type="text" required value={customerName} onChange={e => setCustomerName(e.target.value)} className="w-full bg-[#0a0a1a] border border-gold/10 rounded-xl px-4 py-3 text-cream text-sm placeholder:text-cream/15" placeholder="أدخل اسمك" />
              </div>
              <div>
                <label className="block text-cream/50 text-xs mb-2 font-medium">رقم الهاتف *</label>
                <input type="tel" required value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} className="w-full bg-[#0a0a1a] border border-gold/10 rounded-xl px-4 py-3 text-cream text-sm placeholder:text-cream/15" dir="ltr" placeholder="+212 6XX XXX XXX" />
              </div>
              <div>
                <label className="block text-cream/50 text-xs mb-2 font-medium">المدينة *</label>
                <select value={selectedCity} onChange={e => setSelectedCity(e.target.value)} className="w-full bg-[#0a0a1a] border border-gold/10 rounded-xl px-4 py-3 text-cream text-sm">
                  {storeData.settings.delivery.filter(z => z.enabled).map(zone => (
                    <option key={zone.id} value={zone.id}>{zone.name} - {zone.fee} درهم</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-cream/50 text-xs mb-2 font-medium">العنوان الكامل *</label>
                <textarea required value={customerAddress} onChange={e => setCustomerAddress(e.target.value)} rows={2} className="w-full bg-[#0a0a1a] border border-gold/10 rounded-xl px-4 py-3 text-cream text-sm resize-none placeholder:text-cream/15" placeholder="الحي، الشارع، رقم المنزل..." />
              </div>
            </div>

            {/* Delivery info */}
            <div className={`rounded-xl p-4 border ${isFreeDelivery ? 'bg-emerald-500/5 border-emerald-500/15' : 'bg-amber-500/5 border-amber-500/15'}`}>
              <div className="flex items-center gap-2 mb-1">
                <Truck size={14} className={isFreeDelivery ? 'text-emerald-400' : 'text-amber-400'} />
                <span className={`text-xs font-medium ${isFreeDelivery ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {isFreeDelivery ? '🎉 التوصيل مجاني!' : `تكلفة التوصيل: ${deliveryFee} درهم`}
                </span>
              </div>
              {!isFreeDelivery && deliveryZone && (
                <p className="text-cream/25 text-[10px]">التوصيل المجاني للطلبات فوق {deliveryZone.freeAbove.toLocaleString()} درهم</p>
              )}
            </div>

            {/* Summary */}
            <div className="bg-[#0a0a1a] rounded-xl p-4 border border-gold/5 space-y-2.5">
              <div className="flex justify-between text-sm">
                <span className="text-cream/40">المجموع الفرعي</span>
                <span className="text-cream/70">{cartTotal.toLocaleString()} درهم</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-cream/40">التوصيل</span>
                <span className={isFreeDelivery ? 'text-emerald-400' : 'text-cream/70'}>
                  {isFreeDelivery ? 'مجاني' : `${deliveryFee} درهم`}
                </span>
              </div>
              <div className="gold-line" />
              <div className="flex justify-between font-bold">
                <span className="text-cream">الإجمالي</span>
                <span className="text-gold text-lg">{grandTotal.toLocaleString()} درهم</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()}
              className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-lg shadow-green-500/20 disabled:shadow-none"
            >
              <MessageCircle size={22} />
              تأكيد الطلب عبر واتساب
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.map((item, index) => {
                const price = item.type === 'sale' ? item.price : item.rentalPrice;
                return (
                  <div key={index} className="bg-[#0a0a1a] rounded-xl p-4 border border-gold/5 group">
                    <div className="flex gap-3">
                      <div className="w-16 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-gradient-to-br from-gold/10 to-burgundy/10">
                        <img src={item.image} alt="" className="w-full h-full object-cover" onError={e => (e.target as HTMLImageElement).style.display = 'none'} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-cream text-sm font-medium truncate">{item.name}</h4>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold/10 text-gold/70">
                            {item.type === 'sale' ? 'بيع' : 'كراء'}
                          </span>
                          {item.size && <span className="text-cream/20 text-[10px]">| مقاس: {item.size}</span>}
                          {item.color && <span className="text-cream/20 text-[10px]">| {item.color}</span>}
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-1.5">
                            <button onClick={() => updateCartQty(index, item.quantity - 1)} className="w-7 h-7 rounded-lg bg-gold/10 text-gold/60 hover:text-gold hover:bg-gold/20 flex items-center justify-center transition-all">
                              <Minus size={12} />
                            </button>
                            <span className="text-cream text-sm font-medium w-8 text-center">{item.quantity}</span>
                            <button onClick={() => updateCartQty(index, item.quantity + 1)} className="w-7 h-7 rounded-lg bg-gold/10 text-gold/60 hover:text-gold hover:bg-gold/20 flex items-center justify-center transition-all">
                              <Plus size={12} />
                            </button>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-gold font-bold text-sm">{(price * item.quantity).toLocaleString()}</span>
                            <button onClick={() => removeFromCart(index)} className="p-1.5 rounded-lg text-red-400/30 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100">
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="border-t border-gold/10 bg-[#0a0a1a] p-5 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-cream/50 text-sm">المجموع ({cartCount} منتج)</span>
                <span className="text-gold font-bold text-xl">{cartTotal.toLocaleString()} درهم</span>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setShowCheckout(true)} className="flex-1 bg-gradient-to-l from-gold to-gold-dark hover:from-gold-light hover:to-gold text-dark py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-gold/10 transition-all">
                  إتمام الطلب
                </button>
                <button onClick={clearCart} className="px-4 py-3.5 border border-red-500/15 text-red-400/50 rounded-xl hover:bg-red-500/5 hover:text-red-400 transition-all text-xs">
                  تفريغ
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
