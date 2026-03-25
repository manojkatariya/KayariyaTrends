import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { Loader2, Save, Plus, Trash2, GripVertical, Image as ImageIcon } from 'lucide-react';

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

interface FeaturedItem {
  id: string;
  title: string;
  imageUrl: string;
  discountBadge: string;
  originalPrice: string;
  currentPrice: string;
  linkUrl?: string;
}

export function AdminFeaturedCollection() {
  const [items, setItems] = useState<FeaturedItem[]>([]);
  const [sectionTitle, setSectionTitle] = useState('Featured collection');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docRef = doc(db, 'settings', 'featuredCollection');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.items) setItems(data.items);
          if (data.title) setSectionTitle(data.title);
        } else {
          setItems([
            { id: '1', title: 'Multicolor Washing Machine Laundry Balls', imageUrl: '', discountBadge: '44% OFF', originalPrice: 'Rs. 899.00', currentPrice: 'From Rs. 499.00', linkUrl: '' },
            { id: '2', title: 'FURNITURE MOVING WHEEL CASTERS', imageUrl: '', discountBadge: '30% OFF', originalPrice: 'Rs. 1,299.00', currentPrice: 'Rs. 899.00', linkUrl: '' },
            { id: '3', title: 'Winter Spa Gel Socks', imageUrl: '', discountBadge: '50% OFF', originalPrice: 'Rs. 1,599.00', currentPrice: 'Rs. 799.00', linkUrl: '' },
            { id: '4', title: 'UNSINKABLE TITANIC FIDGET CUM SHOWPIECE', imageUrl: '', discountBadge: '35% OFF', originalPrice: 'Rs. 1,999.00', currentPrice: 'Rs. 1,299.00', linkUrl: '' }
          ]);
        }
      } catch (error) {
        console.error("Error fetching featured collection settings:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });
    try {
      await setDoc(doc(db, 'settings', 'featuredCollection'), { items, title: sectionTitle });
      setMessage({ type: 'success', text: 'Featured Collection updated successfully!' });
    } catch (error: any) {
      console.error("Error saving featured collection settings:", error);
      setMessage({ type: 'error', text: error.message || 'Failed to save settings.' });
    } finally {
      setSaving(false);
    }
  };

  const addItem = () => {
    setItems([...items, { id: Date.now().toString(), title: 'New Product', imageUrl: '', discountBadge: '20% OFF', originalPrice: 'Rs. 999.00', currentPrice: 'Rs. 799.00', linkUrl: '' }]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const updateItem = (id: string, field: keyof FeaturedItem, value: string) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index > 0) {
      const newItems = [...items];
      [newItems[index - 1], newItems[index]] = [newItems[index], newItems[index - 1]];
      setItems(newItems);
    } else if (direction === 'down' && index < items.length - 1) {
      const newItems = [...items];
      [newItems[index], newItems[index + 1]] = [newItems[index + 1], newItems[index]];
      setItems(newItems);
    }
  };

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="animate-spin" /></div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Featured Collection Settings</h1>
        <button 
          onClick={addItem}
          className="bg-black text-white py-2 px-4 rounded font-medium hover:bg-gray-800 flex items-center"
        >
          <Plus size={18} className="mr-2" />
          Add Product
        </button>
      </div>

      {message.text && (
        <div className={`p-4 rounded-md mb-8 ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
        <h2 className="text-lg font-semibold mb-4">Section Header</h2>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input 
            type="text" 
            value={sectionTitle} 
            onChange={e => setSectionTitle(e.target.value)} 
            className="w-full border border-gray-300 rounded px-3 py-2" 
          />
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold mb-4">Product Cards</h2>
        <form onSubmit={handleSave} className="space-y-6">
          {items.map((item, index) => (
            <div key={item.id} className="flex items-start gap-4 p-5 border border-gray-200 rounded-lg bg-gray-50">
              <div className="flex flex-col gap-2 pt-2">
                <button 
                  type="button" 
                  onClick={() => moveItem(index, 'up')}
                  disabled={index === 0}
                  className="text-gray-400 hover:text-black disabled:opacity-30"
                >
                  <GripVertical size={16} />
                </button>
                <button 
                  type="button" 
                  onClick={() => moveItem(index, 'down')}
                  disabled={index === items.length - 1}
                  className="text-gray-400 hover:text-black disabled:opacity-30"
                >
                  <GripVertical size={16} />
                </button>
              </div>
              
              <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1">Product Title</label>
                  <input 
                    required 
                    type="text" 
                    value={item.title} 
                    onChange={e => updateItem(item.id, 'title', e.target.value)} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Discount Badge (e.g., 44% OFF)</label>
                  <input 
                    type="text" 
                    value={item.discountBadge} 
                    onChange={e => updateItem(item.id, 'discountBadge', e.target.value)} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Link URL (optional)</label>
                  <input 
                    type="text" 
                    value={item.linkUrl || ''} 
                    onChange={e => updateItem(item.id, 'linkUrl', e.target.value)} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                    placeholder="/product/123"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Original Price (e.g., Rs. 899.00)</label>
                  <input 
                    type="text" 
                    value={item.originalPrice} 
                    onChange={e => updateItem(item.id, 'originalPrice', e.target.value)} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Current Price (e.g., From Rs. 499.00)</label>
                  <input 
                    type="text" 
                    value={item.currentPrice} 
                    onChange={e => updateItem(item.id, 'currentPrice', e.target.value)} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1">Product Image</label>
                  {item.imageUrl && (
                    <div className="mb-2 relative inline-block">
                      <div className="h-32 w-32 rounded border border-gray-200 overflow-hidden">
                        <img src={item.imageUrl} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <button 
                        type="button"
                        onClick={() => updateItem(item.id, 'imageUrl', '')}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        title="Remove Image"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  )}
                  {!item.imageUrl && (
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md bg-white">
                      <div className="space-y-1 text-center">
                        <ImageIcon className="mx-auto h-8 w-8 text-gray-400" />
                        <div className="flex text-sm text-gray-600 justify-center">
                          <label className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500">
                            <span>Upload a file</span>
                            <input 
                              type="file" 
                              className="sr-only" 
                              accept="image/*"
                              onChange={async (e) => {
                                if (e.target.files && e.target.files[0]) {
                                  try {
                                    const base64 = await compressImage(e.target.files[0], 600, 600);
                                    updateItem(item.id, 'imageUrl', base64);
                                  } catch (err) {
                                    console.error("Error compressing image", err);
                                    alert("Failed to process image");
                                  }
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <button 
                type="button" 
                onClick={() => removeItem(item.id)}
                className="text-red-500 hover:text-red-700 p-2"
                title="Remove Item"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}

          {items.length === 0 && (
            <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
              No products added yet. Click "Add Product" to start.
            </div>
          )}

          <div className="pt-6 border-t border-gray-200 flex justify-end mt-8">
            <button 
              disabled={saving || items.length === 0} 
              type="submit" 
              className="bg-black text-white py-2 px-6 rounded font-medium hover:bg-gray-800 disabled:opacity-50 flex items-center"
            >
              {saving ? <Loader2 className="animate-spin mr-2" size={18} /> : <Save className="mr-2" size={18} />}
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
