import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { FloatingButtons } from '../components/FloatingButtons';
import { Loader2 } from 'lucide-react';

export function CategoryPage() {
  const { categoryName } = useParams<{ categoryName: string }>();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      if (!categoryName) return;
      
      setLoading(true);
      try {
        const decodedCategoryName = decodeURIComponent(categoryName).replace(/\n/g, ' ');
        const q = query(collection(db, 'products'), where('category', '==', decodedCategoryName));
        const querySnapshot = await getDocs(q);
        const productsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setProducts(productsData);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryName]);

  const decodedName = categoryName ? decodeURIComponent(categoryName).replace(/\n/g, ' ') : '';

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col">
      <AnnouncementBar />
      <Header />
      
      <main className="flex-grow py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link to="/" className="text-sm text-gray-500 hover:text-black mb-4 inline-block">
              &larr; Back to Home
            </Link>
            <h1 className="text-3xl sm:text-4xl font-black text-black" style={{ fontFamily: '"Cooper Black", "Fraunces", serif', fontWeight: 900 }}>
              {decodedName}
            </h1>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="animate-spin text-gray-400" size={48} />
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <div 
                  key={product.id} 
                  className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col group cursor-pointer"
                >
                  <div className="aspect-square w-full bg-gray-100 overflow-hidden relative">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    {product.isNew && (
                      <div className="absolute top-3 left-3 bg-black text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        New
                      </div>
                    )}
                  </div>
                  <div className="p-4 flex-grow flex flex-col justify-between">
                    <h3 
                      className="text-lg font-bold text-gray-900 mb-2 line-clamp-2"
                      style={{ fontFamily: '"Cooper Black", "Fraunces", serif', fontWeight: 800 }}
                    >
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-auto">
                      <span className="font-bold text-gray-900 text-lg">
                        Rs. {product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-gray-500 line-through text-sm font-medium">
                          Rs. {product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-500">We couldn't find any products in this category.</p>
              <Link to="/" className="mt-6 inline-block bg-black text-white px-6 py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors">
                Continue Shopping
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
      <FloatingButtons />
    </div>
  );
}
