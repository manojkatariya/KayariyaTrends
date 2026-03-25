import { useState, useEffect } from 'react';
import { PawPrint } from 'lucide-react';
import { db } from '../firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

interface Banner {
  id: string;
  tagline: string;
  title1: string;
  title2: string;
  discountText: string;
  description: string;
  button1Text: string;
  button1Link: string;
  button2Text: string;
  image: string;
  backgroundColor: string;
  order: number;
}

export function Hero() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const q = query(collection(db, 'banners'), orderBy('order', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const bannersData: Banner[] = [];
      snapshot.forEach((doc) => {
        bannersData.push({ id: doc.id, ...doc.data() } as Banner);
      });
      if (bannersData.length > 0) {
        setBanners(bannersData);
      } else {
        // Fallback default banner matching the image
        setBanners([{
          id: 'default',
          tagline: '15 BEST TOYS FOR SPOILING YOUR FUR BABY',
          title1: 'SUMMER SALE',
          title2: 'UP TO',
          discountText: '50% OFF',
          description: '',
          button1Text: 'SHOP NOW',
          button1Link: '#',
          button2Text: '',
          image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=1000',
          backgroundColor: '#eec142',
          order: 0
        }]);
      }
    }, (error) => {
      console.error("Error fetching banners:", error);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners.length]);

  if (banners.length === 0) return null;

  const currentBanner = banners[currentIndex];

  return (
    <div className="relative overflow-hidden transition-colors duration-500" style={{ backgroundColor: currentBanner.backgroundColor || '#eec142' }}>
      {/* Decorative Circles */}
      <div className="absolute top-[-10%] left-[45%] w-32 h-32 rounded-full bg-[#9ae68b] opacity-80 mix-blend-multiply"></div>
      <div className="absolute top-[20%] left-[55%] w-12 h-12 rounded-full bg-[#4fc1e9] opacity-80 mix-blend-multiply"></div>
      <div className="absolute top-[25%] left-[58%] w-24 h-24 rounded-full bg-[#ff6b6b] opacity-80 mix-blend-multiply"></div>
      <div className="absolute top-[-20%] right-[-5%] w-64 h-64 rounded-full bg-[#4fc1e9] opacity-80 mix-blend-multiply"></div>
      <div className="absolute bottom-[-20%] left-[40%] w-80 h-80 rounded-full bg-[#df78c9] opacity-80 mix-blend-multiply"></div>
      <div className="absolute top-[40%] right-[20%] w-8 h-8 rounded-full bg-[#20c997] opacity-80 mix-blend-multiply"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center min-h-[500px] py-12 lg:py-0">
          
          {/* Left Content */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center items-start pt-10 lg:pt-0">
            <PawPrint size={48} className="text-black mb-4 fill-black" />
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-black leading-tight tracking-tight">
              <span className="block">{currentBanner.title1}</span>
              <span className="block">{currentBanner.title2}</span>
            </h1>
            
            {currentBanner.discountText && (
              <div className="text-6xl sm:text-7xl md:text-8xl font-black text-black mt-2 mb-4 tracking-tighter">
                {currentBanner.discountText}
              </div>
            )}
            
            {currentBanner.tagline && (
              <p className="text-sm sm:text-base font-bold text-black uppercase tracking-wide mb-8">
                {currentBanner.tagline}
              </p>
            )}
            
            {currentBanner.button1Text && (
              <a href={currentBanner.button1Link || '#'} className="bg-[#f16575] hover:bg-[#e05565] text-black font-bold text-lg px-8 py-3 rounded-md transition-colors shadow-sm inline-block">
                {currentBanner.button1Text}
              </a>
            )}
          </div>

          {/* Right Image */}
          <div className="w-full lg:w-1/2 flex justify-center items-end mt-12 lg:mt-0 h-full relative">
            <img
              src={currentBanner.image}
              alt="Banner"
              className="max-h-[500px] object-contain relative z-20 drop-shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Slider Dots */}
      {banners.length > 1 && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-30">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-8 bg-[#eec142]' : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}

    </div>
  );
}
