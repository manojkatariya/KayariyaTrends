import React, { useRef, useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';

interface VideoProduct {
  id: string;
  videoThumbnail: string;
  productThumbnail: string;
  name: string;
  price: number;
  originalPrice?: number;
}

export function ShopByVideos() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [videoProducts, setVideoProducts] = useState<VideoProduct[]>([
    {
      id: '1',
      videoThumbnail: 'https://picsum.photos/seed/vid1/400/800',
      productThumbnail: 'https://picsum.photos/seed/prod1/100/100',
      name: 'Photographer Board',
      price: 1999.00
    },
    {
      id: '2',
      videoThumbnail: 'https://picsum.photos/seed/vid2/400/800',
      productThumbnail: 'https://picsum.photos/seed/prod2/100/100',
      name: 'Lady Protective Razor Set',
      price: 1999.00,
      originalPrice: 2999.00
    },
    {
      id: '3',
      videoThumbnail: 'https://picsum.photos/seed/vid3/400/800',
      productThumbnail: 'https://picsum.photos/seed/prod3/100/100',
      name: 'The 3p Fulfilled Snowboard',
      price: 2629.95
    },
    {
      id: '4',
      videoThumbnail: 'https://picsum.photos/seed/vid4/400/800',
      productThumbnail: 'https://picsum.photos/seed/prod4/100/100',
      name: 'Bedroom Atmosphere Multifunctional Sp...',
      price: 0.00
    },
    {
      id: '5',
      videoThumbnail: 'https://picsum.photos/seed/vid5/400/800',
      productThumbnail: 'https://picsum.photos/seed/prod5/100/100',
      name: 'Sample Candle',
      price: 499.00
    }
  ]);

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'shopByVideos'), (docSnap) => {
      if (docSnap.exists() && docSnap.data().items) {
        setVideoProducts(docSnap.data().items);
      }
    }, (error) => {
      console.error("Error fetching shop by videos settings:", error);
    });
    
    return () => unsubscribe();
  }, []);

  if (videoProducts.length === 0) return null;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 
            className="text-4xl md:text-5xl text-black mb-3" 
            style={{ fontFamily: '"Cooper Black", "Fraunces", serif', fontWeight: 900 }}
          >
            Shop by Videos
          </h2>
          <p className="text-gray-600 text-lg">
            Discover our latest collection
          </p>
        </div>
        
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-4 pb-8 hide-scrollbar snap-x snap-mandatory items-end h-[600px]"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {videoProducts.map((product, index) => {
            // Make the middle item slightly taller to match the screenshot's staggered look
            const isCenter = index === 2;
            
            return (
              <div 
                key={product.id} 
                className={`flex-none w-[280px] md:w-[300px] snap-center rounded-2xl overflow-hidden relative group cursor-pointer transition-all duration-300 ${isCenter ? 'h-[550px]' : 'h-[500px]'}`}
              >
                {/* Video Thumbnail Background */}
                <img 
                  src={product.videoThumbnail} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gradient Overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Product Info Overlay Card */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm rounded-xl p-2.5 flex items-center gap-3 shadow-lg transform transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                    <img 
                      src={product.productThumbnail} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <div className="flex flex-col overflow-hidden">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-bold text-gray-900">
                        Rs. {product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[10px] text-gray-500 line-through">
                          Rs. {product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
