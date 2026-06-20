import { createContext, useState, useContext, useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import { products as initialProducts } from '../data/products';

const CartContext = createContext();

// Daftar variasi promo yang akan diacak setiap harinya
const promoList = [
  { code: 'MONOTECH20', type: 'percent', value: 0.20, min: 1000000, title: 'DISKON 20%', desc: 'Untuk pembelian minimal Rp 1.000.000' },
  { code: 'MONO50K', type: 'nominal', value: 50000, min: 500000, title: 'POTONGAN 50RB', desc: 'Potongan langsung Rp 50.000 minimal belanja Rp 500.000' },
  { code: 'LITE10', type: 'percent', value: 0.10, min: 0, title: 'DISKON 10%', desc: 'Diskon 10% tanpa minimal belanja untuk semua item' },
  { code: 'LUXE100', type: 'nominal', value: 100000, min: 2000000, title: 'POTONGAN 100RB', desc: 'Eksklusif! Potongan Rp 100.000 minimal belanja Rp 2.000.000' }
];

export function CartProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('monolith_products');
    if (savedProducts) return JSON.parse(savedProducts);
    localStorage.setItem('monolith_products', JSON.stringify(initialProducts));
    return initialProducts;
  });

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [orders, setOrders] = useState(() => {
    return JSON.parse(localStorage.getItem('monolith_orders')) || [];
  });

  const [notifications, setNotifications] = useState(() => {
    return JSON.parse(localStorage.getItem('monolith_notifications')) || [];
  });

  // DATABASE BARU: Menyimpan promo harian yang sedang aktif
  const [activePromo, setActivePromo] = useState(() => {
    const savedPromo = localStorage.getItem('monolith_active_promo');
    const today = new Date().toLocaleDateString('id-ID');

    if (savedPromo) {
      const parsed = JSON.parse(savedPromo);
      // Jika tanggal di penyimpanan sama dengan hari ini, gunakan promo tersebut
      if (parsed.date === today) return parsed;
    }

    // Jika ganti hari, generate promo baru secara acak
    const randomPromo = promoList[Math.floor(Math.random() * promoList.length)];
    const newActivePromo = { ...randomPromo, date: today };
    localStorage.setItem('monolith_active_promo', JSON.stringify(newActivePromo));
    return newActivePromo;
  });

  const ordersRef = useRef(orders);
  useEffect(() => { ordersRef.current = orders; }, [orders]);

  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('monolith_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('monolith_orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('monolith_notifications', JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem('monolith_active_promo', JSON.stringify(activePromo)); }, [activePromo]);

  // LOGIKA GENERATOR PROMO HARIAN OTOMATIS
  useEffect(() => {
    const today = new Date().toLocaleDateString('id-ID');
    const hasPromoToday = notifications.find(n => n.type === 'promo' && n.date === today);
    
    if (!hasPromoToday) {
      const newPromo = {
        id: `PROMO-${Date.now()}`,
        type: 'promo',
        title: `Promo Hari Ini: ${activePromo.title} 🎉`,
        message: `Gunakan kode ${activePromo.code}. ${activePromo.desc}.`,
        date: today,
        isRead: false,
        timestamp: Date.now()
      };
      setNotifications(prev => [newPromo, ...prev]);
    }
  }, [activePromo, notifications]);

  const addNotification = (notif) => {
    setNotifications(prev => [{ ...notif, id: Date.now() + Math.random(), timestamp: Date.now(), isRead: false }, ...prev]);
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  // LOGIKA PENGIRIMAN RANDOM & REAL-TIME
  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      let isUpdated = false;
      const currentOrders = ordersRef.current;
      
      const newOrders = currentOrders.map((order) => {
        if (order.status === 'Diproses' && (now - order.createdAt) > order.packDelay) {
          isUpdated = true;
          toast(`Pesanan ${order.id} sedang dalam perjalanan! 🚚`, { id: `ship-${order.id}`, icon: '📦', style: { background: '#111827', color: '#fff' } });
          
          addNotification({
            type: 'order',
            title: 'Pesanan Dikirim 🚚',
            message: `Pesanan ${order.id} sudah diserahkan ke kurir dan sedang dalam perjalanan ke alamatmu.`,
            date: new Date().toLocaleDateString('id-ID')
          });
          
          return { ...order, status: 'Dikirim', shippedAt: now };
        }
        
        if (order.status === 'Dikirim' && (now - order.shippedAt) > order.shipDelay) {
          isUpdated = true;
          toast.success(`Pesanan ${order.id} telah sampai di tujuan!`, { id: `done-${order.id}`, icon: '🎉', style: { background: '#111827', color: '#fff' } });
          
          addNotification({
            type: 'order',
            title: 'Pesanan Selesai 🎉',
            message: `Pesanan ${order.id} telah diterima dengan baik. Jangan lupa berikan ulasan ya!`,
            date: new Date().toLocaleDateString('id-ID')
          });
          
          return { ...order, status: 'Selesai', completedAt: now };
        }
        return order;
      });

      if (isUpdated) {
        setOrders(newOrders);
      }
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const addToCart = (product) => {
    const liveProduct = products.find(p => p.id === product.id);
    
    if (!liveProduct || liveProduct.stock <= 0) {
      toast.error('Maaf, produk ini sudah habis terjual!', { style: { background: '#111827', color: '#fff' } });
      return;
    }

    let stockLimitReached = false;
    setCart((prevCart) => {
      const existingProduct = prevCart.find(item => item.id === product.id);
      if (existingProduct) {
        if (existingProduct.qty >= liveProduct.stock) {
          stockLimitReached = true;
          return prevCart;
        }
        return prevCart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
    
    if (stockLimitReached) {
      toast.error(`Gagal! Batas maksimal pembelian produk ini hanya ${liveProduct.stock} pcs.`, { style: { background: '#111827', color: '#fff' } });
    } else {
      toast.success(`Berhasil menambahkan ${product.name}`, { style: { borderRadius: '12px', background: '#111827', color: '#fff', padding: '16px' } });
    }
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
    toast.error('Produk dihapus dari keranjang', { style: { background: '#111827', color: '#fff' } });
  };

  const updateQty = (productId, action) => {
    const liveProduct = products.find(p => p.id === productId);
    setCart(prevCart => prevCart.map(item => {
      if (item.id === productId) {
        if (action === 'increase') {
          if (item.qty >= liveProduct.stock) {
            toast.error(`Stok tidak mencukupi! Sisa stok saat ini: ${liveProduct.stock} pcs.`, { style: { background: '#111827', color: '#fff' } });
            return item;
          }
          return { ...item, qty: item.qty + 1 };
        }
        if (action === 'decrease' && item.qty > 1) return { ...item, qty: item.qty - 1 };
      }
      return item;
    }));
  };

  const checkoutOrder = (newOrder) => {
    setProducts((prevProducts) => 
      prevProducts.map((p) => {
        const cartItem = newOrder.items.find(item => item.id === p.id);
        if (cartItem) return { ...p, stock: p.stock - cartItem.qty };
        return p;
      })
    );

    const orderWithDelays = {
      ...newOrder,
      createdAt: Date.now(),
      packDelay: Math.floor(Math.random() * (45000 - 20000 + 1) + 20000), 
      shipDelay: Math.floor(Math.random() * (60000 - 30000 + 1) + 30000), 
      shippedAt: null,
      completedAt: null
    };

    setOrders(prevOrders => [orderWithDelays, ...prevOrders]);
    setCart([]); 
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ 
      products, 
      cart, 
      orders,
      notifications,
      activePromo, // Expose promo yang aktif saat ini agar bisa dibaca file lain
      addToCart, 
      removeFromCart, 
      updateQty, 
      clearCart, 
      checkoutOrder,
      markAllAsRead
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);