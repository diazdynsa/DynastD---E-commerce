import { X, Ticket, Copy } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';

export default function PromoModal({ isOpen, onClose }) {
  // Mengambil data promo harian yang sedang aktif
  const { activePromo } = useCart();

  if (!isOpen || !activePromo) return null;

  const copyVoucher = (code) => {
    navigator.clipboard.writeText(code);
    toast.success('Kode diskon berhasil disalin!', {
      style: { background: '#111827', color: '#fff' }
    });
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 transition-opacity duration-200 will-change-opacity"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-[2rem] p-6 sm:p-8 w-full max-w-md relative shadow-xl transform transition-transform duration-200 ease-out will-change-transform"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-textMuted hover:text-primary transition-colors"
        >
          <X size={24} />
        </button>

        <div>
          <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
            <Ticket className="text-primary" /> Promo Hari Ini
          </h3>
          <p className="text-textMuted text-sm mb-6">Nikmati penawaran eksklusif dari Monolith.</p>
          
          <div className="bg-primary text-background p-6 rounded-2xl relative overflow-hidden shadow-inner">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            <h4 className="text-3xl font-extrabold mb-1 tracking-tight text-white">{activePromo.title}</h4>
            <p className="text-xs text-gray-400 mb-4 font-medium">{activePromo.desc}</p>
            
            <div className="flex items-center justify-between bg-white/10 p-3 rounded-xl border border-white/5 backdrop-blur-sm">
              <span className="font-mono font-bold tracking-widest text-white">{activePromo.code}</span>
              <button 
                onClick={() => copyVoucher(activePromo.code)}
                className="bg-white text-primary px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-gray-200 active:scale-95 transition-all"
              >
                <Copy size={14} className="inline mr-1" /> Salin
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}