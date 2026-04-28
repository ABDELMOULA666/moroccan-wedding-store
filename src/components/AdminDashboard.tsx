import { useState } from 'react';
import {
  X, Save, Plus, Trash2, Edit, ArrowRight, Search,
  LayoutDashboard, ShoppingBag, Image, Info, Phone, Settings,
  RotateCcw, Eye, Star, TrendingUp, Package, DollarSign,
  ChevronLeft, AlertTriangle, Check, PackageCheck, Crown,
  Megaphone, ExternalLink, Code, BarChart3, Zap, Truck,
  ClipboardList, User, MapPin, Clock, MessageSquare, MessageCircle,
  AlertCircle, Lock, KeyRound, ShieldCheck
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { Product, HeroData, AboutData, ContactData, StoreSettings, SocialMediaData, MarketingData, OrderStatus } from '../types';

interface Props {
  onClose: () => void;
}

type Page = 'overview' | 'products' | 'orders' | 'hero' | 'about' | 'contact' | 'marketing' | 'settings';

const emptyProduct: Product = {
  id: '', name: '', category: 'takchita', price: 0, rentalPrice: 0,
  description: '', image: '', available: true, forSale: true, forRent: true,
  sizes: [], colors: [], featured: false,
};

const categoryLabels: Record<string, string> = {
  'takchita': 'تكشيطة', 'caftan': 'قفطان', 'men-suits': 'كستيمات رجالية',
};

const categoryColors: Record<string, string> = {
  'takchita': 'bg-rose-500/15 text-rose-400',
  'caftan': 'bg-emerald-500/15 text-emerald-400',
  'men-suits': 'bg-blue-500/15 text-blue-400',
};

export default function AdminDashboard({ onClose }: Props) {
  const {
    storeData, updateHero, addProduct, updateProduct,
    deleteProduct, updateAbout, updateContact, updateSettings, resetData,
    orders, updateOrderStatus, updateOrderNotes, deleteOrder, clearOrders
  } = useStore();
  const { changePin, authEmail } = useAuth();

  const [page, setPage] = useState<Page>('overview');
  const [notification, setNotification] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Orders state
  const [ordersFilter, setOrdersFilter] = useState<'all' | OrderStatus>('all');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [ordersSearch, setOrdersSearch] = useState('');
  const [orderNotesInput, setOrderNotesInput] = useState('');
  const [deleteOrderConfirm, setDeleteOrderConfirm] = useState<string | null>(null);

  // Forms
  const [heroForm, setHeroForm] = useState<HeroData>({ ...storeData.hero });
  const [aboutForm, setAboutForm] = useState<AboutData>({ ...storeData.about });
  const [contactForm, setContactForm] = useState<ContactData>({ ...storeData.contact });
  const [settingsForm, setSettingsForm] = useState<StoreSettings>({ ...storeData.settings });

  // Products
  const [productView, setProductView] = useState<'list' | 'form'>('list');
  const [editingProduct, setEditingProduct] = useState<Product>({ ...emptyProduct });
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [newColor, setNewColor] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  // Marketing
  const [socialForm, setSocialForm] = useState<SocialMediaData>({ ...storeData.settings.socialMedia });
  const [marketingForm, setMarketingForm] = useState<MarketingData>({ ...storeData.settings.marketing });

  const notify = (msg: string, type: 'success' | 'error' = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const saveHero = () => { updateHero(heroForm); notify('تم حفظ قسم الرئيسية بنجاح'); };
  const saveAbout = () => { updateAbout(aboutForm); notify('تم حفظ قسم "من نحن" بنجاح'); };
  const saveContact = () => { updateContact(contactForm); notify('تم حفظ بيانات التواصل بنجاح'); };
  const saveSettings = () => {
    const newSettings = { ...settingsForm, socialMedia: socialForm, marketing: marketingForm };
    updateSettings(newSettings);
    notify('تم حفظ الإعدادات بنجاح');
  };
  const saveSocial = () => {
    const newSettings = { ...settingsForm, socialMedia: socialForm };
    updateSettings(newSettings);
    notify('تم حفظ روابط التواصل الاجتماعي بنجاح');
  };
  const saveMarketing = () => {
    const newSettings = { ...settingsForm, marketing: marketingForm };
    updateSettings(newSettings);
    notify('تم حفظ إعدادات التسويق بنجاح');
  };

  const startAddProduct = () => {
    setEditingProduct({ ...emptyProduct, id: Date.now().toString() });
    setIsNewProduct(true);
    setProductView('form');
  };

  const startEditProduct = (product: Product) => {
    setEditingProduct({ ...product });
    setIsNewProduct(false);
    setProductView('form');
  };

  const saveProduct = () => {
    if (!editingProduct.name.trim()) { notify('يرجى إدخال اسم المنتج', 'error'); return; }
    if (isNewProduct) { addProduct(editingProduct); notify('تم إضافة المنتج بنجاح'); }
    else { updateProduct(editingProduct); notify('تم تحديث المنتج بنجاح'); }
    setProductView('list');
  };

  const handleDelete = (id: string) => {
    deleteProduct(id);
    setDeleteConfirm(null);
    notify('تم حذف المنتج بنجاح');
  };

  const toggleSize = (size: string) => {
    setEditingProduct(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size) ? prev.sizes.filter(s => s !== size) : [...prev.sizes, size]
    }));
  };

  const addColor = () => {
    if (newColor.trim() && !editingProduct.colors.includes(newColor.trim())) {
      setEditingProduct(prev => ({ ...prev, colors: [...prev.colors, newColor.trim()] }));
      setNewColor('');
    }
  };

  const removeColor = (color: string) => {
    setEditingProduct(prev => ({ ...prev, colors: prev.colors.filter(c => c !== color) }));
  };

  const toggleField = (field: 'forSale' | 'forRent' | 'available' | 'featured') => {
    setEditingProduct(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const addFeature = () => setAboutForm(prev => ({ ...prev, features: [...prev.features, ''] }));
  const updateFeature = (i: number, v: string) => setAboutForm(prev => ({ ...prev, features: prev.features.map((f, idx) => idx === i ? v : f) }));
  const removeFeature = (i: number) => setAboutForm(prev => ({ ...prev, features: prev.features.filter((_, idx) => idx !== i) }));

  const handleReset = () => {
    resetData();
    setConfirmReset(false);
    setHeroForm({ ...storeData.hero });
    setAboutForm({ ...storeData.about });
    setContactForm({ ...storeData.contact });
    setSettingsForm({ ...storeData.settings });
    setSocialForm({ ...storeData.settings.socialMedia });
    setMarketingForm({ ...storeData.settings.marketing });
    notify('تم استعادة جميع البيانات الافتراضية');
  };

  // Computed stats
  const totalProducts = storeData.products.length;
  const takchitaCount = storeData.products.filter(p => p.category === 'takchita').length;
  const caftanCount = storeData.products.filter(p => p.category === 'caftan').length;
  const menSuitsCount = storeData.products.filter(p => p.category === 'men-suits').length;
  const featuredCount = storeData.products.filter(p => p.featured).length;
  const forSaleCount = storeData.products.filter(p => p.forSale).length;
  const forRentCount = storeData.products.filter(p => p.forRent).length;
  const avgPrice = totalProducts > 0 ? Math.round(storeData.products.reduce((a, p) => a + p.price, 0) / totalProducts) : 0;
  const avgRental = totalProducts > 0 ? Math.round(storeData.products.reduce((a, p) => a + p.rentalPrice, 0) / totalProducts) : 0;

  const filteredProducts = storeData.products.filter(p => {
    if (filterCategory !== 'all' && p.category !== filterCategory) return false;
    if (searchQuery && !p.name.includes(searchQuery) && !p.description.includes(searchQuery)) return false;
    return true;
  });

  const navItems: { id: Page; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'نظرة عامة', icon: LayoutDashboard },
    { id: 'products', label: 'المنتجات', icon: ShoppingBag },
    { id: 'orders', label: 'الطلبيات', icon: ClipboardList },
    { id: 'hero', label: 'الرئيسية', icon: Image },
    { id: 'about', label: 'من نحن', icon: Info },
    { id: 'contact', label: 'التواصل', icon: Phone },
    { id: 'marketing', label: 'التسويق', icon: Megaphone },
    { id: 'settings', label: 'الإعدادات', icon: Settings },
  ];

  const inputClass = "w-full bg-[#0c0c20] border border-gold/10 rounded-xl px-4 py-3 text-cream text-sm placeholder:text-cream/15 transition-all focus:border-gold/30 focus:shadow-[0_0_0_3px_rgba(201,169,110,0.08)]";
  const labelClass = "block text-cream/50 mb-2 text-xs font-medium tracking-wide";
  const cardClass = "bg-[#0c0c20] border border-gold/5 rounded-2xl";

  return (
    <div className="fixed inset-0 z-[100] flex">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />

      {/* Notification */}
      {notification && (
        <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-[120] px-6 py-3.5 rounded-2xl shadow-2xl animate-fade-in font-medium text-sm flex items-center gap-3 ${
          notification.type === 'success'
            ? 'bg-emerald-500 text-white shadow-emerald-500/20'
            : 'bg-red-500 text-white shadow-red-500/20'
        }`}>
          {notification.type === 'success' ? <Check size={18} /> : <AlertTriangle size={18} />}
          {notification.msg}
        </div>
      )}

      {/* Dashboard Panel */}
      <div className="relative z-10 flex w-full max-w-[1400px] mx-auto my-2 md:my-4 rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-gold/5 animate-scale-in"
        style={{ maxHeight: 'calc(100vh - 32px)' }}
      >
        {/* ===== SIDEBAR ===== */}
        <aside className={`${sidebarCollapsed ? 'w-20' : 'w-64'} bg-[#08081a] flex flex-col transition-all duration-500 flex-shrink-0 hidden md:flex`}>
          <div className={`p-5 border-b border-gold/5 flex items-center ${sidebarCollapsed ? 'justify-center' : 'gap-3'}`}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center flex-shrink-0">
              <Crown size={20} className="text-dark" />
            </div>
            {!sidebarCollapsed && (
              <div>
                <h2 className="text-gold font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>BILAL STYLE</h2>
                <p className="text-cream/30 text-[10px]">لوحة التحكم</p>
              </div>
            )}
          </div>

          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => { setPage(item.id); setProductView('list'); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                  page === item.id
                    ? 'bg-gold/15 text-gold'
                    : 'text-cream/35 hover:text-cream/60 hover:bg-cream/[0.03]'
                } ${sidebarCollapsed ? 'justify-center' : ''}`}
              >
                <item.icon size={19} className={page === item.id ? 'text-gold' : 'text-cream/25 group-hover:text-cream/50'} />
                {!sidebarCollapsed && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            ))}
          </nav>

          <div className="p-3 border-t border-gold/5 space-y-2">
            {!sidebarCollapsed && (
              <button onClick={() => setConfirmReset(true)} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-cream/25 hover:text-red-400 hover:bg-red-500/5 transition-all text-xs">
                <RotateCcw size={16} /><span>استعادة الافتراضي</span>
              </button>
            )}
            <button onClick={onClose} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-cream/25 hover:text-cream/60 hover:bg-cream/[0.03] transition-all text-xs ${sidebarCollapsed ? 'justify-center' : ''}`}>
              <ChevronLeft size={16} />{!sidebarCollapsed && <span>العودة للمتجر</span>}
            </button>
            <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-cream/20 hover:text-cream/40 hover:bg-cream/[0.03] transition-all text-xs ${sidebarCollapsed ? 'justify-center' : ''}`}>
              {sidebarCollapsed ? <ArrowRight size={16} /> : <ChevronLeft size={16} />}
              {!sidebarCollapsed && <span>طي القائمة</span>}
            </button>
          </div>
        </aside>

        {/* ===== MAIN CONTENT ===== */}
        <main className="flex-1 bg-[#0a0a1e] overflow-y-auto">
          {/* Mobile Header */}
          <div className="md:hidden sticky top-0 z-20 bg-[#0a0a1e]/95 backdrop-blur-md border-b border-gold/5 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Crown size={20} className="text-gold" />
              <span className="text-gold font-bold text-sm">لوحة التحكم</span>
            </div>
            <button onClick={onClose} className="text-cream/40 p-2"><X size={20} /></button>
          </div>

          {/* Mobile Nav */}
          <div className="md:hidden flex gap-1 px-3 py-2 overflow-x-auto border-b border-gold/5">
            {navItems.map(item => (
              <button key={item.id} onClick={() => { setPage(item.id); setProductView('list'); }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${page === item.id ? 'bg-gold/15 text-gold' : 'text-cream/35'}`}>
                <item.icon size={14} />{item.label}
              </button>
            ))}
          </div>

          {/* Page Header */}
          <div className="sticky top-0 md:top-0 z-10 bg-[#0a0a1e]/90 backdrop-blur-md border-b border-gold/5 px-6 md:px-8 py-5">
            <h1 className="text-xl md:text-2xl font-bold text-cream">
              {page === 'overview' && '📊 نظرة عامة'}
              {page === 'products' && (productView === 'form' ? (isNewProduct ? '✨ إضافة منتج جديد' : '✏️ تعديل المنتج') : '🛍️ إدارة المنتجات')}
              {page === 'orders' && (selectedOrderId ? '📋 تفاصيل الطلب' : '📦 إدارة الطلبيات')}
              {page === 'hero' && '🖼️ تعديل القسم الرئيسي'}
              {page === 'about' && 'ℹ️ تعديل قسم "من نحن"'}
              {page === 'contact' && '📞 بيانات التواصل'}
              {page === 'marketing' && '📢 التسويق والإشهار'}
              {page === 'settings' && '⚙️ إعدادات المتجر'}
            </h1>
          </div>

          <div className="p-6 md:p-8">
            {/* ===== OVERVIEW PAGE ===== */}
            {page === 'overview' && (
              <div className="space-y-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'إجمالي المنتجات', value: totalProducts, icon: Package, color: 'from-gold/20 to-gold/5', iconColor: 'text-gold' },
                    { label: 'الطلبيات', value: orders.length, icon: ClipboardList, color: 'from-blue-500/20 to-blue-500/5', iconColor: 'text-blue-400' },
                    { label: 'طلبيات جديدة', value: orders.filter(o => o.status === 'new').length, icon: Star, color: 'from-amber-500/20 to-amber-500/5', iconColor: 'text-amber-400' },
                    { label: 'إجمالي المبيعات', value: `${orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0).toLocaleString()} د`, icon: DollarSign, color: 'from-emerald-500/20 to-emerald-500/5', iconColor: 'text-emerald-400' },
                  ].map((stat) => (
                    <div key={stat.label} className={`${cardClass} p-5`}>
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                        <stat.icon size={18} className={stat.iconColor} />
                      </div>
                      <div className="text-2xl font-bold text-cream">{stat.value}</div>
                      <div className="text-cream/30 text-xs mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className={`${cardClass} p-6`}>
                    <h3 className="text-cream/60 text-sm font-medium mb-6 flex items-center gap-2">
                      <Package size={16} className="text-gold/50" />توزيع المنتجات حسب الصنف
                    </h3>
                    <div className="space-y-5">
                      {[
                        { label: 'تكشيطة', count: takchitaCount, color: 'bg-rose-500', bgColor: 'bg-rose-500/10' },
                        { label: 'قفطان', count: caftanCount, color: 'bg-emerald-500', bgColor: 'bg-emerald-500/10' },
                        { label: 'كستيمات رجالية', count: menSuitsCount, color: 'bg-blue-500', bgColor: 'bg-blue-500/10' },
                      ].map(cat => {
                        const pct = totalProducts > 0 ? (cat.count / totalProducts) * 100 : 0;
                        return (
                          <div key={cat.label}>
                            <div className="flex justify-between text-xs mb-2">
                              <span className="text-cream/50">{cat.label}</span>
                              <span className="text-cream/70 font-bold">{cat.count} منتج</span>
                            </div>
                            <div className={`h-3 rounded-full ${cat.bgColor} overflow-hidden`}>
                              <div className={`h-full rounded-full ${cat.color} transition-all duration-700`} style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className={`${cardClass} p-6`}>
                    <h3 className="text-cream/60 text-sm font-medium mb-6 flex items-center gap-2">
                      <TrendingUp size={16} className="text-gold/50" />إحصائيات سريعة
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { label: 'للبيع', value: forSaleCount, icon: DollarSign, color: 'text-emerald-400' },
                        { label: 'للكراء', value: forRentCount, icon: RotateCcw, color: 'text-blue-400' },
                        { label: 'متوفر', value: storeData.products.filter(p => p.available).length, icon: PackageCheck, color: 'text-gold' },
                        { label: 'أعلى سعر', value: `${Math.max(...storeData.products.map(p => p.price), 0).toLocaleString()} د`, icon: TrendingUp, color: 'text-amber-400' },
                      ].map(item => (
                        <div key={item.label} className="bg-[#0a0a1a] rounded-xl p-4 border border-gold/3">
                          <item.icon size={16} className={`${item.color} mb-2`} />
                          <div className="text-lg font-bold text-cream">{item.value}</div>
                          <div className="text-cream/25 text-[10px]">{item.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={`${cardClass} p-6`}>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-cream/60 text-sm font-medium flex items-center gap-2">
                      <ShoppingBag size={16} className="text-gold/50" />أحدث المنتجات
                    </h3>
                    <button onClick={() => { setPage('products'); setProductView('list'); }} className="text-gold/50 hover:text-gold text-xs flex items-center gap-1 transition-colors">
                      عرض الكل <ArrowRight size={12} />
                    </button>
                  </div>
                  <div className="space-y-3">
                    {storeData.products.slice(0, 5).map(product => (
                      <div key={product.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gold/[0.03] transition-all">
                        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gradient-to-br from-gold/10 to-burgundy/10">
                          <img src={product.image} alt="" className="w-full h-full object-cover" onError={e => (e.target as HTMLImageElement).style.display = 'none'} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-cream/80 text-sm font-medium truncate">{product.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className={`text-[10px] px-2 py-0.5 rounded-full ${categoryColors[product.category]}`}>
                              {categoryLabels[product.category]}
                            </span>
                            <span className="text-gold/40 text-[10px]">{product.price} د</span>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          {product.featured && <Star size={12} className="text-amber-400" fill="currentColor" />}
                          {product.available ? <Eye size={12} className="text-emerald-400/50" /> : <Eye size={12} className="text-red-400/50" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Orders */}
                <div className={`${cardClass} p-6`}>
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-cream/60 text-sm font-medium flex items-center gap-2">
                      <ClipboardList size={16} className="text-gold/50" />أحدث الطلبيات
                    </h3>
                    <button onClick={() => setPage('orders')} className="text-gold/50 hover:text-gold text-xs flex items-center gap-1 transition-colors">
                      عرض الكل <ArrowRight size={12} />
                    </button>
                  </div>
                  {orders.length === 0 ? (
                    <p className="text-cream/15 text-sm text-center py-6">لا توجد طلبيات بعد</p>
                  ) : (
                    <div className="space-y-3">
                      {orders.slice(0, 5).map(order => (
                        <div key={order.id} onClick={() => { setPage('orders'); setTimeout(() => setSelectedOrderId(order.id), 100); }}
                          className="flex items-center gap-4 p-3 rounded-xl hover:bg-gold/[0.03] transition-all cursor-pointer">
                          <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                            <Package size={16} className="text-blue-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-cream/80 text-sm font-medium truncate">{order.customerName}</h4>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-cream/20 text-[10px] font-mono">{order.orderNumber}</span>
                              <span className="text-cream/8">•</span>
                              <span className="text-cream/20 text-[10px]">{order.items.length} منتج</span>
                            </div>
                          </div>
                          <div className="text-left flex-shrink-0">
                            <div className="text-gold/70 text-sm font-bold">{order.total.toLocaleString()} د</div>
                            <div className="text-cream/15 text-[10px]">{new Date(order.createdAt).toLocaleDateString('ar-MA', { month: 'short', day: 'numeric' })}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className={`${cardClass} p-6`}>
                  <h3 className="text-cream/60 text-sm font-medium mb-5 flex items-center gap-2">
                    <Zap size={16} className="text-gold/50" />إجراءات سريعة
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { label: 'إضافة منتج', icon: Plus, action: () => { setPage('products'); startAddProduct(); }, color: 'bg-gold/10 text-gold hover:bg-gold/20' },
                      { label: 'التسويق والإشهار', icon: Megaphone, action: () => setPage('marketing'), color: 'bg-purple-500/10 text-purple-400 hover:bg-purple-500/20' },
                      { label: 'بيانات التواصل', icon: Phone, action: () => setPage('contact'), color: 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20' },
                      { label: 'الإعدادات', icon: Settings, action: () => setPage('settings'), color: 'bg-blue-500/10 text-blue-400 hover:bg-blue-500/20' },
                    ].map(btn => (
                      <button key={btn.label} onClick={btn.action} className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all ${btn.color}`}>
                        <btn.icon size={20} /><span className="text-xs font-medium">{btn.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ===== PRODUCTS PAGE ===== */}
            {page === 'products' && productView === 'list' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-cream/20" />
                    <input type="text" placeholder="بحث عن منتج..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className={`${inputClass} pr-11`} />
                  </div>
                  <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} className={`${inputClass} w-auto sm:w-44`}>
                    <option value="all">كل الأصناف</option>
                    <option value="takchita">تكشيطة</option>
                    <option value="caftan">قفطان</option>
                    <option value="men-suits">كستيمات رجالية</option>
                  </select>
                  <button onClick={startAddProduct} className="flex items-center justify-center gap-2 bg-gradient-to-l from-gold to-gold-dark hover:from-gold-light hover:to-gold text-dark px-6 py-3 rounded-xl font-bold transition-all text-sm shadow-lg shadow-gold/10">
                    <Plus size={16} />إضافة منتج
                  </button>
                </div>
                <div className="text-cream/25 text-xs">عرض {filteredProducts.length} من {totalProducts} منتج</div>
                <div className="space-y-2">
                  <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 text-cream/25 text-xs font-medium border-b border-gold/5">
                    <div className="col-span-5">المنتج</div>
                    <div className="col-span-2">الصنف</div>
                    <div className="col-span-2">السعر</div>
                    <div className="col-span-1">الحالة</div>
                    <div className="col-span-2 text-left">إجراءات</div>
                  </div>
                  {filteredProducts.length === 0 ? (
                    <div className="text-center py-16">
                      <Package size={48} className="text-cream/10 mx-auto mb-4" />
                      <p className="text-cream/25">لا توجد منتجات مطابقة</p>
                    </div>
                  ) : (
                    filteredProducts.map(product => (
                      <div key={product.id} className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center p-4 rounded-xl hover:bg-gold/[0.03] border border-transparent hover:border-gold/5 transition-all">
                        <div className="md:col-span-5 flex items-center gap-3">
                          <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-br from-gold/10 to-burgundy/10 border border-gold/5">
                            <img src={product.image} alt="" className="w-full h-full object-cover" onError={e => (e.target as HTMLImageElement).style.display = 'none'} />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-cream/90 text-sm font-medium truncate flex items-center gap-2">
                              {product.name}
                              {product.featured && <Star size={11} className="text-amber-400 flex-shrink-0" fill="currentColor" />}
                            </h4>
                            <p className="text-cream/20 text-[11px] truncate mt-0.5">{product.description.slice(0, 50)}...</p>
                          </div>
                        </div>
                        <div className="md:col-span-2">
                          <span className={`text-[11px] px-2.5 py-1 rounded-full font-medium ${categoryColors[product.category]}`}>
                            {categoryLabels[product.category]}
                          </span>
                        </div>
                        <div className="md:col-span-2 flex items-center gap-2">
                          {product.forSale && <span className="text-gold/60 text-xs font-medium">{product.price.toLocaleString()} د</span>}
                          {product.forRent && <span className="text-cream/25 text-[10px]">| كراء: {product.rentalPrice.toLocaleString()}</span>}
                        </div>
                        <div className="md:col-span-1">
                          {product.available ? (
                            <span className="text-[10px] px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400">متوفر</span>
                          ) : (
                            <span className="text-[10px] px-2 py-1 rounded-full bg-red-500/10 text-red-400">غير متوفر</span>
                          )}
                        </div>
                        <div className="md:col-span-2 flex gap-2 md:justify-end">
                          <button onClick={() => startEditProduct(product)} className="p-2.5 rounded-lg bg-gold/5 text-gold/50 hover:text-gold hover:bg-gold/15 transition-all">
                            <Edit size={14} />
                          </button>
                          {deleteConfirm === product.id ? (
                            <div className="flex gap-1">
                              <button onClick={() => handleDelete(product.id)} className="p-2.5 rounded-lg bg-red-500/20 text-red-400 text-[10px] font-bold">نعم</button>
                              <button onClick={() => setDeleteConfirm(null)} className="p-2.5 rounded-lg bg-cream/5 text-cream/40 text-[10px]">لا</button>
                            </div>
                          ) : (
                            <button onClick={() => setDeleteConfirm(product.id)} className="p-2.5 rounded-lg bg-red-500/5 text-red-400/40 hover:text-red-400 hover:bg-red-500/15 transition-all">
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* ===== PRODUCT FORM ===== */}
            {page === 'products' && productView === 'form' && (
              <div className="space-y-6">
                <button onClick={() => setProductView('list')} className="flex items-center gap-2 text-cream/30 hover:text-cream/60 transition-colors text-sm">
                  <ArrowRight size={14} />العودة لقائمة المنتجات
                </button>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-5">
                    <div className={`${cardClass} p-6 space-y-5`}>
                      <h3 className="text-cream/70 text-sm font-medium pb-3 border-b border-gold/5">المعلومات الأساسية</h3>
                      <div>
                        <label className={labelClass}>اسم المنتج *</label>
                        <input type="text" value={editingProduct.name} onChange={e => setEditingProduct(p => ({ ...p, name: e.target.value }))} className={inputClass} placeholder="مثال: تكشيطة ملكية ذهبية" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className={labelClass}>الصنف</label>
                          <select value={editingProduct.category} onChange={e => setEditingProduct(p => ({ ...p, category: e.target.value as Product['category'] }))} className={inputClass}>
                            <option value="takchita">تكشيطة</option>
                            <option value="caftan">قفطان</option>
                            <option value="men-suits">كستيمات رجالية</option>
                          </select>
                        </div>
                        <div>
                          <label className={labelClass}>رابط الصورة</label>
                          <input type="text" value={editingProduct.image} onChange={e => setEditingProduct(p => ({ ...p, image: e.target.value }))} className={inputClass} dir="ltr" placeholder="/images/product.jpg" />
                        </div>
                      </div>
                      <div>
                        <label className={labelClass}>الوصف</label>
                        <textarea value={editingProduct.description} onChange={e => setEditingProduct(p => ({ ...p, description: e.target.value }))} rows={4} className={`${inputClass} resize-none`} placeholder="وصف المنتج بالتفصيل..." />
                      </div>
                    </div>
                    <div className={`${cardClass} p-6 space-y-5`}>
                      <h3 className="text-cream/70 text-sm font-medium pb-3 border-b border-gold/5">الأسعار</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className={labelClass}>سعر البيع (درهم)</label>
                          <input type="number" value={editingProduct.price || ''} onChange={e => setEditingProduct(p => ({ ...p, price: Number(e.target.value) }))} className={inputClass} placeholder="0" />
                        </div>
                        <div>
                          <label className={labelClass}>سعر الكراء (درهم)</label>
                          <input type="number" value={editingProduct.rentalPrice || ''} onChange={e => setEditingProduct(p => ({ ...p, rentalPrice: Number(e.target.value) }))} className={inputClass} placeholder="0" />
                        </div>
                      </div>
                    </div>
                    <div className={`${cardClass} p-6 space-y-5`}>
                      <h3 className="text-cream/70 text-sm font-medium pb-3 border-b border-gold/5">المقاسات والألوان</h3>
                      <div>
                        <label className={labelClass}>المقاسات المتوفرة</label>
                        <div className="flex flex-wrap gap-2">
                          {['S', 'M', 'L', 'XL', 'XXL', 'XXXL'].map(size => (
                            <button key={size} type="button" onClick={() => toggleSize(size)} className={`px-4 py-2.5 rounded-xl text-xs font-medium transition-all duration-300 ${
                              editingProduct.sizes.includes(size) ? 'bg-gold text-dark shadow-md shadow-gold/10' : 'bg-[#0c0c20] border border-gold/10 text-cream/30 hover:border-gold/25'
                            }`}>{size}</button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className={labelClass}>الألوان المتوفرة</label>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {editingProduct.colors.map(color => (
                            <span key={color} className="flex items-center gap-1.5 bg-gold/10 text-gold/80 px-3 py-1.5 rounded-full text-xs">
                              {color}
                              <button type="button" onClick={() => removeColor(color)} className="hover:text-red-400 transition-colors font-bold ml-1">×</button>
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <input type="text" value={newColor} onChange={e => setNewColor(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addColor())} className={`flex-1 ${inputClass}`} placeholder="اسم اللون..." />
                          <button type="button" onClick={addColor} className="bg-gold/10 text-gold px-4 py-3 rounded-xl hover:bg-gold/20 transition-all"><Plus size={14} /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className={`${cardClass} p-6 space-y-4`}>
                      <h3 className="text-cream/70 text-sm font-medium pb-3 border-b border-gold/5">خيارات المنتج</h3>
                      {([
                        { field: 'forSale' as const, label: 'متاح للبيع', desc: 'العميل يمكنه شراء المنتج' },
                        { field: 'forRent' as const, label: 'متاح للكراء', desc: 'العميل يمكنه كراء المنتج' },
                        { field: 'available' as const, label: 'متوفر حالياً', desc: 'المنتج متوفر في المخزون' },
                        { field: 'featured' as const, label: 'منتج مميز', desc: 'سيظهر في المقدمة' },
                      ]).map(({ field, label, desc }) => (
                        <div key={field} className="flex items-center justify-between p-3 rounded-xl hover:bg-gold/[0.03] transition-all">
                          <div>
                            <div className="text-cream/70 text-sm">{label}</div>
                            <div className="text-cream/20 text-[10px]">{desc}</div>
                          </div>
                          <button type="button" onClick={() => toggleField(field)} className={`w-12 h-7 rounded-full transition-all relative flex-shrink-0 ${editingProduct[field] ? 'bg-gold shadow-md shadow-gold/20' : 'bg-[#0c0c20] border border-gold/10'}`}>
                            <div className={`absolute top-0.5 w-6 h-6 rounded-full shadow-sm transition-all duration-300 ${editingProduct[field] ? 'right-0.5 bg-dark' : 'left-0.5 bg-cream/20'}`} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className={`${cardClass} p-6`}>
                      <h3 className="text-cream/70 text-sm font-medium pb-3 border-b border-gold/5 mb-4">معاينة الصورة</h3>
                      <div className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-gold/5 to-burgundy/5 border border-gold/5">
                        {editingProduct.image ? (
                          <img src={editingProduct.image} alt="" className="w-full h-full object-cover" onError={e => (e.target as HTMLImageElement).style.display = 'none'} />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center text-cream/10">
                            <Image size={40} /><span className="text-xs mt-2">لا توجد صورة</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      <button onClick={saveProduct} className="flex items-center justify-center gap-2 bg-gradient-to-l from-gold to-gold-dark hover:from-gold-light hover:to-gold text-dark px-6 py-4 rounded-xl font-bold transition-all text-sm shadow-lg shadow-gold/10">
                        <Save size={16} />{isNewProduct ? 'إضافة المنتج' : 'حفظ التعديلات'}
                      </button>
                      <button onClick={() => setProductView('list')} className="px-6 py-3 border border-cream/5 text-cream/30 rounded-xl hover:border-cream/10 hover:text-cream/50 transition-all text-sm">إلغاء</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ===== ORDERS PAGE ===== */}
            {page === 'orders' && (() => {
              const statusLabels: Record<OrderStatus, string> = {
                'new': 'جديد', 'confirmed': 'مؤكد', 'processing': 'قيد التحضير',
                'shipped': 'تم الشحن', 'delivered': 'تم التسليم', 'cancelled': 'ملغي'
              };
              const statusColors: Record<OrderStatus, string> = {
                'new': 'bg-blue-500/15 text-blue-400 border-blue-500/20',
                'confirmed': 'bg-amber-500/15 text-amber-400 border-amber-500/20',
                'processing': 'bg-purple-500/15 text-purple-400 border-purple-500/20',
                'shipped': 'bg-cyan-500/15 text-cyan-400 border-cyan-500/20',
                'delivered': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
                'cancelled': 'bg-red-500/15 text-red-400 border-red-500/20',
              };
              const statusDots: Record<OrderStatus, string> = {
                'new': 'bg-blue-400', 'confirmed': 'bg-amber-400', 'processing': 'bg-purple-400',
                'shipped': 'bg-cyan-400', 'delivered': 'bg-emerald-400', 'cancelled': 'bg-red-400',
              };

              const filteredOrders = orders.filter(o => {
                if (ordersFilter !== 'all' && o.status !== ordersFilter) return false;
                if (ordersSearch) {
                  const q = ordersSearch.toLowerCase();
                  return o.customerName.toLowerCase().includes(q) ||
                    o.customerPhone.includes(q) ||
                    o.orderNumber.toLowerCase().includes(q) ||
                    o.city.includes(q);
                }
                return true;
              });

              const selectedOrder = selectedOrderId ? orders.find(o => o.id === selectedOrderId) : null;
              const ordersByStatus = (s: OrderStatus) => orders.filter(o => o.status === s).length;

              // Detail View
              if (selectedOrder) {
                return (
                  <div className="space-y-6">
                    <button onClick={() => { setSelectedOrderId(null); setOrderNotesInput(''); }} className="flex items-center gap-2 text-cream/30 hover:text-cream/60 transition-colors text-sm">
                      <ArrowRight size={14} />العودة لقائمة الطلبيات
                    </button>

                    {/* Order Header */}
                    <div className={`${cardClass} p-6`}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-gold font-mono font-bold text-sm">{selectedOrder.orderNumber}</span>
                            <span className={`text-[10px] px-2.5 py-1 rounded-full border ${statusColors[selectedOrder.status]}`}>
                              {statusLabels[selectedOrder.status]}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-cream/30 text-xs">
                            <span className="flex items-center gap-1"><Clock size={11} />{new Date(selectedOrder.createdAt).toLocaleDateString('ar-MA', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        </div>
                        <div className="text-left">
                          <div className="text-2xl font-bold text-gold">{selectedOrder.total.toLocaleString()}</div>
                          <div className="text-cream/25 text-[10px]">درهم - الإجمالي</div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Customer & Delivery */}
                      <div className="space-y-6">
                        <div className={`${cardClass} p-5 space-y-4`}>
                          <h4 className="text-cream/60 text-xs font-medium pb-2 border-b border-gold/5 flex items-center gap-2"><User size={13} className="text-gold/40" />معلومات العميل</h4>
                          <div className="space-y-3">
                            <div className="flex items-start gap-3">
                              <User size={14} className="text-cream/20 mt-0.5 flex-shrink-0" />
                              <div><div className="text-cream/20 text-[10px]">الاسم</div><div className="text-cream/80 text-sm font-medium">{selectedOrder.customerName}</div></div>
                            </div>
                            <div className="flex items-start gap-3">
                              <Phone size={14} className="text-cream/20 mt-0.5 flex-shrink-0" />
                              <div><div className="text-cream/20 text-[10px]">الهاتف</div><a href={`tel:${selectedOrder.customerPhone}`} className="text-cream/80 text-sm font-medium hover:text-gold transition-colors" dir="ltr">{selectedOrder.customerPhone}</a></div>
                            </div>
                            <div className="flex items-start gap-3">
                              <MapPin size={14} className="text-cream/20 mt-0.5 flex-shrink-0" />
                              <div><div className="text-cream/20 text-[10px]">المدينة</div><div className="text-cream/80 text-sm">{selectedOrder.city}</div></div>
                            </div>
                            <div className="flex items-start gap-3">
                              <MapPin size={14} className="text-cream/20 mt-0.5 flex-shrink-0" />
                              <div><div className="text-cream/20 text-[10px]">العنوان</div><div className="text-cream/80 text-sm">{selectedOrder.customerAddress}</div></div>
                            </div>
                          </div>
                        </div>

                        {/* Status Management */}
                        <div className={`${cardClass} p-5 space-y-4`}>
                          <h4 className="text-cream/60 text-xs font-medium pb-2 border-b border-gold/5 flex items-center gap-2"><AlertCircle size={13} className="text-gold/40" />تحديث الحالة</h4>
                          <div className="grid grid-cols-2 gap-2">
                            {(Object.keys(statusLabels) as OrderStatus[]).map(s => (
                              <button key={s} onClick={() => { updateOrderStatus(selectedOrder.id, s); notify(`تم تحديث حالة الطلب إلى: ${statusLabels[s]}`); }}
                                className={`py-2.5 px-3 rounded-xl text-xs font-medium transition-all flex items-center gap-2 ${
                                  selectedOrder.status === s
                                    ? `${statusColors[s]} border`
                                    : 'bg-[#0a0a1a] text-cream/25 hover:text-cream/40 border border-transparent hover:border-gold/5'
                                }`}>
                                <span className={`w-2 h-2 rounded-full ${statusDots[s]}`} />
                                {statusLabels[s]}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Notes */}
                        <div className={`${cardClass} p-5 space-y-3`}>
                          <h4 className="text-cream/60 text-xs font-medium pb-2 border-b border-gold/5 flex items-center gap-2"><MessageSquare size={13} className="text-gold/40" />ملاحظات</h4>
                          <textarea value={orderNotesInput || selectedOrder.notes} onChange={e => setOrderNotesInput(e.target.value)}
                            placeholder="أضف ملاحظة على هذا الطلب..." rows={3} className={`${inputClass} resize-none text-xs`} />
                          <button onClick={() => { updateOrderNotes(selectedOrder.id, orderNotesInput || selectedOrder.notes); notify('تم حفظ الملاحظة'); }}
                            className="text-gold/60 hover:text-gold text-xs flex items-center gap-1 transition-colors"><Save size={12} />حفظ الملاحظة</button>
                        </div>
                      </div>

                      {/* Order Items & Summary */}
                      <div className="lg:col-span-2 space-y-6">
                        <div className={`${cardClass} p-5 space-y-3`}>
                          <h4 className="text-cream/60 text-xs font-medium pb-2 border-b border-gold/5">المنتجات المطلوبة ({selectedOrder.items.length})</h4>
                          {selectedOrder.items.map((item, i) => {
                            const price = item.type === 'sale' ? item.price : item.rentalPrice;
                            const total = price * item.quantity;
                            return (
                              <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-[#0a0a1a] border border-gold/3">
                                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gradient-to-br from-gold/10 to-burgundy/10">
                                  <img src={item.image} alt="" className="w-full h-full object-cover" onError={e => (e.target as HTMLImageElement).style.display = 'none'} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h5 className="text-cream/80 text-sm font-medium truncate">{item.name}</h5>
                                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold/10 text-gold/60">{item.type === 'sale' ? 'بيع' : 'كراء'}</span>
                                    {item.size && <span className="text-cream/20 text-[10px]">مقاس: {item.size}</span>}
                                    {item.color && <span className="text-cream/20 text-[10px]">| {item.color}</span>}
                                  </div>
                                </div>
                                <div className="text-left flex-shrink-0">
                                  <div className="text-cream/60 text-xs">{item.quantity} × {price.toLocaleString()}</div>
                                  <div className="text-gold font-bold text-sm">{total.toLocaleString()} د</div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Summary */}
                        <div className={`${cardClass} p-5`}>
                          <h4 className="text-cream/60 text-xs font-medium pb-2 border-b border-gold/5 mb-3">ملخص الفاتورة</h4>
                          <div className="space-y-2.5">
                            <div className="flex justify-between text-sm"><span className="text-cream/30">المجموع الفرعي</span><span className="text-cream/60">{selectedOrder.subtotal.toLocaleString()} د</span></div>
                            <div className="flex justify-between text-sm"><span className="text-cream/30">التوصيل ({selectedOrder.city})</span>
                              <span className={selectedOrder.deliveryFee === 0 ? 'text-emerald-400' : 'text-cream/60'}>
                                {selectedOrder.deliveryFee === 0 ? 'مجاني' : `${selectedOrder.deliveryFee} د`}
                              </span>
                            </div>
                            <div className="gold-line" />
                            <div className="flex justify-between font-bold"><span className="text-cream">الإجمالي</span><span className="text-gold text-lg">{selectedOrder.total.toLocaleString()} د</span></div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap gap-3">
                          <a href={`https://wa.me/${storeData.contact.whatsapp}?text=${encodeURIComponent(`مرحبا ${selectedOrder.customerName}، بخصوص طلبك رقم ${selectedOrder.orderNumber}...`)}`}
                            target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-2 bg-green-500/10 text-green-400 hover:bg-green-500/20 px-5 py-3 rounded-xl text-sm font-medium transition-all border border-green-500/15">
                            <MessageCircle size={15} />تواصل مع العميل
                          </a>
                          <a href={`tel:${selectedOrder.customerPhone}`}
                            className="flex items-center gap-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 px-5 py-3 rounded-xl text-sm font-medium transition-all border border-blue-500/15">
                            <Phone size={15} />اتصل بالعميل
                          </a>
                          {deleteOrderConfirm === selectedOrder.id ? (
                            <div className="flex gap-2">
                              <button onClick={() => { deleteOrder(selectedOrder.id); setDeleteOrderConfirm(null); setSelectedOrderId(null); notify('تم حذف الطلب'); }}
                                className="bg-red-500 text-white px-5 py-3 rounded-xl text-sm font-medium">تأكيد الحذف</button>
                              <button onClick={() => setDeleteOrderConfirm(null)} className="bg-cream/5 text-cream/40 px-5 py-3 rounded-xl text-sm">إلغاء</button>
                            </div>
                          ) : (
                            <button onClick={() => setDeleteOrderConfirm(selectedOrder.id)}
                              className="flex items-center gap-2 bg-red-500/5 text-red-400/40 hover:bg-red-500/10 hover:text-red-400 px-5 py-3 rounded-xl text-sm transition-all">
                              <Trash2 size={15} />حذف الطلب
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              // List View
              return (
                <div className="space-y-6">
                  {/* Stats */}
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                    {[
                      { label: 'الكل', count: orders.length, color: 'text-cream/60' },
                      { label: 'جديد', count: ordersByStatus('new'), color: 'text-blue-400' },
                      { label: 'مؤكد', count: ordersByStatus('confirmed'), color: 'text-amber-400' },
                      { label: 'تحضير', count: ordersByStatus('processing'), color: 'text-purple-400' },
                      { label: 'شحن', count: ordersByStatus('shipped'), color: 'text-cyan-400' },
                      { label: 'تم', count: ordersByStatus('delivered'), color: 'text-emerald-400' },
                    ].map(s => (
                      <button key={s.label} onClick={() => setOrdersFilter(ordersFilter === 'all' ? 'new' : 'all')}
                        className={`${cardClass} p-3 text-center hover:bg-gold/[0.03] transition-all`}>
                        <div className={`text-xl font-bold ${s.color}`}>{s.count}</div>
                        <div className="text-cream/20 text-[10px]">{s.label}</div>
                      </button>
                    ))}
                  </div>

                  {/* Filters */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-cream/20" />
                      <input type="text" placeholder="بحث بالاسم، الهاتف، رقم الطلب..." value={ordersSearch} onChange={e => setOrdersSearch(e.target.value)} className={`${inputClass} pr-11`} />
                    </div>
                    <select value={ordersFilter} onChange={e => setOrdersFilter(e.target.value as 'all' | OrderStatus)} className={`${inputClass} w-auto sm:w-40`}>
                      <option value="all">كل الحالات</option>
                      {(Object.entries(statusLabels) as [OrderStatus, string][]).map(([k, v]) => (
                        <option key={k} value={k}>{v}</option>
                      ))}
                    </select>
                    {orders.length > 0 && (
                      <button onClick={() => { if (confirm('هل تريد حذف جميع الطلبيات؟')) { clearOrders(); notify('تم حذف جميع الطلبيات'); } }}
                        className="px-4 py-3 border border-red-500/10 text-red-400/40 rounded-xl hover:bg-red-500/5 hover:text-red-400 transition-all text-xs flex items-center gap-1.5">
                        <Trash2 size={13} />حذف الكل
                      </button>
                    )}
                  </div>

                  {/* Orders List */}
                  <div className="text-cream/20 text-xs">عرض {filteredOrders.length} من {orders.length} طلب</div>

                  {filteredOrders.length === 0 ? (
                    <div className="text-center py-20">
                      <ClipboardList size={48} className="text-cream/8 mx-auto mb-4" />
                      <p className="text-cream/20 text-lg">لا توجد طلبيات</p>
                      <p className="text-cream/10 text-sm mt-1">ستظهر الطلبيات هنا عند إتمام العملاء لطلباتهم</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredOrders.map(order => {
                        const itemCount = order.items.reduce((s, i) => s + i.quantity, 0);
                        return (
                          <div key={order.id} onClick={() => { setSelectedOrderId(order.id); setOrderNotesInput(''); }}
                            className={`${cardClass} p-4 md:p-5 cursor-pointer hover:bg-gold/[0.03] hover:border-gold/10 transition-all group`}>
                            <div className="flex flex-col md:flex-row md:items-center gap-4">
                              {/* Order Info */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-3 mb-2">
                                  <span className="text-gold font-mono font-bold text-sm">{order.orderNumber}</span>
                                  <span className={`text-[10px] px-2.5 py-1 rounded-full border ${statusColors[order.status]}`}>
                                    {statusLabels[order.status]}
                                  </span>
                                </div>
                                <div className="flex items-center gap-4 text-cream/30 text-xs">
                                  <span className="flex items-center gap-1"><User size={11} />{order.customerName}</span>
                                  <span className="flex items-center gap-1"><Phone size={11} /><span dir="ltr">{order.customerPhone}</span></span>
                                  <span className="flex items-center gap-1"><MapPin size={11} />{order.city}</span>
                                </div>
                                <div className="flex items-center gap-3 mt-2 text-cream/20 text-[11px]">
                                  <span className="flex items-center gap-1"><Clock size={10} />{new Date(order.createdAt).toLocaleDateString('ar-MA', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                                  <span>{itemCount} منتج</span>
                                  {order.notes && <span className="text-amber-400/30 flex items-center gap-1"><MessageSquare size={10} />ملاحظة</span>}
                                </div>
                              </div>

                              {/* Items Preview */}
                              <div className="flex items-center gap-1.5 flex-shrink-0">
                                {order.items.slice(0, 3).map((item, i) => (
                                  <div key={i} className="w-10 h-10 rounded-lg overflow-hidden bg-gradient-to-br from-gold/10 to-burgundy/10 border border-gold/5">
                                    <img src={item.image} alt="" className="w-full h-full object-cover" onError={e => (e.target as HTMLImageElement).style.display = 'none'} />
                                  </div>
                                ))}
                                {order.items.length > 3 && (
                                  <div className="w-10 h-10 rounded-lg bg-cream/5 flex items-center justify-center text-cream/20 text-[10px] font-bold">+{order.items.length - 3}</div>
                                )}
                              </div>

                              {/* Total */}
                              <div className="text-left flex-shrink-0 md:w-28">
                                <div className="text-gold font-bold text-lg">{order.total.toLocaleString()}</div>
                                <div className="text-cream/15 text-[10px]">درهم</div>
                              </div>

                              {/* Arrow */}
                              <ArrowRight size={16} className="text-cream/10 group-hover:text-cream/30 transition-colors flex-shrink-0 hidden md:block" />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* ===== HERO PAGE ===== */}
            {page === 'hero' && (
              <div className="max-w-3xl space-y-6">
                <div className={`${cardClass} p-6 space-y-5`}>
                  <h3 className="text-cream/70 text-sm font-medium pb-3 border-b border-gold/5">محتوى القسم الرئيسي</h3>
                  <div>
                    <label className={labelClass}>العنوان الرئيسي</label>
                    <input type="text" value={heroForm.title} onChange={e => setHeroForm(p => ({ ...p, title: e.target.value }))} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>العنوان الفرعي</label>
                    <input type="text" value={heroForm.subtitle} onChange={e => setHeroForm(p => ({ ...p, subtitle: e.target.value }))} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>الوصف</label>
                    <textarea value={heroForm.description} onChange={e => setHeroForm(p => ({ ...p, description: e.target.value }))} rows={5} className={`${inputClass} resize-none`} />
                  </div>
                </div>
                <div className={`${cardClass} p-6`}>
                  <h3 className="text-cream/70 text-sm font-medium pb-3 border-b border-gold/5 mb-4">معاينة</h3>
                  <div className="bg-gradient-to-br from-burgundy/20 via-dark to-dark rounded-xl p-8 text-center border border-gold/5">
                    <div className="flex items-center justify-center gap-3 mb-4">
                      <div className="w-8 h-px bg-gold/30" /><div className="w-2 h-2 rotate-45 border border-gold/30" /><div className="w-8 h-px bg-gold/30" />
                    </div>
                    <h2 className="text-2xl font-bold text-gradient-gold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{heroForm.title}</h2>
                    <p className="text-cream/70 text-lg mb-3">{heroForm.subtitle}</p>
                    <div className="gold-line w-20 mx-auto mb-3" />
                    <p className="text-cream/40 text-sm max-w-md mx-auto">{heroForm.description}</p>
                  </div>
                </div>
                <button onClick={saveHero} className="flex items-center gap-2 bg-gradient-to-l from-gold to-gold-dark hover:from-gold-light hover:to-gold text-dark px-8 py-3.5 rounded-xl font-bold transition-all text-sm shadow-lg shadow-gold/10">
                  <Save size={16} />حفظ التغييرات
                </button>
              </div>
            )}

            {/* ===== ABOUT PAGE ===== */}
            {page === 'about' && (
              <div className="max-w-3xl space-y-6">
                <div className={`${cardClass} p-6 space-y-5`}>
                  <h3 className="text-cream/70 text-sm font-medium pb-3 border-b border-gold/5">محتوى قسم "من نحن"</h3>
                  <div>
                    <label className={labelClass}>العنوان</label>
                    <input type="text" value={aboutForm.title} onChange={e => setAboutForm(p => ({ ...p, title: e.target.value }))} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>الوصف</label>
                    <textarea value={aboutForm.description} onChange={e => setAboutForm(p => ({ ...p, description: e.target.value }))} rows={5} className={`${inputClass} resize-none`} />
                  </div>
                </div>
                <div className={`${cardClass} p-6 space-y-4`}>
                  <div className="flex items-center justify-between pb-3 border-b border-gold/5">
                    <h3 className="text-cream/70 text-sm font-medium">المميزات</h3>
                    <button onClick={addFeature} className="flex items-center gap-1.5 text-gold/60 hover:text-gold text-xs transition-colors"><Plus size={14} />إضافة</button>
                  </div>
                  {aboutForm.features.map((feature, index) => (
                    <div key={index} className="flex gap-2 group">
                      <div className="w-8 h-8 rounded-lg bg-gold/5 flex items-center justify-center text-gold/40 text-xs flex-shrink-0 mt-0.5">{index + 1}</div>
                      <input type="text" value={feature} onChange={e => updateFeature(index, e.target.value)} className={`flex-1 ${inputClass}`} placeholder={`الميزة ${index + 1}...`} />
                      <button onClick={() => removeFeature(index)} className="p-2 rounded-lg text-red-400/30 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100"><Trash2 size={14} /></button>
                    </div>
                  ))}
                </div>
                <button onClick={saveAbout} className="flex items-center gap-2 bg-gradient-to-l from-gold to-gold-dark hover:from-gold-light hover:to-gold text-dark px-8 py-3.5 rounded-xl font-bold transition-all text-sm shadow-lg shadow-gold/10">
                  <Save size={16} />حفظ التغييرات
                </button>
              </div>
            )}

            {/* ===== CONTACT PAGE ===== */}
            {page === 'contact' && (
              <div className="max-w-3xl space-y-6">
                <div className={`${cardClass} p-6 space-y-5`}>
                  <h3 className="text-cream/70 text-sm font-medium pb-3 border-b border-gold/5">بيانات التواصل الأساسية</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>رقم الهاتف</label>
                      <input type="text" value={contactForm.phone} onChange={e => setContactForm(p => ({ ...p, phone: e.target.value }))} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>البريد الإلكتروني</label>
                      <input type="text" value={contactForm.email} onChange={e => setContactForm(p => ({ ...p, email: e.target.value }))} className={inputClass} dir="ltr" />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>العنوان</label>
                    <input type="text" value={contactForm.address} onChange={e => setContactForm(p => ({ ...p, address: e.target.value }))} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>رقم واتساب (بدون +)</label>
                    <input type="text" value={contactForm.whatsapp} onChange={e => setContactForm(p => ({ ...p, whatsapp: e.target.value }))} className={inputClass} dir="ltr" placeholder="212600000000" />
                  </div>
                </div>
                <button onClick={saveContact} className="flex items-center gap-2 bg-gradient-to-l from-gold to-gold-dark hover:from-gold-light hover:to-gold text-dark px-8 py-3.5 rounded-xl font-bold transition-all text-sm shadow-lg shadow-gold/10">
                  <Save size={16} />حفظ بيانات التواصل
                </button>
              </div>
            )}

            {/* ===== MARKETING PAGE ===== */}
            {page === 'marketing' && (
              <div className="space-y-8">
                {/* Social Media Links */}
                <div className="max-w-3xl">
                  <div className={`${cardClass} p-6 space-y-5`}>
                    <div className="flex items-center gap-3 pb-3 border-b border-gold/5">
                      <div className="w-8 h-8 rounded-lg bg-pink-500/10 flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pink-400">
                          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><circle cx="16" cy="8" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="4"/>
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-cream/80 text-sm font-medium">روابط التواصل الاجتماعي</h3>
                        <p className="text-cream/25 text-[10px]">أضف روابط صفحاتك لاستخدامها في الإشهار والموقع</p>
                      </div>
                    </div>

                    {/* Facebook */}
                    <div>
                      <label className={labelClass}>🔗 رابط صفحة الفيسبوك</label>
                      <input type="text" value={socialForm.facebookUrl} onChange={e => setSocialForm(p => ({ ...p, facebookUrl: e.target.value }))} className={inputClass} dir="ltr" placeholder="https://facebook.com/bilalstyle" />
                      <p className="text-cream/15 text-[10px] mt-1.5">الرابط الكامل لصفحتك على فيسبوك - يُستخدم للإشهار والظهور في الموقع</p>
                    </div>

                    {/* Instagram */}
                    <div>
                      <label className={labelClass}>🔗 رابط حساب الانستغرام</label>
                      <input type="text" value={socialForm.instagramUrl} onChange={e => setSocialForm(p => ({ ...p, instagramUrl: e.target.value }))} className={inputClass} dir="ltr" placeholder="https://instagram.com/bilalstyle" />
                      <p className="text-cream/15 text-[10px] mt-1.5">الرابط الكامل لحسابك على انستغرام - يُستخدم للإشهار والظهور في الموقع</p>
                    </div>

                    {/* TikTok */}
                    <div>
                      <label className={labelClass}>🔗 رابط حساب التيك توك</label>
                      <input type="text" value={socialForm.tiktokUrl} onChange={e => setSocialForm(p => ({ ...p, tiktokUrl: e.target.value }))} className={inputClass} dir="ltr" placeholder="https://tiktok.com/@bilalstyle" />
                      <p className="text-cream/15 text-[10px] mt-1.5">الرابط الكامل لحسابك على تيك توك - يُستخدم للإشهار والظهور في الموقع</p>
                    </div>

                    {/* WhatsApp Catalog */}
                    <div>
                      <label className={labelClass}>🔗 رابط كتالوج واتساب (اختياري)</label>
                      <input type="text" value={socialForm.whatsappCatalogUrl} onChange={e => setSocialForm(p => ({ ...p, whatsappCatalogUrl: e.target.value }))} className={inputClass} dir="ltr" placeholder="https://wa.me/c/212600000000" />
                      <p className="text-cream/15 text-[10px] mt-1.5">رابط كتالوج منتجاتك على واتساب بيزنس (اختياري)</p>
                    </div>

                    {/* Preview */}
                    <div className="bg-[#0a0a1a] rounded-xl p-5 border border-gold/3">
                      <h4 className="text-cream/40 text-xs font-medium mb-4">معاينة الروابط</h4>
                      <div className="space-y-3">
                        {socialForm.facebookUrl && (
                          <a href={socialForm.facebookUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-blue-400/60 hover:text-blue-400 text-xs transition-colors group">
                            <ExternalLink size={12} className="group-hover:translate-x-0.5 transition-transform" />
                            <span dir="ltr" className="truncate">{socialForm.facebookUrl}</span>
                          </a>
                        )}
                        {socialForm.instagramUrl && (
                          <a href={socialForm.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-pink-400/60 hover:text-pink-400 text-xs transition-colors group">
                            <ExternalLink size={12} className="group-hover:translate-x-0.5 transition-transform" />
                            <span dir="ltr" className="truncate">{socialForm.instagramUrl}</span>
                          </a>
                        )}
                        {socialForm.tiktokUrl && (
                          <a href={socialForm.tiktokUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-cream/40 hover:text-cream/60 text-xs transition-colors group">
                            <ExternalLink size={12} className="group-hover:translate-x-0.5 transition-transform" />
                            <span dir="ltr" className="truncate">{socialForm.tiktokUrl}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5">
                    <button onClick={saveSocial} className="flex items-center gap-2 bg-gradient-to-l from-gold to-gold-dark hover:from-gold-light hover:to-gold text-dark px-8 py-3.5 rounded-xl font-bold transition-all text-sm shadow-lg shadow-gold/10">
                      <Save size={16} />حفظ روابط التواصل الاجتماعي
                    </button>
                  </div>
                </div>

                {/* Facebook Pixel & Marketing */}
                <div className="max-w-3xl">
                  <div className={`${cardClass} p-6 space-y-5`}>
                    <div className="flex items-center gap-3 pb-3 border-b border-gold/5">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <Code size={16} className="text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-cream/80 text-sm font-medium">بكسل الفيسبوك (Facebook Pixel)</h3>
                        <p className="text-cream/25 text-[10px]">اربط بكسل فيسبوك لتتبع الزيارات وتحسين إعلاناتك</p>
                      </div>
                    </div>

                    {/* Facebook Pixel ID */}
                    <div>
                      <label className={labelClass}>معرف بكسل فيسبوك (Pixel ID)</label>
                      <input type="text" value={marketingForm.facebookPixelId} onChange={e => setMarketingForm(p => ({ ...p, facebookPixelId: e.target.value }))} className={`${inputClass} font-mono tracking-wider`} dir="ltr" placeholder="مثال: 1234567890123456" />
                      <p className="text-cream/15 text-[10px] mt-1.5 flex items-start gap-1.5">
                        <Code size={10} className="mt-0.5 flex-shrink-0" />
                        <span>تجده في Events Manager → Data Sources → Pixel → رقم الـ Pixel ID. بمجرد إضافته سيتم تتبع جميع زيارات الموقع تلقائياً.</span>
                      </p>
                    </div>

                    {/* How to get Pixel ID */}
                    <div className="bg-blue-500/[0.04] border border-blue-500/10 rounded-xl p-5">
                      <h4 className="text-blue-400/80 text-xs font-bold mb-3 flex items-center gap-2">
                        <BarChart3 size={14} />كيف تحصل على معرف بكسل فيسبوك؟
                      </h4>
                      <ol className="text-cream/35 text-[11px] space-y-2 list-decimal list-inside leading-relaxed">
                        <li>ادخل إلى <span className="text-blue-400/60" dir="ltr">facebook.com/events_manager</span></li>
                        <li>اختر <strong className="text-cream/50">Data Sources</strong> من القائمة الجانبية</li>
                        <li>اضغط على <strong className="text-cream/50">+ Connect Data Sources</strong> → Web → Facebook Pixel</li>
                        <li>أدخل اسم البكسل (مثلاً: Bilal Style Pixel) واضغط Continue</li>
                        <li>انسخ <strong className="text-cream/50">Pixel ID</strong> (رقم طويل) والصقه هنا</li>
                        <li>سيتم تفعيل التتبع تلقائياً على كل صفحات موقعك ✅</li>
                      </ol>
                    </div>

                    {/* Connect with Facebook Page */}
                    <div className="bg-[#0a0a1a] rounded-xl p-5 border border-gold/3">
                      <h4 className="text-cream/40 text-xs font-medium mb-3 flex items-center gap-2">
                        <ExternalLink size={12} />ربط البكسل مع صفحة الفيسبوك
                      </h4>
                      <p className="text-cream/25 text-[11px] leading-relaxed mb-3">
                        لربط البكسل مع صفحتك على فيسبوك:
                      </p>
                      <ol className="text-cream/25 text-[11px] space-y-1.5 list-decimal list-inside leading-relaxed">
                        <li>ادخل إلى <span className="text-blue-400/50">Events Manager</span></li>
                        <li>اختر البكسل الذي أنشأته</li>
                        <li>اضغط على <strong className="text-cream/40">Settings</strong></li>
                        <li>في قسم <strong className="text-cream/40">Connected Assets</strong> أضف صفحتك</li>
                      </ol>
                      {socialForm.facebookUrl && (
                        <a href={socialForm.facebookUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-blue-400/50 hover:text-blue-400 text-xs transition-colors">
                          <ExternalLink size={12} />فتح صفحة الفيسبوك
                        </a>
                      )}
                    </div>
                  </div>

                  {/* TikTok Pixel */}
                  <div className={`${cardClass} p-6 space-y-5 mt-6`}>
                    <div className="flex items-center gap-3 pb-3 border-b border-gold/5">
                      <div className="w-8 h-8 rounded-lg bg-cream/5 flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-cream/60">
                          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.89a8.28 8.28 0 0 0 4.76 1.5v-3.4a4.85 4.85 0 0 1-1-.3z"/>
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-cream/80 text-sm font-medium">بكسل تيك توك (TikTok Pixel)</h3>
                        <p className="text-cream/25 text-[10px]">اربط بكسل تيك توك لتتبع الزيارات من إعلاناتك</p>
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>معرف بكسل تيك توك (Pixel ID)</label>
                      <input type="text" value={marketingForm.tiktokPixelId} onChange={e => setMarketingForm(p => ({ ...p, tiktokPixelId: e.target.value }))} className={`${inputClass} font-mono tracking-wider`} dir="ltr" placeholder="مثال: CXXXXXX1234567890" />
                      <p className="text-cream/15 text-[10px] mt-1.5">تجده في TikTok Ads Manager → Assets → Events → Pixel</p>
                    </div>
                  </div>

                  {/* Google Analytics */}
                  <div className={`${cardClass} p-6 space-y-5 mt-6`}>
                    <div className="flex items-center gap-3 pb-3 border-b border-gold/5">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                        <BarChart3 size={16} className="text-amber-400" />
                      </div>
                      <div>
                        <h3 className="text-cream/80 text-sm font-medium">Google Analytics</h3>
                        <p className="text-cream/25 text-[10px]">تتبع إحصائيات الموقع بالتفصيل (اختياري)</p>
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>معرف التتبع (Measurement ID)</label>
                      <input type="text" value={marketingForm.googleAnalyticsId} onChange={e => setMarketingForm(p => ({ ...p, googleAnalyticsId: e.target.value }))} className={`${inputClass} font-mono tracking-wider`} dir="ltr" placeholder="مثال: G-XXXXXXXXXX" />
                      <p className="text-cream/15 text-[10px] mt-1.5">تجده في Google Analytics → Admin → Data Streams → Measurement ID</p>
                    </div>
                  </div>

                  {/* Status Summary */}
                  <div className={`${cardClass} p-6 mt-6`}>
                    <h4 className="text-cream/50 text-xs font-medium mb-4">حالة ربط الحسابات</h4>
                    <div className="space-y-3">
                      {[
                        { label: 'فيسبوك', url: socialForm.facebookUrl, pixel: marketingForm.facebookPixelId, color: 'blue' },
                        { label: 'انستغرام', url: socialForm.instagramUrl, color: 'pink' },
                        { label: 'تيك توك', url: socialForm.tiktokUrl, pixel: marketingForm.tiktokPixelId, color: 'gray' },
                      ].map(item => (
                        <div key={item.label} className="flex items-center justify-between p-3 rounded-xl bg-[#0a0a1a] border border-gold/3">
                          <span className="text-cream/40 text-xs">{item.label}</span>
                          <div className="flex items-center gap-2">
                            {item.url ? (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400">الرابط ✓</span>
                            ) : (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/10 text-red-400/50">بدون رابط</span>
                            )}
                            {item.pixel !== undefined && (
                              item.pixel ? (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400">البكسل ✓</span>
                              ) : (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400/50">بدون بكسل</span>
                              )
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <button onClick={saveMarketing} className="flex items-center gap-2 bg-gradient-to-l from-gold to-gold-dark hover:from-gold-light hover:to-gold text-dark px-8 py-3.5 rounded-xl font-bold transition-all text-sm shadow-lg shadow-gold/10">
                      <Save size={16} />حفظ إعدادات التسويق
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ===== SETTINGS PAGE ===== */}
            {page === 'settings' && (
              <div className="max-w-3xl space-y-6">
                {/* General Settings */}
                <div className={`${cardClass} p-6 space-y-5`}>
                  <h3 className="text-cream/70 text-sm font-medium pb-3 border-b border-gold/5">إعدادات المتجر العامة</h3>
                  <div>
                    <label className={labelClass}>اسم المتجر</label>
                    <input type="text" value={settingsForm.storeName} onChange={e => setSettingsForm(p => ({ ...p, storeName: e.target.value }))} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>العملة</label>
                    <input type="text" value={settingsForm.currency} onChange={e => setSettingsForm(p => ({ ...p, currency: e.target.value }))} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>رسالة واتساب الافتراضية</label>
                    <textarea value={settingsForm.whatsappMessage} onChange={e => setSettingsForm(p => ({ ...p, whatsappMessage: e.target.value }))} rows={3} className={`${inputClass} resize-none`} />
                  </div>
                </div>

                {/* Delivery Settings */}
                <div className={`${cardClass} p-6 space-y-5`}>
                  <div className="flex items-center gap-3 pb-3 border-b border-gold/5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                      <Truck size={16} className="text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-cream/80 text-sm font-medium">إعدادات التوصيل</h3>
                      <p className="text-cream/25 text-[10px]">حدد تكلفة التوصيل حسب المدينة والحد الأدنى للتوصيل المجاني</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>تكلفة التوصيل الافتراضية (درهم)</label>
                      <input type="number" value={settingsForm.defaultDeliveryFee || ''} onChange={e => setSettingsForm(p => ({ ...p, defaultDeliveryFee: Number(e.target.value) }))} className={inputClass} placeholder="50" />
                    </div>
                    <div>
                      <label className={labelClass}>توصيل مجاني فوق (درهم)</label>
                      <input type="number" value={settingsForm.freeDeliveryAbove || ''} onChange={e => setSettingsForm(p => ({ ...p, freeDeliveryAbove: Number(e.target.value) }))} className={inputClass} placeholder="5000" />
                    </div>
                  </div>

                  {/* Delivery Zones Table */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-cream/50 text-xs font-medium">مناطق التوصيل</label>
                      <button onClick={() => {
                        const newZone = { id: Date.now().toString(), name: '', fee: 50, freeAbove: 5000, enabled: true };
                        setSettingsForm(p => ({ ...p, delivery: [...p.delivery, newZone] }));
                      }} className="flex items-center gap-1 text-gold/60 hover:text-gold text-[11px] transition-colors"><Plus size={12} />إضافة مدينة</button>
                    </div>
                    <div className="space-y-2">
                      {settingsForm.delivery.map((zone, idx) => (
                        <div key={zone.id} className="flex items-center gap-2 p-3 rounded-xl bg-[#0a0a1a] border border-gold/3 group">
                          <button onClick={() => setSettingsForm(p => ({
                            ...p,
                            delivery: p.delivery.map((z, i) => i === idx ? { ...z, enabled: !z.enabled } : z)
                          }))} className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${zone.enabled ? 'bg-emerald-500/15 text-emerald-400' : 'bg-cream/5 text-cream/15'}`}>
                            <Truck size={14} />
                          </button>
                          <input type="text" value={zone.name} onChange={e => setSettingsForm(p => ({
                            ...p,
                            delivery: p.delivery.map((z, i) => i === idx ? { ...z, name: e.target.value } : z)
                          }))} className="flex-1 bg-transparent border-none text-cream text-sm outline-none placeholder:text-cream/15 min-w-0" placeholder="اسم المدينة" />
                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            <span className="text-cream/20 text-[10px]">الرسوم:</span>
                            <input type="number" value={zone.fee || ''} onChange={e => setSettingsForm(p => ({
                              ...p,
                              delivery: p.delivery.map((z, i) => i === idx ? { ...z, fee: Number(e.target.value) } : z)
                            }))} className="w-16 bg-transparent border-b border-gold/10 text-cream/60 text-xs text-center outline-none py-1" />
                          </div>
                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            <span className="text-cream/20 text-[10px]">مجاني &gt;</span>
                            <input type="number" value={zone.freeAbove || ''} onChange={e => setSettingsForm(p => ({
                              ...p,
                              delivery: p.delivery.map((z, i) => i === idx ? { ...z, freeAbove: Number(e.target.value) } : z)
                            }))} className="w-16 bg-transparent border-b border-gold/10 text-cream/60 text-xs text-center outline-none py-1" />
                          </div>
                          <button onClick={() => setSettingsForm(p => ({ ...p, delivery: p.delivery.filter((_, i) => i !== idx) }))}
                            className="p-1.5 rounded-lg text-red-400/20 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100 flex-shrink-0">
                            <Trash2 size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* System Info */}
                <div className={`${cardClass} p-6`}>
                  <h3 className="text-cream/70 text-sm font-medium pb-3 border-b border-gold/5 mb-4">معلومات النظام</h3>
                  <div className="bg-[#0a0a1a] rounded-xl p-4 border border-gold/3">
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div><span className="text-cream/25">الإصدار:</span> <span className="text-cream/50">2.0.0</span></div>
                      <div><span className="text-cream/25">المنتجات:</span> <span className="text-cream/50">{totalProducts}</span></div>
                      <div><span className="text-cream/25">مناطق التوصيل:</span> <span className="text-cream/50">{settingsForm.delivery.filter(z => z.enabled).length}</span></div>
                      <div><span className="text-cream/25">التخزين:</span> <span className="text-cream/50">{(new Blob([localStorage.getItem('bilalStyleStore') || '']).size / 1024).toFixed(1)} KB</span></div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button onClick={saveSettings} className="flex items-center justify-center gap-2 bg-gradient-to-l from-gold to-gold-dark hover:from-gold-light hover:to-gold text-dark px-8 py-3.5 rounded-xl font-bold transition-all text-sm shadow-lg shadow-gold/10">
                    <Save size={16} />حفظ الإعدادات
                  </button>
                </div>

                {/* Security Settings */}
                <SecuritySection />

                <div className="border border-red-500/10 rounded-2xl p-6 bg-red-500/[0.02]">
                  <h3 className="text-red-400/80 text-sm font-medium mb-2 flex items-center gap-2">
                    <AlertTriangle size={16} />منطقة الخطر
                  </h3>
                  <p className="text-cream/25 text-xs mb-4">سيتم استعادة جميع البيانات إلى حالتها الافتراضية. هذا الإجراء لا يمكن التراجع عنه.</p>
                  {confirmReset ? (
                    <div className="flex gap-3">
                      <button onClick={handleReset} className="bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all">نعم، استعادة الافتراضي</button>
                      <button onClick={() => setConfirmReset(false)} className="bg-cream/5 text-cream/40 px-5 py-2.5 rounded-xl text-sm transition-all hover:bg-cream/10">إلغاء</button>
                    </div>
                  ) : (
                    <button onClick={() => setConfirmReset(true)} className="bg-red-500/10 text-red-400/70 hover:bg-red-500/20 hover:text-red-400 px-5 py-2.5 rounded-xl text-sm font-medium transition-all">استعادة جميع البيانات الافتراضية</button>
                  )}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

function SecuritySection() {
  const { changePin, authEmail } = useAuth();
  const [oldPin, setOldPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmNewPin, setConfirmNewPin] = useState('');
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [showForm, setShowForm] = useState(false);

  const handleChangePin = async () => {
    if (newPin.length !== 6 || oldPin.length !== 6) { setMsg({ text: 'الرمز يجب أن يكون 6 أرقام', ok: false }); return; }
    if (newPin !== confirmNewPin) { setMsg({ text: 'الرمز الجديد غير متطابق', ok: false }); return; }
    const ok = await changePin(oldPin, newPin);
    if (ok) {
      setMsg({ text: 'تم تغيير رمز PIN بنجاح ✓', ok: true });
      setOldPin(''); setNewPin(''); setConfirmNewPin(''); setShowForm(false);
    } else {
      setMsg({ text: 'رمز PIN الحالي خاطئ', ok: false });
    }
    setTimeout(() => setMsg(null), 3000);
  };

  return (
    <div className="bg-[#0c0c20] border border-gold/5 rounded-2xl p-6 space-y-4">
      <div className="flex items-center gap-3 pb-3 border-b border-gold/5">
        <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
          <ShieldCheck size={16} className="text-amber-400" />
        </div>
        <div>
          <h3 className="text-cream/80 text-sm font-medium flex items-center gap-2">
            <Lock size={14} />حماية لوحة التحكم
          </h3>
          <p className="text-cream/25 text-[10px]">الرمز مشفر ومحمي - لا يمكن لأحد الوصول بدون الرمز</p>
        </div>
      </div>

      <div className="flex items-center justify-between bg-[#0a0a1a] rounded-xl p-4 border border-gold/3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
            <ShieldCheck size={18} className="text-emerald-400" />
          </div>
          <div>
            <div className="text-cream/70 text-sm font-medium">الحماية مفعّلة</div>
            <div className="text-cream/20 text-[10px]">البريد: {authEmail || 'غير محدد'}</div>
          </div>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-1.5 text-gold/50 hover:text-gold text-xs transition-colors">
          <KeyRound size={12} />{showForm ? 'إلغاء' : 'تغيير الرمز'}
        </button>
      </div>

      {showForm && (
        <div className="space-y-3 pt-2">
          <div>
            <label className="block text-cream/40 text-[10px] mb-1.5">رمز PIN الحالي</label>
            <input type="password" inputMode="numeric" maxLength={6} value={oldPin} onChange={e => setOldPin(e.target.value.replace(/\D/g, ''))}
              className="w-full bg-[#0a0a1a] border border-gold/10 rounded-xl px-4 py-3 text-cream text-sm text-center tracking-[0.3em] font-mono" placeholder="••••••" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-cream/40 text-[10px] mb-1.5">الرمز الجديد</label>
              <input type="password" inputMode="numeric" maxLength={6} value={newPin} onChange={e => setNewPin(e.target.value.replace(/\D/g, ''))}
                className="w-full bg-[#0a0a1a] border border-gold/10 rounded-xl px-4 py-3 text-cream text-sm text-center tracking-[0.3em] font-mono" placeholder="••••••" />
            </div>
            <div>
              <label className="block text-cream/40 text-[10px] mb-1.5">تأكيد الرمز الجديد</label>
              <input type="password" inputMode="numeric" maxLength={6} value={confirmNewPin} onChange={e => setConfirmNewPin(e.target.value.replace(/\D/g, ''))}
                className="w-full bg-[#0a0a1a] border border-gold/10 rounded-xl px-4 py-3 text-cream text-sm text-center tracking-[0.3em] font-mono" placeholder="••••••" />
            </div>
          </div>
          {msg && (
            <p className={`text-xs text-center ${msg.ok ? 'text-emerald-400' : 'text-red-400'}`}>{msg.text}</p>
          )}
          <button onClick={handleChangePin}
            className="w-full bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 py-3 rounded-xl text-sm font-medium transition-all border border-amber-500/15 flex items-center justify-center gap-2">
            <KeyRound size={14} />تغيير رمز PIN
          </button>
        </div>
      )}
    </div>
  );
}
