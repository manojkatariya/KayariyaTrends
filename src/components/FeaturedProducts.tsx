import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Modern Nail Clipper Set',
    price: 697.00,
    originalPrice: 1197.00,
    image: 'https://picsum.photos/seed/nailclipper/400/400'
  },
  {
    id: 2,
    name: '5 in 1 Cloth Hanger',
    price: 799.00,
    originalPrice: 1299.00,
    image: 'https://picsum.photos/seed/hanger/400/400'
  },
  {
    id: 3,
    name: '4-in-1 Travel Dispenser Bottle',
    price: 899.00,
    originalPrice: 1599.00,
    image: 'https://picsum.photos/seed/dispenser/400/400'
  },
  {
    id: 4,
    name: '3D Tooth Brush For Children',
    price: 699.00,
    originalPrice: 999.00,
    image: 'https://picsum.photos/seed/toothbrush/400/400'
  },
  {
    id: 5,
    name: '2-in-1 Floor Cleaner Brush',
    price: 799.00,
    originalPrice: 1299.00,
    image: 'https://picsum.photos/seed/brush/400/400'
  }
];

export function FeaturedProducts() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-12 bg-white relative">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl text-center mb-10 text-black" style={{ fontFamily: '"Cooper Black", "Fraunces", serif', fontWeight: 900 }}>
          Featured Product
        </h2>
        
        <div className="relative group">
          <button 
            onClick={() => scroll('left')}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-md border border-gray-200 text-gray-800 hover:bg-gray-50 focus:outline-none"
          >
            <ChevronLeft size={20} />
          </button>
          
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-6 pb-4 px-4 hide-scrollbar snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {products.map((product) => (
              <div 
                key={product.id} 
                className="flex-none w-[280px] snap-start rounded-2xl overflow-hidden border border-gray-300 shadow-[0_4px_12px_rgba(0,0,0,0.1)] flex flex-col"
              >
                <div className="h-[280px] w-full bg-gray-100 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="bg-[#f4ca4a] p-4 flex-grow flex flex-col justify-between">
                  <h3 
                    className="text-[16px] leading-tight text-gray-900 mb-3"
                    style={{ fontFamily: '"Cooper Black", "Fraunces", serif', fontWeight: 800 }}
                  >
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900 text-[15px]">
                      Rs. {product.price.toFixed(2)}
                    </span>
                    <span className="text-gray-500 line-through text-[13px] font-medium">
                      Rs. {product.originalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => scroll('right')}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-md border border-gray-200 text-gray-800 hover:bg-gray-50 focus:outline-none"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
