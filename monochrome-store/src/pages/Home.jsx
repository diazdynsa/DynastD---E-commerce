import { useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // Import context
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  
  // Mengambil data produk langsung dari database lokal (Context)
  const { products } = useCart();

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const scrollToProducts = () => {
    const section = document.getElementById('koleksi-produk');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      
      {!searchQuery && (
        <div className="mb-10 sm:mb-16 rounded-3xl sm:rounded-[2.5rem] p-8 sm:p-12 md:p-20 text-center shadow-2xl relative overflow-hidden flex flex-col items-center justify-center min-h-[60vh] border border-border">
          
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1920&q=80')" }}
          ></div>
          
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-[#111827] z-0"></div>
          
          <div className="relative z-10 w-full max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tighter mb-4 sm:mb-6 leading-tight text-white drop-shadow-lg">
              Sempurnakan <br className="hidden sm:block" /> Ruang Kerjamu.
            </h1>
            <p className="text-gray-300 text-sm sm:text-lg md:text-xl mb-8 sm:mb-10 font-medium drop-shadow-md">
              Koleksi periferal dan aksesoris premium. Tingkatkan produktivitas dengan gaya minimalis dan elegan.
            </p>
            
            <button 
              onClick={scrollToProducts}
              className="bg-white text-primary px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-lg hover:bg-gray-200 hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
            >
              Jelajahi Sekarang
            </button>
          </div>
        </div>
      )}

      <div className="mb-10" id="koleksi-produk">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-2 sm:gap-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {searchQuery ? `Hasil untuk "${searchQuery}"` : "Koleksi Pilihan"}
          </h2>
          <span className="text-xs sm:text-sm font-semibold bg-surface px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-border w-fit">
            {filteredProducts.length} Produk
          </span>
        </div>
        
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
            {filteredProducts.map((product) => (
              <div key={product.id} className="h-full">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-[2rem] border border-border">
            <p className="text-textMuted text-lg">Maaf, produk tidak ditemukan.</p>
          </div>
        )}
      </div>
    </div>
  );
}