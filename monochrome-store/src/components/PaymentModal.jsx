import { useState, useEffect } from 'react';
import { CreditCard, Smartphone, QrCode, X, CheckCircle2, Wallet, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export default function PaymentModal({ isOpen, onClose, totalBelanja, monoPayBalance, onConfirmPayment }) {
  const [paymentStep, setPaymentStep] = useState('select');
  const [selectedPayment, setSelectedPayment] = useState('');

  // Me-reset state saat modal ditutup
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setPaymentStep('select');
        setSelectedPayment('');
      }, 200);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleProceedToPay = () => {
    if (!selectedPayment) {
      toast.error('Pilih metode pembayaran dulu ya!', {
        style: { background: '#111827', color: '#fff' }
      });
      return;
    }
    
    if (selectedPayment === 'MonoPay' && totalBelanja > monoPayBalance) {
      toast.error('Saldo MonoPay kamu tidak cukup untuk transaksi ini.', {
        style: { background: '#111827', color: '#fff' }
      });
      return;
    }
    
    setPaymentStep('pay');
  };

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 py-10 overflow-y-auto transition-opacity duration-200 will-change-opacity"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-[2rem] w-full max-w-md relative shadow-xl flex flex-col my-auto transform transition-transform duration-200 ease-out will-change-transform"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-textMuted hover:text-primary transition-colors z-10"
        >
          <X size={24} />
        </button>

        <div className="p-8">
          {paymentStep === 'select' ? (
            <>
              <h3 className="text-2xl font-bold mb-2">Pilih Pembayaran</h3>
              <p className="text-textMuted text-sm mb-6">Total tagihan: <span className="font-bold text-primary">Rp {totalBelanja.toLocaleString('id-ID')}</span></p>

              <div className="space-y-3 mb-8">
                <div onClick={() => setSelectedPayment('MonoPay')} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedPayment === 'MonoPay' ? 'border-primary bg-surface' : 'border-border hover:border-textMuted'}`}>
                  <Wallet className={selectedPayment === 'MonoPay' ? 'text-primary' : 'text-textMuted'} />
                  <div className="flex-grow flex justify-between items-center">
                    <div>
                      <h4 className="font-bold">MonoPay</h4>
                      <p className="text-xs text-textMuted">Saldo: Rp {monoPayBalance.toLocaleString('id-ID')}</p>
                    </div>
                    {totalBelanja > monoPayBalance && (
                      <span className="text-[10px] font-bold text-red-500 bg-red-50 px-2 py-1 rounded">Saldo Kurang</span>
                    )}
                  </div>
                </div>

                <div onClick={() => setSelectedPayment('BCA Virtual Account')} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedPayment === 'BCA Virtual Account' ? 'border-primary bg-surface' : 'border-border hover:border-textMuted'}`}>
                  <CreditCard className={selectedPayment === 'BCA Virtual Account' ? 'text-primary' : 'text-textMuted'} />
                  <div>
                    <h4 className="font-bold">BCA Virtual Account</h4>
                    <p className="text-xs text-textMuted">Cek otomatis, bebas biaya admin</p>
                  </div>
                </div>

                <div onClick={() => setSelectedPayment('GoPay')} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedPayment === 'GoPay' ? 'border-primary bg-surface' : 'border-border hover:border-textMuted'}`}>
                  <Smartphone className={selectedPayment === 'GoPay' ? 'text-primary' : 'text-textMuted'} />
                  <div>
                    <h4 className="font-bold">GoPay</h4>
                    <p className="text-xs text-textMuted">Bayar instan pakai aplikasi Gojek</p>
                  </div>
                </div>

                <div onClick={() => setSelectedPayment('QRIS')} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedPayment === 'QRIS' ? 'border-primary bg-surface' : 'border-border hover:border-textMuted'}`}>
                  <QrCode className={selectedPayment === 'QRIS' ? 'text-primary' : 'text-textMuted'} />
                  <div>
                    <h4 className="font-bold">QRIS</h4>
                    <p className="text-xs text-textMuted">Scan dari m-banking atau e-wallet mana saja</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleProceedToPay}
                className="w-full bg-primary text-background py-4 rounded-full font-bold text-lg hover:bg-textMain transition-all shadow-lg"
              >
                Lanjut
              </button>
            </>
          ) : (
            <div className="text-center animate-in fade-in slide-in-from-right-4 duration-300">
              <button onClick={() => setPaymentStep('select')} className="text-textMuted hover:text-primary flex items-center gap-1 mb-6 text-sm font-medium">
                <ArrowLeft size={16} /> Ganti Metode
              </button>
              
              <h3 className="text-xl font-bold mb-2">Selesaikan Pembayaran</h3>
              <p className="text-textMuted text-sm mb-6">Selesaikan dalam <span className="font-bold text-red-500">14:59</span></p>

              <div className="bg-surface border border-border rounded-2xl p-6 mb-8">
                {selectedPayment === 'MonoPay' && (
                  <div className="flex flex-col items-center justify-center py-4">
                    <Wallet size={48} className="text-primary mb-4" />
                    <p className="font-bold mb-2">Konfirmasi MonoPay</p>
                    <div className="w-full bg-white border border-border rounded-xl p-3 mt-2 text-sm text-left">
                      <div className="flex justify-between mb-1">
                        <span className="text-textMuted">Saldo saat ini</span>
                        <span className="font-medium">Rp {monoPayBalance.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between text-red-500 mb-2 border-b border-border pb-2">
                        <span>Pembayaran</span>
                        <span>- Rp {totalBelanja.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between font-bold">
                        <span>Sisa Saldo</span>
                        <span className="text-primary">Rp {(monoPayBalance - totalBelanja).toLocaleString('id-ID')}</span>
                      </div>
                    </div>
                  </div>
                )}

                {selectedPayment === 'QRIS' && (
                  <div className="flex flex-col items-center justify-center">
                    <p className="font-bold mb-4">Scan QRIS di Bawah Ini</p>
                    <div className="bg-white p-3 rounded-xl shadow-sm mb-4">
                      <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=MonolithPay-${totalBelanja}`} alt="QRIS" className="w-48 h-48" />
                    </div>
                    <p className="text-xs text-textMuted">Mendukung semua E-Wallet & M-Banking</p>
                  </div>
                )}

                {selectedPayment === 'BCA Virtual Account' && (
                  <div className="flex flex-col items-center justify-center">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Bank_Central_Asia.svg/1024px-Bank_Central_Asia.svg.png" alt="BCA" className="h-10 object-contain mb-6 opacity-80" />
                    <p className="text-sm text-textMuted mb-2">Nomor Virtual Account</p>
                    <div className="flex items-center gap-3 bg-white px-4 py-3 border border-border rounded-xl w-full justify-center">
                      <span className="font-mono font-extrabold text-xl tracking-widest text-primary">3901 0812 3456 7890</span>
                    </div>
                  </div>
                )}

                {selectedPayment === 'GoPay' && (
                  <div className="flex flex-col items-center justify-center py-4">
                    <div className="w-16 h-16 bg-blue-500 text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-blue-500/30">
                      <Smartphone size={32} />
                    </div>
                    <p className="font-bold mb-2">Buka Aplikasi Gojek</p>
                    <p className="text-sm text-textMuted text-center">Klik tombol di bawah ini untuk membuka aplikasi secara otomatis.</p>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center mb-8 border-t border-border pt-4">
                <span className="text-sm font-medium text-textMuted">Total Tagihan</span>
                <span className="font-extrabold text-xl text-primary">Rp {totalBelanja.toLocaleString('id-ID')}</span>
              </div>

              <button 
                onClick={() => onConfirmPayment(selectedPayment)}
                className="w-full bg-primary text-background py-4 rounded-full font-bold text-lg hover:bg-textMain transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={20} /> Saya Sudah Bayar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}