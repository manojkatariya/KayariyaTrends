import { Product } from '../types';
import { ShoppingCart, Heart, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  key?: string;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative">
      <div className="relative w-full h-80 bg-gray-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-black text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
              New
            </span>
          )}
          {product.originalPrice && (
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
              Sale
            </span>
          )}
        </div>

        {/* Hover Actions */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button className="bg-white text-black p-3 rounded-full shadow-lg hover:bg-black hover:text-white transition-colors" title="Add to Cart">
            <ShoppingCart size={18} />
          </button>
          <button className="bg-white text-black p-3 rounded-full shadow-lg hover:bg-black hover:text-white transition-colors" title="Quick View">
            <Eye size={18} />
          </button>
          <button className="bg-white text-black p-3 rounded-full shadow-lg hover:bg-black hover:text-white transition-colors" title="Add to Wishlist">
            <Heart size={18} />
          </button>
        </div>
      </div>

      <div className="mt-4 flex justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{product.category}</p>
          <h3 className="text-base font-medium text-gray-900">
            <a href="#">
              <span aria-hidden="true" className="absolute inset-0" />
              {product.name}
            </a>
          </h3>
        </div>
        <div className="text-right">
          <p className="text-base font-semibold text-gray-900">₹{product.price.toFixed(2)}</p>
          {product.originalPrice && (
            <p className="text-sm text-gray-500 line-through">₹{product.originalPrice.toFixed(2)}</p>
          )}
        </div>
      </div>
    </div>
  );
}
