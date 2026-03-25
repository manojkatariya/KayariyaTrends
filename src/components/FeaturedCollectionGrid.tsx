import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

interface FeaturedItem {
  id: string;
  title: string;
  imageUrl: string;
  discountBadge: string;
  originalPrice: string;
  currentPrice: string;
  linkUrl?: string;
}

export function FeaturedCollectionGrid() {
  const navigate = useNavigate();
  const [items, setItems] = useState<FeaturedItem[]>([
    { id: '1', title: 'Multicolor Washing Machine Laundry Balls', imageUrl: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&q=80&w=600', discountBadge: '44% OFF', originalPrice: 'Rs. 899.00', currentPrice: 'From Rs. 499.00', linkUrl: '' },
    { id: '2', title: 'FURNITURE MOVING WHEEL CASTERS', imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600', discountBadge: '30% OFF', originalPrice: 'Rs. 1,299.00', currentPrice: 'Rs. 899.00', linkUrl: '' },
    { id: '3', title: 'Winter Spa Gel Socks', imageUrl: 'https://images.unsplash.com/photo-1582966772680-860e372bb558?auto=format&fit=crop&q=80&w=600', discountBadge: '50% OFF', originalPrice: 'Rs. 1,599.00', currentPrice: 'Rs. 799.00', linkUrl: '' },
    { id: '4', title: 'UNSINKABLE TITANIC FIDGET CUM SHOWPIECE', imageUrl: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&q=80&w=600', discountBadge: '35% OFF', originalPrice: 'Rs. 1,999.00', currentPrice: 'Rs. 1,299.00', linkUrl: '' }
  ]);
  const [title, setTitle] = useState('Featured collection');

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'featuredCollection'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.items) setItems(data.items);
        if (data.title) setTitle(data.title);
      }
    });
    return () => unsubscribe();
  }, []);

  if (items.length === 0) return null;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 
          className="text-4xl md:text-5xl font-black mb-10 text-black tracking-tight" 
          style={{ fontFamily: 'Georgia, serif' }}
        >
          {title}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div 
              key={item.id} 
              onClick={() => {
                if (item.linkUrl) {
                  if (item.linkUrl.startsWith('http')) {
                    window.open(item.linkUrl, '_blank');
                  } else {
                    navigate(item.linkUrl);
                  }
                }
              }}
              className="group cursor-pointer flex flex-col rounded-3xl overflow-hidden border-[3px] border-[#F4D054] bg-[#F4D054] shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative bg-white aspect-square overflow-hidden rounded-t-2xl rounded-b-3xl m-1">
                {item.imageUrl ? (
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                )}
                
                {item.discountBadge && (
                  <div className="absolute bottom-3 left-3 bg-black text-[#F4D054] text-xs font-bold px-3 py-1.5 rounded-full tracking-wide">
                    {item.discountBadge}
                  </div>
                )}
              </div>
              
              <div className="p-5 flex flex-col flex-grow justify-between">
                <h3 
                  className="text-black font-black text-[17px] leading-tight mb-4"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {item.title}
                </h3>
                <div className="flex items-center gap-3 flex-wrap">
                  {item.originalPrice && (
                    <span className="text-gray-700 line-through text-sm font-medium">
                      {item.originalPrice}
                    </span>
                  )}
                  <span className="text-black font-medium text-lg">
                    {item.currentPrice}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
