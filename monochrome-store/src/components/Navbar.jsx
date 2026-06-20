import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Search, Menu, User, X, Home, LayoutGrid, Tag, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion'; // Ini baris yang tadi gw lupa masukin bre
import { useCart } from '../context/CartContext';
import PromoModal from './PromoModal';
import NotifModal from './NotifModal';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isPromoOpen, setIsPromoOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  
  const { cart, notifications = [], markAllAsRead } = useCart(); 
  const navigate = useNavigate();
  const location = useLocation();

  const totalItems = cart.reduce((total, item) => total + item.qty, 0);
  const unreadNotifCount = notifications.filter(n => !n.isRead).length;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
      setIsMobileMenuOpen(false);
    } else {
      navigate('/');
    }
  };

  const handleKatalogClick = () => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById('koleksi-produk')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById('koleksi-produk')?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const handleOpenNotif = () => {
    setIsNotifOpen(true);
    if (unreadNotifCount > 0) {
      markAllAsRead();
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        isScrolled ? 'bg-background/90 backdrop-blur-md border-b border-border py-3 shadow-sm' : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-2xl font-extrabold tracking-tighter text-primary flex items-center gap-1">
              MONO<span className="text-textMuted">LITH</span>
            </Link>
            
            <div className="hidden lg:flex items-center gap-6 text-sm font-semibold text-textMuted">
              <Link to="/" className="hover:text-primary transition-colors flex items-center gap-2">
                <Home size={16} /> Beranda
              </Link>
              <button onClick={handleKatalogClick} className="hover:text-primary transition-colors flex items-center gap-2">
                <LayoutGrid size={16} /> Katalog
              </button>
              <button onClick={() => setIsPromoOpen(true)} className="hover:text-primary transition-colors flex items-center gap-2">
                <Tag size={16} /> Promo
              </button>
            </div>
          </div>

          <form onSubmit={handleSearch} className="hidden md:flex items-center bg-surface border border-border rounded-full px-4 py-2 w-full max-w-md focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 transition-all">
            <Search size={18} className="text-textMuted" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari produk..." 
              className="bg-transparent border-none outline-none w-full ml-3 text-sm text-textMain placeholder:text-textMuted"
            />
          </form>

          <div className="flex items-center gap-1 sm:gap-3">
            <button onClick={handleOpenNotif} className="relative p-2 text-textMain hover:bg-surface rounded-full transition-colors group">
              <Bell size={20} className="group-hover:text-primary transition-colors" />
              {unreadNotifCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-background text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {unreadNotifCount}
                </span>
              )}
            </button>
            
            <Link to="/profile" className="hidden sm:block p-2 text-textMain hover:bg-surface rounded-full transition-colors">
              <User size={20} />
            </Link>
            
            <div className="w-px h-6 bg-border mx-1 hidden sm:block"></div>

            <Link to="/cart" className="relative p-2 hover:bg-surface rounded-full transition-colors group">
              <ShoppingCart size={22} className="text-textMain group-hover:text-primary transition-colors" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-background text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">{totalItems}</span>
              )}
            </Link>
            
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-textMain hover:bg-surface rounded-full transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-b border-border shadow-lg overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-4">
                <form onSubmit={handleSearch} className="flex items-center bg-surface border border-border rounded-full px-4 py-2 w-full focus-within:border-primary">
                  <Search size={18} className="text-textMuted" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari produk..." 
                    className="bg-transparent border-none outline-none w-full ml-3 text-sm text-textMain"
                  />
                </form>
                
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-left font-semibold text-textMain p-2 hover:bg-surface rounded-lg flex items-center gap-2">
                  <Home size={18} /> Beranda
                </Link>
                <button onClick={handleKatalogClick} className="text-left font-semibold text-textMain p-2 hover:bg-surface rounded-lg flex items-center gap-2">
                  <LayoutGrid size={18} /> Katalog
                </button>
                <button onClick={() => { setIsPromoOpen(true); setIsMobileMenuOpen(false); }} className="text-left font-semibold text-textMain p-2 hover:bg-surface rounded-lg flex items-center gap-2">
                  <Tag size={18} /> Promo
                </button>
                
                <div className="h-px w-full bg-border my-2"></div>
                
                <button onClick={handleOpenNotif} className="text-left font-semibold text-textMain p-2 hover:bg-surface rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-2"><Bell size={20} /> Notifikasi</div>
                  {unreadNotifCount > 0 && <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{unreadNotifCount}</span>}
                </button>
                
                <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="text-left font-semibold text-textMain p-2 hover:bg-surface rounded-lg flex items-center gap-2">
                  <User size={20} /> Akun Saya
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <PromoModal isOpen={isPromoOpen} onClose={() => setIsPromoOpen(false)} />
      <NotifModal isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} notifications={notifications} />
    </>
  );
}