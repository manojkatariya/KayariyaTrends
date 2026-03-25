import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';

export function AnnouncementBar() {
  const [config, setConfig] = useState({
    text1: '🎉 WELCOME TO OUR STORE',
    text2: '✨ FREE SHIPPING OVER ₹999',
    buttonText: 'SHOP NOW',
    buttonLink: '#'
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'announcement'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setConfig(prev => ({
          ...prev,
          ...data
        }));
      }
    }, (error) => {
      console.error("Error fetching announcement settings:", error);
    });
    
    return () => unsubscribe();
  }, []);

  const Item = () => (
    <div className="flex items-center space-x-8 px-4 shrink-0">
      <span className="flex items-center text-[#e8b931] font-bold text-[18px] tracking-wide whitespace-nowrap">
        {config.text1}
      </span>
      <span className="text-white text-xl font-bold">•</span>
      <span className="flex items-center text-[#e8b931] font-bold text-[18px] tracking-wide whitespace-nowrap">
        {config.text2}
      </span>
      <span className="text-white text-xl font-bold">•</span>
      <a href={config.buttonLink} className="bg-gradient-to-b from-[#fce27c] to-[#dfa82c] text-black font-bold text-[14px] px-6 py-1.5 rounded-full border-[2px] border-white whitespace-nowrap shadow-sm hover:scale-105 transition-transform">
        {config.buttonText}
      </a>
      <span className="text-white text-xl font-bold">•</span>
    </div>
  );

  return (
    <div className="w-full bg-gradient-to-r from-[#1a1a1a] via-black to-[#1a1a1a] border-y-[3px] border-[#e8b931] overflow-hidden py-2.5 flex">
      <div className="flex w-max animate-marquee">
        {[...Array(12)].map((_, i) => (
          <Item key={i} />
        ))}
      </div>
    </div>
  );
}
