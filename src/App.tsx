import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import ProductDetail from './components/ProductDetail';
import CartDrawer from './components/CartDrawer';
import LockScreen from './components/LockScreen';

function FacebookPixel({ pixelId }: { pixelId: string }) {
  useEffect(() => {
    if (!pixelId || !pixelId.trim()) return;
    const s = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId.trim()}');fbq('track','PageView');`;
    const script = document.createElement('script'); script.innerHTML = s; document.head.appendChild(script);
    const ns = document.createElement('noscript'); const img = document.createElement('img');
    img.height = 1; img.width = 1; img.style.display = 'none';
    img.src = `https://www.facebook.com/tr?id=${pixelId.trim()}&ev=PageView&noscript=1`;
    ns.appendChild(img); document.head.appendChild(ns);
    return () => { try { document.head.removeChild(script); document.head.removeChild(ns); } catch {} };
  }, [pixelId]);
  return null;
}

function AppContent() {
  const [adminOpen, setAdminOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const { storeData, cartCount } = useStore();
  const { isAuthenticated, logout } = useAuth();

  const selectedProduct = selectedProductId ? storeData.products.find(p => p.id === selectedProductId) ?? null : null;

  const openAdmin = () => setAdminOpen(true);
  const closeAdmin = () => { setAdminOpen(false); logout(); };

  return (
    <div className="min-h-screen bg-dark relative">
      <FacebookPixel pixelId={storeData.settings.marketing.facebookPixelId} />
      <Navbar cartCount={cartCount} onCartClick={() => setCartOpen(true)} />

      <main>
        <Hero data={storeData.hero} />
        <Products products={storeData.products} onProductClick={setSelectedProductId} />
        <About data={storeData.about} />
        <Contact data={storeData.contact} socialMedia={storeData.settings.socialMedia} />
      </main>

      <Footer data={storeData} onAdminClick={openAdmin} />

      <a href={`https://wa.me/${storeData.contact.whatsapp}`} target="_blank" rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg shadow-green-500/30 hover:bg-green-600 hover:scale-110 transition-all duration-300 animate-pulse-gold" title="واتساب">
        <MessageCircle size={24} />
      </a>

      {selectedProduct && <ProductDetail product={selectedProduct} contact={storeData.contact} onClose={() => setSelectedProductId(null)} />}
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Lock Screen - shows when admin is requested but not authenticated */}
      {adminOpen && !isAuthenticated && (
        <LockScreen onSuccess={() => {}} />
      )}

      {/* Admin Dashboard - shows only when authenticated */}
      {adminOpen && isAuthenticated && (
        <AdminDashboard onClose={closeAdmin} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </StoreProvider>
  );
}
