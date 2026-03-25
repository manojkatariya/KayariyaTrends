import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  image: string;
  itemCount: number;
}

export function CategoryGrid() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'categories'), (snapshot) => {
      const cats = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Category[];
      setCategories(cats);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">Shop by Category</h2>
            <p className="mt-2 text-sm text-gray-500">Find exactly what you're looking for.</p>
          </div>
          <a href="#" className="hidden sm:block text-sm font-medium text-black underline hover:text-gray-600">
            View All Categories
          </a>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-black" size={32} />
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No categories available at the moment.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <div key={category.id} className="group relative overflow-hidden cursor-pointer">
                <div className="aspect-w-3 aspect-h-4 bg-gray-200">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-[400px] object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-in-out"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-70"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-xl font-semibold text-white">{category.name}</h3>
                  <p className="text-sm text-gray-200 mt-1">{category.itemCount} Items</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
