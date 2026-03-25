import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot } from 'firebase/firestore';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { Loader2 } from 'lucide-react';

export function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'products'), (snapshot) => {
      const productsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Product[];
      
      setProducts(productsData);
      setLoading(false);
    }, (err) => {
      console.error("Error fetching products:", err);
      setProducts([]); 
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredProducts = products.filter(product => {
    if (activeTab === 'All') return true;
    if (activeTab === 'New Arrivals') return product.isNew;
    if (activeTab === 'Best Sellers') return product.rating && product.rating >= 4.5;
    if (activeTab === 'Top Rated') return product.rating && product.rating >= 4.8;
    return true;
  });

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Trending Products</h2>
          <p className="mt-4 text-base text-gray-500 max-w-2xl mx-auto">
            Discover our most popular items. Carefully selected for their quality, style, and everyday appeal.
          </p>
          
          {/* Simple Tabs */}
          <div className="mt-8 flex justify-center space-x-8 border-b border-gray-200">
            {['All', 'New Arrivals', 'Best Sellers', 'Top Rated'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-medium transition-colors ${activeTab === tab ? 'border-b-2 border-black text-black' : 'border-b-2 border-transparent text-gray-500 hover:text-black'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-black" size={32} />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No products available in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        
        {filteredProducts.length > 0 && (
          <div className="mt-12 text-center">
            <button className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-none text-black bg-white hover:bg-gray-50 transition-colors">
              Load More Products
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

