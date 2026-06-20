import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, ArrowLeft, ShieldCheck, Truck, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

// Fungsi untuk membuat ulasan fiktif agar halaman tidak kosong
const generateDummyReviews = (productId) => {
  const names = ['Budi Santoso', 'Rina Amelia', 'Reza Rahadian', 'Siska Kohl', 'Andi Wijaya', 'Dimas Pratama'];
  const comments = [
    'Barang mantap, pengiriman super cepat! Recommended seller.',
    'Kualitas sesuai harga, build quality nya dapet banget kerasa premium.',
    'Paking aman sentosa. Barang berfungsi dengan baik tanpa cacat.',
    'Desainnya minimalis banget, cocok buat setup meja kerja gw.',
    'Jujur ini worth it banget sih, nggak nyesel belinya.',
    'Sesuai ekspektasi. Materialnya bagus dan kerasa kokoh.'
  ];
  
  const numReviews = Math.floor(Math.random() * 3) + 2; // Menghasilkan 2 sampai 4 ulasan acak
  const dummyReviews = [];
  
  for(let i = 0; i < numReviews; i++) {
    dummyReviews.push({
      id: `dummy-${productId}-${i}`,
      name: names[Math.floor(Math.random() * names.length)],
      rating: Math.floor(Math.random() * 2) + 4, // Rating antara 4 atau 5
      comment: comments[Math.floor(Math.random() * comments.length)],
      date: 'Bulan lalu'
    });
  }
  return dummyReviews;
};

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { products, addToCart } = useCart(); 
  
  // Ambil data user dari database lokal untuk mendapatkan nama akun
  const [userData] = useState(() => {
    const saved = localStorage.getItem('monolith_user');
    return saved ? JSON.parse(saved) : { name: 'User Monolith' };
  });
  
  const [reviews, setReviews] = useState(() => {
    const savedReviews = localStorage.getItem(`monolith_reviews_${id}`);
    if (savedReviews) {
      const parsed = JSON.parse(savedReviews);
      if (parsed.length > 0) return parsed;
    }
    // Jika belum ada ulasan sama sekali, gunakan ulasan dummy
    return generateDummyReviews(id);
  });

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    localStorage.setItem(`monolith_reviews_${id}`, JSON.stringify(reviews));
  }, [reviews, id]);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="pt-32 px-6 text-center h-[70vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4">Produk tidak ditemukan</h1>
        <button onClick={() => navigate(-1)} className="text-textMuted hover:text-primary underline flex items-center gap-2">
          <ArrowLeft size={16} /> Kembali
        </button>
      </div>
    );
  }

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1) 
    : 0;

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      toast.error('Komentar tidak boleh kosong!', { style: { background: '#111827', color: '#fff' }});
      return;
    }

    const newReview = {
      id: Date.now(),
      name: userData.name, // Menggunakan nama asli dari profil otomatis
      rating: rating,
      comment: comment,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    };

    setReviews([newReview, ...reviews]);
    setComment('');
    setRating(5);
    toast.success('Ulasan berhasil ditambahkan!', { style: { background: '#111827', color: '#fff' }});
  };

  return (
    <div className="pt-28 pb-16 px-6 max-w-7xl mx-auto">
      
      <button 
        onClick={() => navigate(-1)} 
        className="inline-flex items-center gap-2 text-textMuted hover:text-primary mb-8 transition-colors"
      >
        <ArrowLeft size={18} />
        <span className="font-medium">Kembali</span>
      </button>

      {/* Bagian Detail Produk */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mb-20">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-[2rem] overflow-hidden border border-border aspect-square md:aspect-auto md:h-[600px] flex items-center justify-center p-8 will-change-transform relative"
        >
          <div className="absolute top-6 left-6 bg-surface border border-border px-4 py-2 rounded-full text-sm font-bold text-textMain z-10 shadow-sm">
            Stok: {product.stock > 0 ? <span className="text-primary">{product.stock} pcs</span> : <span className="text-red-500">Habis</span>}
          </div>

          <img 
            src={product.image} 
            alt={product.name} 
            loading="lazy" 
            className="w-full h-full object-contain mix-blend-multiply drop-shadow-2xl hover:scale-105 transition-transform duration-500"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col justify-center will-change-transform"
        >
          <div className="flex items-center gap-4 mb-3">
            <p className="text-sm font-bold text-textMuted uppercase tracking-widest">{product.category}</p>
            {reviews.length > 0 && (
              <div className="flex items-center gap-1 text-sm font-bold bg-yellow-50 text-yellow-600 px-2 py-1 rounded-md">
                <Star size={14} fill="currentColor" /> {averageRating} ({reviews.length} Ulasan)
              </div>
            )}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary mb-6 leading-tight">
            {product.name}
          </h1>
          
          <div className="text-3xl font-extrabold mb-8 pb-8 border-b border-border">
            Rp {product.price.toLocaleString('id-ID')}
          </div>

          <p className="text-lg text-textMuted leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="flex items-center gap-3 text-sm font-medium text-textMain bg-surface p-4 rounded-xl border border-border/50">
              <ShieldCheck className="text-primary" size={20} />
              Garansi Resmi 1 Tahun
            </div>
            <div className="flex items-center gap-3 text-sm font-medium text-textMain bg-surface p-4 rounded-xl border border-border/50">
              <Truck className="text-primary" size={20} />
              Gratis Ongkir se-Indonesia
            </div>
          </div>

          <button 
            onClick={() => addToCart(product)}
            disabled={product.stock <= 0}
            className={`w-full py-5 rounded-full font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 shadow-xl ${product.stock > 0 ? 'bg-primary text-background hover:bg-textMain shadow-primary/20' : 'bg-surface text-textMuted cursor-not-allowed shadow-none border border-border'}`}
          >
            <ShoppingCart size={22} />
            {product.stock > 0 ? 'Masukkan Keranjang' : 'Stok Habis'}
          </button>
        </motion.div>
      </div>

      {/* Bagian Penilaian dan Komentar */}
      <div className="border-t border-border pt-16">
        <h2 className="text-3xl font-extrabold mb-10 flex items-center gap-3">
          Ulasan Pembeli 
          <span className="text-lg font-medium text-textMuted bg-surface px-3 py-1 rounded-full border border-border">{reviews.length}</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Form Tulis Ulasan */}
          <div className="lg:col-span-1">
            <div className="bg-surface rounded-[2rem] p-8 border border-border sticky top-28">
              <h3 className="text-xl font-bold mb-2">Tulis Ulasanmu</h3>
              <p className="text-xs text-textMuted mb-6 flex items-center gap-1">
                Mengulas sebagai <span className="font-bold text-primary">{userData.name}</span>
              </p>
              
              <form onSubmit={handleSubmitReview} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-textMuted mb-2">Penilaian</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button 
                        key={star} 
                        type="button" 
                        onClick={() => setRating(star)}
                        className={`transition-colors hover:scale-110 active:scale-95 ${rating >= star ? 'text-yellow-400' : 'text-border'}`}
                      >
                        <Star size={28} fill={rating >= star ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-textMuted mb-2">Komentar</label>
                  <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows="4" placeholder="Bagaimana kualitas barang ini?" className="w-full bg-white border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"></textarea>
                </div>
                <button type="submit" className="w-full bg-primary text-background py-3 rounded-xl font-bold hover:bg-textMain transition-colors">
                  Kirim Ulasan
                </button>
              </form>
            </div>
          </div>

          {/* Daftar Komentar */}
          <div className="lg:col-span-2 space-y-6">
            {reviews.map((rev) => (
              <div key={rev.id} className="bg-white p-6 md:p-8 rounded-[2rem] border border-border shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary text-background rounded-full flex items-center justify-center font-bold text-lg">
                      {rev.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-bold text-primary">{rev.name}</h4>
                      <p className="text-xs text-textMuted">{rev.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill={i < rev.rating ? 'currentColor' : 'none'} className={i >= rev.rating ? 'text-border' : ''} />
                    ))}
                  </div>
                </div>
                <p className="text-textMain leading-relaxed">{rev.comment}</p>
              </div>
            ))}
          </div>
          
        </div>
      </div>

    </div>
  );
}