import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { Sparkles, Home, Smartphone, Baby, Tent } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CollectionItem {
  id: string;
  title: string;
  bgColor: string;
  imageUrl: string;
  linkUrl?: string;
}

export function ShopByCollections() {
  const navigate = useNavigate();
  const [collections, setCollections] = useState<CollectionItem[]>([
    { id: '1', title: 'Fashion & Beauty', bgColor: '#F3A871', imageUrl: '', linkUrl: '' },
    { id: '2', title: 'Home Decor', bgColor: '#A3E075', imageUrl: '', linkUrl: '' },
    { id: '3', title: 'Phone Accessories', bgColor: '#F8D254', imageUrl: '', linkUrl: '' },
    { id: '4', title: 'Baby Accessories', bgColor: '#73D2DE', imageUrl: '', linkUrl: '' },
    { id: '5', title: 'Travel & Outdoor', bgColor: '#F27059', imageUrl: '', linkUrl: '' }
  ]);
  const [title, setTitle] = useState('Shop By Collections');
  const [subtitle, setSubtitle] = useState('Share information about your brand with your customers. Describe a products to your store.');

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'collections'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.items) setCollections(data.items);
        if (data.title) setTitle(data.title);
        if (data.subtitle) setSubtitle(data.subtitle);
      }
    });
    return () => unsubscribe();
  }, []);

  if (collections.length === 0) return null;

  const getDefaultIcon = (index: number) => {
    switch(index % 5) {
      case 0: return <Sparkles size={80} strokeWidth={1.5} />;
      case 1: return <Home size={80} strokeWidth={1.5} />;
      case 2: return <Smartphone size={80} strokeWidth={1.5} />;
      case 3: return <Baby size={80} strokeWidth={1.5} />;
      case 4: return <Tent size={80} strokeWidth={1.5} />;
      default: return <Sparkles size={80} strokeWidth={1.5} />;
    }
  };

  return (
    <section className="py-16 bg-[#F4F4F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>{title}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {collections.map((item, index) => (
            <div 
              key={item.id} 
              onClick={() => {
                if (item.linkUrl) {
                  // If it's an external link, open in new tab, otherwise use navigate
                  if (item.linkUrl.startsWith('http')) {
                    window.open(item.linkUrl, '_blank');
                  } else {
                    navigate(item.linkUrl);
                  }
                } else {
                  // Default to category page
                  navigate(`/category/${encodeURIComponent(item.title)}`);
                }
              }}
              className="border-[3px] border-black rounded-3xl bg-[#F8F8F8] p-2 shadow-[0_8px_15px_rgba(0,0,0,0.1)] hover:shadow-[0_15px_25px_rgba(0,0,0,0.15)] transition-shadow duration-300 cursor-pointer group flex flex-col"
            >
              <div 
                className="w-full aspect-square rounded-2xl flex items-center justify-center p-6 transition-transform duration-300 group-hover:scale-[0.98] border-[3px] border-transparent"
                style={{ backgroundColor: item.bgColor }}
              >
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-contain" />
                ) : (
                  <div className="text-black opacity-80">
                    {getDefaultIcon(index)}
                  </div>
                )}
              </div>
              <div className="px-2 pt-5 pb-3 flex flex-col justify-between flex-grow">
                <h3 className="font-black text-lg leading-tight text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>{item.title}</h3>
                <div className="mt-3 text-gray-900 font-light text-xl group-hover:translate-x-1 transition-transform duration-300">
                  →
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
