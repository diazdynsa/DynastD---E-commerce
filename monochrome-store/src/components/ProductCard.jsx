import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart(); 

  return (
    <div className="bg-white border border-border rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group relative">
      
      {/* Gambar dikunci di aspect-square biar seragam ukurannya */}
      <Link to={`/product/${product.id}`} className="aspect-square overflow-hidden bg-surface relative block border-b border-border/50">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </Link>
      
      <div className="p-4 sm:p-6 flex flex-col flex-grow justify-between gap-3 sm:gap-4 bg-gradient-to-b from-white to-surface/30">
        <div>
          <p className="text-[10px] sm:text-xs font-bold text-textMuted mb-1 sm:mb-2 uppercase tracking-widest">{product.category}</p>
          <Link to={`/product/${product.id}`}>
            {/* line-clamp-2 mencegah judul panjang merusak tinggi kartu */}
            <h3 className="text-base sm:text-lg font-bold text-primary leading-snug group-hover:text-textMuted transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
        </div>
        
        <div className="flex items-center justify-between mt-auto pt-3 sm:pt-4 border-t border-border/50">
          <span className="font-extrabold text-base sm:text-lg">Rp {product.price.toLocaleString('id-ID')}</span>
          
          <button 
            onClick={() => addToCart(product)}
            className="bg-primary text-background p-2.5 sm:p-3 rounded-full hover:bg-textMain hover:scale-110 active:scale-95 transition-all shadow-md z-10"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}