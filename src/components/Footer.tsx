import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, onSnapshot, collection, addDoc } from 'firebase/firestore';
import { ArrowRight, ChevronUp, Loader2 } from 'lucide-react';

const WhatsAppIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="w-6 h-6 fill-white">
    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157.1zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
  </svg>
);

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [data, setData] = useState({
    newsletter: {
      title: 'Subscribe to our emails',
      subtitle: 'Be the first to know about new collections and exclusive offers.'
    },
    about: {
      title: 'Katariya Trend',
      description: 'Explore our online store featuring the most popular and sought-after products on the market. Shop trendy must-haves now.'
    },
    quickLinks: {
      title: 'Quick links',
      links: [
        { label: 'Home page', url: '#' },
        { label: 'Search', url: '#' },
        { label: 'Collections', url: '#' },
        { label: 'Policies', url: '#' }
      ]
    },
    customerSupport: {
      title: 'Customer Support',
      links: [
        { label: 'Home page', url: '#' },
        { label: 'Search', url: '#' },
        { label: 'Collections', url: '#' },
        { label: 'Policies', url: '#' }
      ]
    },
    contactInfo: {
      title: 'Contact Info',
      phone: '+0123 456 789',
      email: 'support@storename.com',
      address: '123, your office address, street, city, country, postal code.'
    },
    copyright: '© 2026, Katariya Trend Powered by Shopify',
    whatsappNumber: '1234567890'
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'footer'), (docSnap) => {
      if (docSnap.exists()) {
        setData(prev => ({ ...prev, ...docSnap.data() }));
      }
    });
    return () => unsubscribe();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setSubscribing(true);
    try {
      await addDoc(collection(db, 'newsletter_subscribers'), {
        email,
        subscribedAt: new Date().toISOString()
      });
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    } catch (error) {
      console.error("Error subscribing:", error);
      alert("Failed to subscribe. Please try again.");
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer className="bg-[#F4D054] text-black relative">
      {/* Newsletter Section */}
      <div className="py-16 px-4 text-center border-b border-black/10">
        <h2 
          className="text-4xl md:text-5xl font-black mb-4 tracking-tight"
          style={{ fontFamily: '"Cooper Black", "Fraunces", serif', fontWeight: 900 }}
        >
          {data.newsletter.title}
        </h2>
        <p className="text-lg mb-8 text-black/80">
          {data.newsletter.subtitle}
        </p>
        <form onSubmit={handleSubscribe} className="max-w-md mx-auto relative">
          <input 
            type="email" 
            placeholder="Email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-transparent border border-black text-black placeholder-black/60 px-4 py-3 pr-12 focus:outline-none focus:ring-1 focus:ring-black"
          />
          <button 
            type="submit"
            disabled={subscribing}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-black hover:opacity-70 transition-opacity disabled:opacity-50"
          >
            {subscribing ? <Loader2 size={20} className="animate-spin" /> : <ArrowRight size={20} strokeWidth={1.5} />}
          </button>
        </form>
        {subscribed && (
          <p className="text-green-800 mt-3 font-medium">Thanks for subscribing!</p>
        )}
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <h3 className="text-xl font-black mb-6" style={{ fontFamily: '"Cooper Black", "Fraunces", serif' }}>
              {data.about.title}
            </h3>
            <p className="text-black/80 leading-relaxed">
              {data.about.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-black mb-6" style={{ fontFamily: '"Cooper Black", "Fraunces", serif' }}>
              {data.quickLinks.title}
            </h3>
            <ul className="space-y-4">
              {data.quickLinks.links.map((link, i) => (
                <li key={i}>
                  <a href={link.url} className="text-black/80 hover:underline underline-offset-4 decoration-black/40">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-xl font-black mb-6" style={{ fontFamily: '"Cooper Black", "Fraunces", serif' }}>
              {data.customerSupport.title}
            </h3>
            <ul className="space-y-4">
              {data.customerSupport.links.map((link, i) => (
                <li key={i}>
                  <a href={link.url} className="text-black/80 hover:underline underline-offset-4 decoration-black/40">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-black mb-6" style={{ fontFamily: '"Cooper Black", "Fraunces", serif' }}>
              {data.contactInfo.title}
            </h3>
            <div className="space-y-4 text-black/80">
              <p><strong className="font-bold text-black">Phone:</strong> {data.contactInfo.phone}</p>
              <p><strong className="font-bold text-black">Mail:</strong> {data.contactInfo.email}</p>
              <p><strong className="font-bold text-black">Address:</strong> {data.contactInfo.address}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-black/10 py-6 px-4">
        <div className="max-w-7xl mx-auto text-sm text-black/70">
          {data.copyright}
        </div>
      </div>

    </footer>
  );
}
