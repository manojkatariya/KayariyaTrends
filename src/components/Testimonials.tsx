import React, { useState, useEffect, useRef } from 'react';
import { db } from '../firebase';
import { doc, onSnapshot, getDoc, updateDoc, setDoc, arrayUnion } from 'firebase/firestore';
import { Star, X, Loader2, Image as ImageIcon } from 'lucide-react';

const compressImage = (file: File, maxWidth: number, maxHeight: number): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = (error) => reject(error);
    };
    reader.onerror = (error) => reject(error);
  });
};

interface Testimonial {
  id: string;
  name: string;
  avatarUrl: string;
  rating: number;
  text: string;
  verified: boolean;
}

export function Testimonials() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState({
    title: 'What Our Customers Say',
    subtitle: "Don't just take our word for it - see what our satisfied customers have to say about their experience.",
    items: [] as Testimonial[]
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'testimonials'), (docSnap) => {
      if (docSnap.exists()) {
        const docData = docSnap.data();
        setData(prev => ({
          title: docData.title || prev.title,
          subtitle: docData.subtitle || prev.subtitle,
          items: docData.items || []
        }));
      }
    });
    return () => unsubscribe();
  }, []);

  // Continuous scrolling logic
  useEffect(() => {
    let animationFrameId: number;
    const container = scrollContainerRef.current;

    const scroll = () => {
      if (container && !isHovered && !isModalOpen && data.items.length > 0) {
        container.scrollLeft += 1; // Adjust speed here (higher is faster)
        
        // If we've scrolled past the first set of items
        // We duplicate the items 3 times, so one set is container.scrollWidth / 3
        const singleSetWidth = container.scrollWidth / 3;
        
        if (container.scrollLeft >= singleSetWidth) {
          container.scrollLeft -= singleSetWidth;
        }
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered, isModalOpen, data.items]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const docRef = doc(db, 'settings', 'testimonials');
      const docSnap = await getDoc(docRef);
      
      const newReview = {
        id: Date.now().toString(),
        name,
        rating,
        text,
        avatarUrl,
        verified: false,
        createdAt: new Date().toISOString()
      };

      if (docSnap.exists()) {
        await updateDoc(docRef, {
          items: arrayUnion(newReview)
        });
      } else {
        await setDoc(docRef, {
          title: data.title,
          subtitle: data.subtitle,
          items: [newReview]
        });
      }
      
      setIsModalOpen(false);
      setName('');
      setRating(5);
      setText('');
      setAvatarUrl('');
      
      // Scroll to the end to show the new review
      setTimeout(() => {
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTo({
            left: scrollContainerRef.current.scrollWidth,
            behavior: 'smooth'
          });
        }
      }, 500);
      
    } catch (error) {
      console.error(error);
      alert('Failed to submit review.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!data.items) return null;

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 
            className="text-4xl md:text-5xl font-black mb-4 text-black tracking-tight" 
            style={{ fontFamily: '"Cooper Black", "Fraunces", serif', fontWeight: 900 }}
          >
            {data.title}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            {data.subtitle}
          </p>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="mt-6 bg-black text-white px-8 py-3 rounded-full font-bold tracking-wide hover:bg-gray-800 transition-colors shadow-md"
          >
            Write a Review
          </button>
        </div>

        {data.items.length > 0 ? (
          <div 
            ref={scrollContainerRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={() => setIsHovered(true)}
            onTouchEnd={() => setIsHovered(false)}
            className="flex overflow-x-auto gap-6 pb-8 px-4 hide-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {[...data.items, ...data.items, ...data.items].map((item, index) => (
              <div 
                key={`${item.id}-${index}`} 
                className="flex-none w-[350px] md:w-[400px] rounded-xl border border-black bg-white p-6 md:p-8 relative"
                style={{ boxShadow: '6px 6px 0px 0px rgba(0,0,0,1)' }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full border-2 border-[#F4D054] overflow-hidden flex-shrink-0 bg-gray-100 flex items-center justify-center">
                    {item.avatarUrl ? (
                      <img src={item.avatarUrl} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <span className="text-2xl font-bold text-gray-400">{item.name.charAt(0).toUpperCase()}</span>
                    )}
                  </div>
                  <div>
                    <div className="flex gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={16} 
                          className={i < item.rating ? "fill-[#F4D054] text-[#F4D054]" : "fill-gray-200 text-gray-200"} 
                        />
                      ))}
                    </div>
                    <h3 className="font-semibold text-lg text-gray-900">{item.name}</h3>
                    {item.verified && (
                      <span className="text-sm text-gray-500 font-medium">Verified Customer</span>
                    )}
                  </div>
                </div>
                <p className="text-gray-800 leading-relaxed text-[15px]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            No reviews yet. Be the first to share your experience!
          </div>
        )}
      </div>

      {/* Write Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 md:p-8 relative max-h-[90vh] overflow-y-auto shadow-2xl">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors"
            >
              <X size={24} />
            </button>
            
            <h3 className="text-2xl font-black mb-6 text-center" style={{ fontFamily: '"Cooper Black", "Fraunces", serif' }}>
              Write a Review
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Your Name</label>
                <input 
                  required 
                  type="text" 
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-0 focus:border-black transition-colors outline-none"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Rating</label>
                <div className="flex gap-2 justify-center bg-gray-50 py-3 rounded-xl border-2 border-gray-100">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button 
                      key={star}
                      type="button" 
                      onClick={() => setRating(star)}
                      className="focus:outline-none hover:scale-110 transition-transform"
                    >
                      <Star size={32} className={star <= rating ? "fill-[#F4D054] text-[#F4D054]" : "fill-gray-200 text-gray-200"} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Your Review</label>
                <textarea 
                  required 
                  value={text} 
                  onChange={e => setText(e.target.value)} 
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-0 focus:border-black transition-colors outline-none resize-none"
                  rows={4}
                  placeholder="Tell us about your experience..."
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Profile Photo (Optional)</label>
                {avatarUrl ? (
                  <div className="relative inline-block">
                    <img src={avatarUrl} alt="Preview" className="w-20 h-20 rounded-full object-cover border-2 border-gray-200" />
                    <button 
                      type="button"
                      onClick={() => setAvatarUrl('')}
                      className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 shadow-md transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center w-full px-4 py-4 border-2 border-gray-200 border-dashed rounded-xl cursor-pointer hover:bg-gray-50 hover:border-gray-300 transition-colors">
                    <div className="flex flex-col items-center gap-2 text-gray-500">
                      <ImageIcon size={24} />
                      <span className="text-sm font-medium">Click to upload photo</span>
                    </div>
                    <input 
                      type="file" 
                      className="sr-only" 
                      accept="image/*"
                      onChange={async (e) => {
                        if (e.target.files && e.target.files[0]) {
                          try {
                            const base64 = await compressImage(e.target.files[0], 200, 200);
                            setAvatarUrl(base64);
                          } catch (err) {
                            console.error("Error compressing image", err);
                            alert("Failed to process image");
                          }
                        }
                      }}
                    />
                  </label>
                )}
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-[#F4D054] text-black font-black text-lg py-4 rounded-xl hover:bg-[#e5c045] transition-colors flex justify-center items-center mt-2 shadow-[0_4px_0_0_#000] hover:translate-y-1 hover:shadow-[0_0px_0_0_#000] active:shadow-none"
              >
                {isSubmitting ? <Loader2 className="animate-spin" size={24} /> : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
