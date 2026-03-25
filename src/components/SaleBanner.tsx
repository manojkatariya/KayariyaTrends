import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function SaleBanner() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    subtitle: 'SUMMER SALE',
    title: 'UPTO 50% OFF',
    buttonText: 'SHOP NOW',
    buttonLink: '/products',
    bgColor: '#F4D054',
    bgImageUrl: ''
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'saleBanner'), (docSnap) => {
      if (docSnap.exists()) {
        setData(prev => ({ ...prev, ...docSnap.data() }));
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <section className="w-full relative overflow-hidden" style={{ backgroundColor: data.bgColor }}>
      {data.bgImageUrl && (
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${data.bgImageUrl})` }}
        />
      )}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 flex flex-col items-center justify-center text-center">
        <span className="text-gray-800 font-bold tracking-[0.2em] uppercase mb-4 text-sm md:text-base">
          {data.subtitle}
        </span>
        <h2 
          className="text-5xl md:text-7xl lg:text-8xl font-black text-black mb-8 tracking-tight" 
          style={{ fontFamily: 'Georgia, serif' }}
        >
          {data.title}
        </h2>
        <button 
          onClick={() => {
            if (data.buttonLink.startsWith('http')) {
              window.open(data.buttonLink, '_blank');
            } else {
              navigate(data.buttonLink);
            }
          }}
          className="bg-[#111111] hover:bg-black text-white px-8 py-3 rounded-md font-bold tracking-wide flex items-center gap-2 transition-colors"
        >
          {data.buttonText} <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
