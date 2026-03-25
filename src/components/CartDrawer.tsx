import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginClick: () => void;
}

export function CartDrawer({ isOpen, onClose, onLoginClick }: CartDrawerProps) {
  // Prevent scrolling when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-[60] transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col overflow-y-auto">
        {/* Close button */}
        <div className="absolute top-4 right-4 z-10">
          <button 
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-black transition-colors"
          >
            <X size={28} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center pt-12 px-6 pb-8">
          {/* Empty Cart Message */}
          <h2 
            className="text-3xl font-black text-black mb-6 text-center"
            style={{ fontFamily: '"Cooper Black", "Fraunces", serif', fontWeight: 900 }}
          >
            Your cart is empty
          </h2>

          {/* Continue Shopping Button */}
          <button 
            onClick={onClose}
            className="w-full max-w-[280px] bg-[#f4d054] hover:bg-[#e6c142] text-black font-medium py-3 px-6 rounded-xl transition-colors mb-10 text-[17px]"
          >
            Continue shopping
          </button>

          {/* Account Section */}
          <div className="text-center mb-8">
            <h3 
              className="text-xl font-black text-black mb-3"
              style={{ fontFamily: '"Cooper Black", "Fraunces", serif', fontWeight: 900 }}
            >
              Have an account?
            </h3>
            <p className="text-gray-700 text-[17px]">
              <button onClick={() => { onClose(); onLoginClick(); }} className="underline underline-offset-4 font-medium hover:text-black text-black">Log in</button> to check out faster.
            </p>
          </div>

          {/* Bestsellers Card */}
          <div className="w-full mt-4">
            <div className="border-[3px] border-black rounded-[24px] overflow-hidden bg-[#f4f4f4] cursor-pointer group transition-transform hover:-translate-y-1">
              <div className="aspect-square w-full overflow-hidden bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1596461404969-9ce20c718f1b?auto=format&fit=crop&q=80&w=600" 
                  alt="Bestsellers" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 flex items-center justify-between bg-[#f4f4f4]">
                <h4 
                  className="text-2xl font-black text-black"
                  style={{ fontFamily: '"Cooper Black", "Fraunces", serif', fontWeight: 900 }}
                >
                  Bestsellers
                </h4>
                <ArrowRight size={24} className="text-black group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
