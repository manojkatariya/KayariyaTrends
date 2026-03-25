import React, { useState, useEffect } from 'react';
import { ChevronUp, MessageCircle } from 'lucide-react';

export function FloatingButtons() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="bg-white text-black p-3 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.15)] border border-gray-200 hover:bg-gray-50 transition-colors flex items-center justify-center w-14 h-14"
          aria-label="Scroll to top"
        >
          <ChevronUp size={28} strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}
