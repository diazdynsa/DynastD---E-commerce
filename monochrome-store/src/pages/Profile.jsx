import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Package, Save, LogOut, Wallet, Ticket, CreditCard, ChevronRight, Settings, ShoppingBag, Truck, Star, MapPin, Copy, Map } from 'lucide-react';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const navigate = useNavigate();
  
  // Ambil data orders, cart, dan activePromo dari Context
  const { orders, cart, activePromo } = useCart();
  
  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem('monolith_user');
    return saved ? JSON.parse(saved) : {
      name: 'Diaz Dynasti',
      email: 'diaz.dynasti@example.com',
      phone: '081234567890',
      address: 'Majalaya, Kabupaten Bandung'
    };
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    localStorage.setItem('monolith_user', JSON.stringify(userData));
    toast.success('Profil berhasil diperbarui!', { style: { background: '#111827', color: '#fff' }});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({ ...prev, [name]: value }));
  };

  const copyVoucher = (code) => {
    navigator.clipboard.writeText(code);
    toast.success('Kode voucher berhasil disalin!', { style: { background: '#111827', color: '#fff' }});
  };

  const OrderStatusItem = ({ icon: Icon, label, count, onClick }) => (
    <div onClick={onClick} className="flex flex-col items-center justify-center p-4 cursor-pointer hover:bg-surface rounded-xl transition-colors relative group">
      <div className="relative mb-2">
        <Icon size={28} className="text-textMain group-hover:text-primary transition-colors" />
        {count > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
            {count}
          </span>
        )}
      </div>
      <span className="text-xs font-medium text-textMuted group-hover:text-textMain transition-colors text-center">{label}</span>
    </div>
  );

  return (
    <div className="pt-28 pb-16 px-4 sm:px-6 max-w-5xl mx-auto min-h-[80vh]">
      <div className="flex flex-col md:flex-row gap-6 md:gap-10">
        
        {/* Sidebar Navigasi Profil */}
        <div className="md:w-1/3">
          <div className="bg-white border border-border rounded-[2rem] p-6 shadow-sm flex items-center gap-4 mb-6 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-r from-surface to-transparent z-0 opacity-50"></div>
             
             <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 bg-primary text-background rounded-full flex items-center justify-center text-2xl font-extrabold flex-shrink-0 shadow-lg border-2 border-white">
               {userData.name.charAt(0)}
             </div>
             <div className="relative z-10 flex-grow">
               <h2 className="text-lg font-bold text-primary truncate max-w-[150px]">{userData.name}</h2>
               <div className="flex items-center gap-2 mt-1">
                 <span className="bg-surface border border-border px-2 py-0.5 rounded text-[10px] font-bold text-textMuted uppercase tracking-wider">Silver Member</span>
               </div>
             </div>
             <button onClick={() => setActiveTab('biodata')} className="relative z-10 p-2 text-textMuted hover:text-primary transition-colors">
               <Settings size={20} />
             </button>
          </div>
            
          <div className="bg-white border border-border rounded-[1.5rem] p-4 shadow-sm mb-6 flex flex-col gap-2">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center justify-between px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'dashboard' ? 'bg-primary text-background' : 'bg-transparent text-textMain hover:bg-surface'}`}
            >
              <div className="flex items-center gap-3"><User size={18} /> Dashboard Akun</div>
              {activeTab === 'dashboard' && <ChevronRight size={16} />}
            </button>
            <button 
              onClick={() => setActiveTab('tracking')}
              className={`flex items-center justify-between px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'tracking' ? 'bg-primary text-background' : 'bg-transparent text-textMain hover:bg-surface'}`}
            >
              <div className="flex items-center gap-3"><Map size={18} /> Lacak Pesanan</div>
              {activeTab === 'tracking' && <ChevronRight size={16} />}
            </button>
            <button 
              onClick={() => setActiveTab('pesanan')}
              className={`flex items-center justify-between px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'pesanan' ? 'bg-primary text-background' : 'bg-transparent text-textMain hover:bg-surface'}`}
            >
              <div className="flex items-center gap-3"><ShoppingBag size={18} /> Riwayat Pesanan</div>
              {activeTab === 'pesanan' && <ChevronRight size={16} />}
            </button>
            <button 
              onClick={() => setActiveTab('voucher')}
              className={`flex items-center justify-between px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'voucher' ? 'bg-primary text-background' : 'bg-transparent text-textMain hover:bg-surface'}`}
            >
              <div className="flex items-center gap-3"><Ticket size={18} /> Voucher Saya</div>
              {activeTab === 'voucher' && <ChevronRight size={16} />}
            </button>
          </div>
          
          <button className="w-full flex items-center justify-center gap-2 px-4 py-4 rounded-xl font-bold text-red-500 bg-red-50 border border-red-100 hover:bg-red-100 transition-colors">
            <LogOut size={18} /> Keluar
          </button>
        </div>

        {/* Area Konten */}
        <div className="md:w-2/3">
          
          {/* Tampilan Dashboard */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="bg-white border border-border rounded-[1.5rem] shadow-sm overflow-hidden">
                <div className="flex justify-between items-center p-4 sm:p-6 border-b border-border">
                  <h3 className="font-bold text-lg">Pesanan Saya</h3>
                  <button onClick={() => setActiveTab('tracking')} className="text-sm text-textMuted hover:text-primary flex items-center gap-1">
                    Lacak Paket <ChevronRight size={16} />
                  </button>
                </div>
                <div className="grid grid-cols-4 divide-x divide-border">
                  <OrderStatusItem icon={CreditCard} label="Belum Bayar" count={cart.length} onClick={() => navigate('/cart')} />
                  <OrderStatusItem icon={Package} label="Dikemas" count={orders.filter(o => o.status === 'Diproses').length} onClick={() => setActiveTab('tracking')} />
                  <OrderStatusItem icon={Truck} label="Dikirim" count={orders.filter(o => o.status === 'Dikirim').length} onClick={() => setActiveTab('tracking')} />
                  <OrderStatusItem icon={Star} label="Penilaian" count={orders.filter(o => o.status === 'Selesai').length} onClick={() => setActiveTab('penilaian')} />
                </div>
              </div>

              <div className="bg-white border border-border rounded-[1.5rem] shadow-sm p-4 sm:p-6">
                <h3 className="font-bold text-lg mb-4">Dompet Saya</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-border rounded-xl p-4 flex flex-col justify-between hover:border-primary transition-colors cursor-pointer group">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-surface p-2 rounded-lg group-hover:bg-primary/10 transition-colors">
                        <Wallet size={20} className="text-primary" />
                      </div>
                      <span className="text-sm font-medium text-textMuted">MonoPay</span>
                    </div>
                    <span className="font-extrabold text-lg">Rp 1.500.000</span>
                  </div>

                  <div onClick={() => setActiveTab('voucher')} className="border border-border rounded-xl p-4 flex flex-col justify-between hover:border-primary transition-colors cursor-pointer group">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-surface p-2 rounded-lg group-hover:bg-primary/10 transition-colors">
                        <Ticket size={20} className="text-primary" />
                      </div>
                      <span className="text-sm font-medium text-textMuted">Voucher Saya</span>
                    </div>
                    <span className="font-extrabold text-lg text-primary">1 Voucher Aktif</span>
                  </div>
                </div>
              </div>

              {/* Banner Promo Dinamis */}
              <div onClick={() => setActiveTab('voucher')} className="bg-gradient-to-r from-primary to-[#2a2a2a] text-background rounded-[1.5rem] p-6 shadow-lg relative overflow-hidden flex items-center justify-between cursor-pointer hover:scale-[1.02] transition-transform">
                 <div className="relative z-10">
                   <h4 className="font-extrabold text-xl mb-1">{activePromo?.title || 'Promo Hari Ini'}</h4>
                   <p className="text-sm text-gray-300">Cek voucher {activePromo?.code} kamu sekarang.</p>
                 </div>
                 <ChevronRight size={24} className="relative z-10" />
                 <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
              </div>
            </div>
          )}

          {/* Tab Tracking Pesanan */}
          {activeTab === 'tracking' && (
            <div className="bg-white border border-border rounded-[2rem] p-6 sm:p-8 shadow-sm min-h-[400px]">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                 <Map className="text-primary" /> Lacak Pesanan
              </h3>
              
              {orders.length === 0 ? (
                <div className="text-center py-20 bg-surface rounded-2xl border border-dashed border-border">
                  <Truck size={48} className="mx-auto text-textMuted mb-4 opacity-50" />
                  <p className="text-textMuted font-medium">Belum ada paket yang sedang dalam perjalanan.</p>
                </div>
              ) : (
                <div className="space-y-8">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-border rounded-2xl p-6 bg-surface/30 shadow-sm">
                      <div className="flex justify-between items-center mb-8 border-b border-border pb-4">
                        <div>
                          <p className="font-bold text-primary">{order.id}</p>
                          <p className="text-xs text-textMuted">{order.items.length} Produk • {order.paymentMethod}</p>
                        </div>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full border ${order.status === 'Selesai' ? 'bg-green-50 text-green-600 border-green-200' : 'bg-white border-border text-textMain'}`}>
                          {order.status}
                        </span>
                      </div>

                      <div className="relative w-full h-3 bg-border rounded-full mb-10 mt-6">
                        <div className={`absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-1000 ease-in-out ${
                          order.status === 'Diproses' ? 'w-1/3' : 
                          order.status === 'Dikirim' ? 'w-2/3' : 
                          'w-full'
                        }`}></div>

                        <div className="absolute top-1/2 left-0 w-4 h-4 -mt-2 -ml-1 bg-white border-4 border-primary rounded-full z-10"></div>
                        <div className={`absolute top-1/2 left-1/3 w-4 h-4 -mt-2 -ml-2 bg-white border-4 rounded-full z-10 transition-colors duration-1000 ${order.status !== 'Diproses' ? 'border-primary' : 'border-border'}`}></div>
                        <div className={`absolute top-1/2 left-2/3 w-4 h-4 -mt-2 -ml-2 bg-white border-4 rounded-full z-10 transition-colors duration-1000 ${order.status === 'Selesai' ? 'border-primary' : 'border-border'}`}></div>
                        <div className={`absolute top-1/2 left-full w-4 h-4 -mt-2 -ml-3 bg-white border-4 rounded-full z-10 transition-colors duration-1000 ${order.status === 'Selesai' ? 'border-primary' : 'border-border'}`}></div>

                        <div className={`absolute top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 bg-white border-2 border-primary rounded-full shadow-lg z-20 transition-all duration-1000 ease-in-out ${
                          order.status === 'Diproses' ? 'left-1/3 -ml-5' : 
                          order.status === 'Dikirim' ? 'left-2/3 -ml-5' : 
                          'left-full -ml-10'
                        }`}>
                          {order.status === 'Selesai' ? <MapPin size={18} className="text-primary" /> : <Truck size={18} className="text-primary" />}
                        </div>
                      </div>

                      <div className="flex justify-between text-xs font-bold text-textMuted relative -mt-4">
                        <div className="w-1/3 text-left">
                          <p className={order.status === 'Diproses' ? 'text-primary' : 'text-textMain'}>Dikemas</p>
                          <p className="font-normal text-[10px] mt-1 pr-4 hidden sm:block">Penjual sedang menyiapkan barang.</p>
                        </div>
                        <div className="w-1/3 text-center">
                          <p className={order.status === 'Dikirim' ? 'text-primary' : order.status === 'Selesai' ? 'text-textMain' : ''}>Dikirim</p>
                          <p className="font-normal text-[10px] mt-1 hidden sm:block">Kurir sedang dalam perjalanan.</p>
                        </div>
                        <div className="w-1/3 text-right">
                          <p className={order.status === 'Selesai' ? 'text-green-600' : ''}>Selesai</p>
                          <p className="font-normal text-[10px] mt-1 pl-4 hidden sm:block">Paket telah diterima.</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab Voucher Dinamis */}
          {activeTab === 'voucher' && (
            <div className="bg-white border border-border rounded-[2rem] p-6 sm:p-8 shadow-sm min-h-[400px]">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                 <Ticket className="text-primary" /> Voucher Saya
              </h3>
              
              <div className="grid grid-cols-1 gap-4">
                {activePromo && (
                  <div className="border border-border rounded-2xl p-0 flex overflow-hidden hover:shadow-md transition-shadow bg-surface/30">
                    <div className="bg-primary text-background p-4 flex flex-col justify-center items-center min-w-[100px] sm:min-w-[120px] border-r border-dashed border-border">
                      <span className="text-2xl font-extrabold text-center leading-tight">
                        {activePromo.type === 'percent' ? `${activePromo.value * 100}%` : `Rp${activePromo.value / 1000}K`}
                      </span>
                      <span className="text-[10px] uppercase tracking-widest mt-1 text-center font-bold">
                        {activePromo.type === 'percent' ? 'Diskon' : 'Potongan'}
                      </span>
                    </div>
                    <div className="p-4 flex-grow flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-textMain mb-1">{activePromo.title}</h4>
                        <p className="text-xs text-textMuted">{activePromo.desc}</p>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-xs font-mono font-bold bg-white px-3 py-1.5 rounded-lg border border-border text-primary">{activePromo.code}</span>
                        <button onClick={() => copyVoucher(activePromo.code)} className="text-primary hover:text-textMain transition-colors flex items-center gap-1 text-sm font-bold bg-surface px-3 py-1.5 rounded-lg">
                          <Copy size={14} /> Salin
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab Pengaturan Biodata */}
          {activeTab === 'biodata' && (
            <div className="bg-white border border-border rounded-[2rem] p-6 sm:p-8 shadow-sm">
              <h3 className="text-2xl font-bold mb-6">Ubah Biodata Diri</h3>
              <form onSubmit={handleSaveProfile} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-textMuted mb-2">Nama Lengkap</label>
                  <input type="text" name="name" value={userData.name} onChange={handleInputChange} className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-textMuted mb-2">Email</label>
                  <input type="email" name="email" value={userData.email} onChange={handleInputChange} className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-textMuted mb-2">Nomor Telepon</label>
                  <input type="tel" name="phone" value={userData.phone} onChange={handleInputChange} className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-textMuted mb-2">Alamat Pengiriman</label>
                  <textarea name="address" value={userData.address} onChange={handleInputChange} rows="3" className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"></textarea>
                </div>
                <button type="submit" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-background px-8 py-4 rounded-xl font-bold hover:bg-textMain transition-colors mt-6 shadow-md">
                  <Save size={18} /> Simpan Perubahan
                </button>
              </form>
            </div>
          )}

          {/* Tab Riwayat Pesanan */}
          {activeTab === 'pesanan' && (
            <div className="bg-white border border-border rounded-[2rem] p-6 sm:p-8 shadow-sm min-h-[400px]">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                 <ShoppingBag className="text-primary" /> Riwayat Pesanan
              </h3>
              {orders.length === 0 ? (
                <div className="text-center py-20 bg-surface rounded-2xl border border-dashed border-border">
                  <Package size={48} className="mx-auto text-textMuted mb-4 opacity-50" />
                  <p className="text-textMuted font-medium">Belum ada pesanan nih.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-border rounded-2xl p-6 hover:shadow-md transition-shadow bg-white">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-border pb-4 mb-4 gap-2">
                        <div>
                          <p className="font-bold text-primary">{order.id}</p>
                          <p className="text-xs text-textMuted">{order.date}</p>
                        </div>
                        <div className="flex items-center gap-2 self-start sm:self-auto">
                          <span className="text-xs font-bold px-3 py-1 rounded-full bg-surface border border-border text-textMain">
                            {order.paymentMethod}
                          </span>
                          <span className="bg-primary text-background text-xs font-bold px-3 py-1 rounded-full">
                            {order.status}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex items-center gap-4 bg-white p-3 rounded-xl border border-transparent transition-colors">
                            <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover bg-surface border border-border" />
                            <div className="flex-grow">
                              <p className="text-sm font-bold text-textMain line-clamp-1">{item.name}</p>
                              <p className="text-xs text-textMuted mt-1">{item.qty} Produk x Rp {item.price.toLocaleString('id-ID')}</p>
                            </div>
                            <p className="text-sm font-bold hidden sm:block">Rp {(item.price * item.qty).toLocaleString('id-ID')}</p>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between items-center mt-6 pt-4 border-t border-border">
                        <span className="text-sm text-textMuted font-medium">Total Pesanan</span>
                        <span className="font-extrabold text-xl text-primary">Rp {order.total.toLocaleString('id-ID')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab Menunggu Penilaian */}
          {activeTab === 'penilaian' && (
            <div className="bg-white border border-border rounded-[2rem] p-6 sm:p-8 shadow-sm min-h-[400px]">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                 <Star className="text-primary" fill="currentColor" /> Menunggu Penilaian
              </h3>
              
              {orders.filter(o => o.status === 'Selesai').length === 0 ? (
                <div className="text-center py-20 bg-surface rounded-2xl border border-dashed border-border">
                  <Star size={48} className="mx-auto text-textMuted mb-4 opacity-50" />
                  <p className="text-textMuted font-medium">Belum ada produk yang selesai untuk dinilai.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.filter(o => o.status === 'Selesai').map((order) => (
                    order.items.map((item) => (
                      <div key={`${order.id}-${item.id}`} className="flex flex-col sm:flex-row items-center justify-between gap-4 border border-border rounded-2xl p-4 bg-surface/30">
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                          <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover border border-border" />
                          <div>
                            <p className="text-sm font-bold text-textMain">{item.name}</p>
                            <p className="text-xs text-textMuted mt-1">Selesai pada: {order.date}</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => navigate(`/product/${item.id}`)}
                          className="w-full sm:w-auto whitespace-nowrap bg-primary text-background px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-textMain transition-all shadow-md"
                        >
                          Beri Ulasan
                        </button>
                      </div>
                    ))
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}