import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';

interface MarqueeItem {
  id: string;
  text: string;
  imageUrl?: string;
}

export function PressMarquee() {
  const [items, setItems] = useState<MarqueeItem[]>([
    { id: '1', text: 'The Guardian' },
    { id: '2', text: 'Forbes' },
    { id: '3', text: 'VOGUE' },
    { id: '4', text: 'COSMOPOLITAN' },
    { id: '5', text: 'Daily Mail' }
  ]);

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'marquee'), (docSnap) => {
      if (docSnap.exists() && docSnap.data().items) {
        setItems(docSnap.data().items);
      }
    }, (error) => {
      console.error("Error fetching marquee settings:", error);
    });
    
    return () => unsubscribe();
  }, []);

  const renderItem = (item: MarqueeItem) => {
    if (item.imageUrl) {
      return <img src={item.imageUrl} alt={item.text} className="h-10 object-contain" referrerPolicy="no-referrer" />;
    }

    switch (item.text.toLowerCase()) {
      case 'the guardian':
        return (
          <div className="flex flex-col leading-[0.8] font-serif font-bold text-black">
            <span className="text-[14px] ml-0.5">The</span>
            <span className="text-[32px] tracking-tighter">Guardian</span>
          </div>
        );
      case 'forbes':
        return <span className="font-serif font-bold text-[32px] tracking-tight text-black">Forbes</span>;
      case 'vogue':
        return <span className="text-[32px] tracking-[0.2em] text-black" style={{ fontFamily: 'Didot, "Bodoni MT", "Times New Roman", serif' }}>VOGUE</span>;
      case 'cosmopolitan':
        return <span className="font-sans font-black text-[24px] tracking-tighter text-black" style={{ transform: 'scaleY(1.2)', display: 'inline-block' }}>COSMOPOLITAN</span>;
      case 'daily mail':
        return <span className="font-serif font-bold text-[32px] text-black tracking-tight">Daily<span className="ml-1" style={{ fontFamily: '"Old English Text MT", "UnifrakturMaguntia", serif' }}>Mail</span></span>;
      default:
        return <span className="font-serif font-bold text-[28px] text-black tracking-tight">{item.text}</span>;
    }
  };

  if (items.length === 0) return null;

  return (
    <div className="w-full bg-gradient-to-r from-[#ffe066] via-[#ffb800] via-10% to-[#ffe066] py-8 overflow-hidden relative border-y border-[#e6a600]">
      <div className="flex w-max animate-marquee items-center">
        {/* First set */}
        <div className="flex items-center gap-32 pr-32">
          {items.map((item, index) => (
            <div key={`logo-1-${item.id}-${index}`} className="flex-shrink-0">
              {renderItem(item)}
            </div>
          ))}
        </div>
        {/* Second set for seamless loop */}
        <div className="flex items-center gap-32 pr-32">
          {items.map((item, index) => (
            <div key={`logo-2-${item.id}-${index}`} className="flex-shrink-0">
              {renderItem(item)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
