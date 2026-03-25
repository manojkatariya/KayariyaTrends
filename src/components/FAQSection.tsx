import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { CheckSquare, ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export function FAQSection() {
  const [data, setData] = useState({
    title: 'Frequently Asked Questions',
    imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800',
    faqs: [
      { id: '1', question: 'Collapsible row', answer: 'This is the answer to the frequently asked question. You can edit this in the admin panel.' },
      { id: '2', question: 'Collapsible row', answer: 'This is the answer to the frequently asked question. You can edit this in the admin panel.' },
      { id: '3', question: 'Collapsible row', answer: 'This is the answer to the frequently asked question. You can edit this in the admin panel.' },
      { id: '4', question: 'Collapsible row', answer: 'This is the answer to the frequently asked question. You can edit this in the admin panel.' },
      { id: '5', question: 'Collapsible row', answer: 'This is the answer to the frequently asked question. You can edit this in the admin panel.' }
    ] as FAQItem[]
  });

  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'faq'), (docSnap) => {
      if (docSnap.exists()) {
        const docData = docSnap.data();
        setData(prev => ({
          title: docData.title || prev.title,
          imageUrl: docData.imageUrl !== undefined ? docData.imageUrl : prev.imageUrl,
          faqs: docData.faqs || prev.faqs
        }));
      }
    });
    return () => unsubscribe();
  }, []);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  if (!data.faqs || data.faqs.length === 0) return null;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 
            className="text-4xl md:text-5xl font-black mb-4 text-black tracking-tight" 
            style={{ fontFamily: '"Cooper Black", "Fraunces", serif', fontWeight: 900 }}
          >
            {data.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Image */}
          {data.imageUrl && (
            <div className="w-full h-full min-h-[300px] rounded-lg overflow-hidden">
              <img 
                src={data.imageUrl} 
                alt="FAQ" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          {/* Right FAQ Accordion */}
          <div className="flex flex-col gap-4">
            {data.faqs.map((faq) => (
              <div 
                key={faq.id} 
                className="bg-[#F4D054] rounded-sm overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <CheckSquare size={20} className="text-black flex-shrink-0" strokeWidth={1.5} />
                    <span 
                      className="text-black font-black text-lg"
                      style={{ fontFamily: '"Cooper Black", "Fraunces", serif' }}
                    >
                      {faq.question}
                    </span>
                  </div>
                  {openId === faq.id ? (
                    <ChevronUp size={20} className="text-black flex-shrink-0" strokeWidth={1.5} />
                  ) : (
                    <ChevronDown size={20} className="text-black flex-shrink-0" strokeWidth={1.5} />
                  )}
                </button>
                
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                    openId === faq.id ? 'max-h-96 pb-4 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-black/80 pl-9 font-medium">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
