import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Plus, Minus, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import PaymentModal from '../components/PaymentModal';

export default function Cart() {
  // Tambahkan activePromo untuk ditarik dari Context
  const { cart, removeFromCart, updateQty, checkoutOrder, activePromo } = useCart();
  const navigate = useNavigate();
  
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [isPromoApplied, setIsPromoApplied] = useState(false);

  const subtotal = cart.reduce((total, item) => total + (item.price * item.qty), 0);
  const totalBelanja = subtotal - discountAmount;
  const monoPayBalance = 1500000;

  // Logika validasi promo dinamis
  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === activePromo.code) {
      if (subtotal >= activePromo.min) {
        
        let calculatedDiscount = 0;
        if (activePromo.type === 'percent') {
          calculatedDiscount = subtotal * activePromo.value;
        } else if (activePromo.type === 'nominal') {
          calculatedDiscount = activePromo.value;
        }

        // Cegah diskon melebihi subtotal
        if (calculatedDiscount > subtotal) calculatedDiscount = subtotal;

        setDiscountAmount(calculatedDiscount);
        setIsPromoApplied(true);
        toast.success(`Yeay! ${activePromo.title} berhasil diterapkan.`, {
          icon: '🏷️',
          style: { background: '#111827', color: '#fff' }
        });
      } else {
        toast.error(`Kurang dikit lagi! Minimal belanja Rp ${activePromo.min.toLocaleString('id-ID')} buat promo ini.`, {
          style: { background: '#111827', color: '#fff' }
        });
      }
    } else {
      toast.error('Yah, kode promo tidak valid atau sudah kedaluwarsa.', {
        style: { background: '#111827', color: '#fff' }
      });
    }
  };

  const confirmPayment = (selectedPaymentMethod) => {
    const newOrder = {
      id: `ORD-${Math.floor(Math.random() * 1000000)}`,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      items: cart,
      total: totalBelanja,
      paymentMethod: selectedPaymentMethod,
      status: 'Diproses'
    };

    checkoutOrder(newOrder);

    toast.success(`Pembayaran Rp ${totalBelanja.toLocaleString('id-ID')} Berhasil!`, {
      icon: '🎉',
      style: { background: '#111827', color: '#fff' }
    });
    
    setShowPaymentModal(false);
    navigate('/profile');
  };

  if (cart.length === 0) {
    return (
      <div className="pt-32 px-6 flex flex-col items-center justify-center h-[70vh]">
        <h2 className="text-3xl font-extrabold text-primary mb-4">Keranjang Kosong</h2>
        <p className="text-textMuted mb-8">Belum ada gear yang kamu pilih nih.</p>
        <Link to="/" className="bg-primary text-background px-8 py-3 rounded-full font-bold hover:bg-textMain transition-colors">
          Mulai Belanja
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-16 px-6 max-w-7xl mx-auto relative">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8">Keranjang Belanja</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              key={item.id} 
              className="flex flex-col sm:flex-row items-center gap-6 bg-white p-4 rounded-3xl border border-border shadow-sm"
            >
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-2xl bg-surface" />
              <div className="flex-grow text-center sm:text-left">
                <h3 className="font-bold text-lg text-primary">{item.name}</h3>
                <p className="text-textMuted text-sm">{item.category}</p>
                <p className="font-extrabold mt-2">Rp {item.price.toLocaleString('id-ID')}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-surface rounded-full border border-border">
                  <button onClick={() => updateQty(item.id, 'decrease')} className="p-2 text-textMuted hover:text-primary transition-colors">
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center font-bold text-sm">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 'increase')} className="p-2 text-textMuted hover:text-primary transition-colors">
                    <Plus size={16} />
                  </button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="p-3 text-red-500 bg-red-50 hover:bg-red-100 rounded-full transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-[2rem] border border-border shadow-sm h-fit sticky top-28">
          <h2 className="text-xl font-bold mb-6">Ringkasan Belanja</h2>
          
          <div className="mb-6 border-b border-border pb-6">
            <label className="flex items-center gap-2 text-sm font-bold text-textMain mb-3">
              <Tag size={16} /> Punya Kode Promo?
            </label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Masukkan kode"
                disabled={isPromoApplied}
                className="flex-grow bg-surface border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary uppercase disabled:opacity-50"
              />
              {!isPromoApplied ? (
                <button 
                  onClick={handleApplyPromo}
                  className="bg-primary text-background px-5 rounded-xl text-sm font-bold hover:bg-textMain transition-colors"
                >
                  Terapkan
                </button>
              ) : (
                <button 
                  onClick={() => {
                    setIsPromoApplied(false);
                    setDiscountAmount(0);
                    setPromoInput('');
                  }}
                  className="bg-red-50 text-red-500 px-5 rounded-xl text-sm font-bold hover:bg-red-100 transition-colors"
                >
                  Batal
                </button>
              )}
            </div>
          </div>

          <div className="space-y-4 mb-6 text-sm">
            <div className="flex justify-between">
              <span className="text-textMuted">Total Harga ({cart.length} barang)</span>
              <span className="font-bold">Rp {subtotal.toLocaleString('id-ID')}</span>
            </div>
            {isPromoApplied && (
              <div className="flex justify-between text-green-500">
                <span className="font-medium">Diskon ({activePromo.code})</span>
                <span className="font-bold">- Rp {discountAmount.toLocaleString('id-ID')}</span>
              </div>
            )}
          </div>
          
          <div className="border-t border-border pt-6 mb-8 flex justify-between items-center">
            <span className="font-bold">Total Belanja</span>
            <span className="text-2xl font-extrabold text-primary">Rp {totalBelanja.toLocaleString('id-ID')}</span>
          </div>

          <button 
            onClick={() => setShowPaymentModal(true)}
            className="w-full bg-primary text-background py-4 rounded-full font-bold text-lg hover:bg-textMain transition-all duration-300 shadow-xl shadow-primary/20"
          >
            Lanjut ke Pembayaran
          </button>
          
          <Link to="/" className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-textMuted hover:text-primary transition-colors">
            <ArrowLeft size={16} /> Kembali Belanja
          </Link>
        </div>
      </div>

      <PaymentModal 
        isOpen={showPaymentModal} 
        onClose={() => setShowPaymentModal(false)} 
        totalBelanja={totalBelanja} 
        monoPayBalance={monoPayBalance} 
        onConfirmPayment={confirmPayment} 
      />
    </div>
  );
}