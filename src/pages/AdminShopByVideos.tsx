import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { Loader2, Save, Plus, Trash2, GripVertical } from 'lucide-react';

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
        resolve(canvas.toDataURL('image/jpeg', 0.6));
      };
      img.onerror = (error) => reject(error);
    };
    reader.onerror = (error) => reject(error);
  });
};

interface VideoProduct {
  id: string;
  videoThumbnail: string;
  productThumbnail: string;
  name: string;
  price: number;
  originalPrice?: number;
}

export function AdminShopByVideos() {
  const [items, setItems] = useState<VideoProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docRef = doc(db, 'settings', 'shopByVideos');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().items) {
          setItems(docSnap.data().items);
        } else {
          // Default items if none exist
          setItems([
            {
              id: '1',
              videoThumbnail: 'https://picsum.photos/seed/vid1/400/800',
              productThumbnail: 'https://picsum.photos/seed/prod1/100/100',
              name: 'Photographer Board',
              price: 1999.00
            },
            {
              id: '2',
              videoThumbnail: 'https://picsum.photos/seed/vid2/400/800',
              productThumbnail: 'https://picsum.photos/seed/prod2/100/100',
              name: 'Lady Protective Razor Set',
              price: 1999.00,
              originalPrice: 2999.00
            },
            {
              id: '3',
              videoThumbnail: 'https://picsum.photos/seed/vid3/400/800',
              productThumbnail: 'https://picsum.photos/seed/prod3/100/100',
              name: 'The 3p Fulfilled Snowboard',
              price: 2629.95
            },
            {
              id: '4',
              videoThumbnail: 'https://picsum.photos/seed/vid4/400/800',
              productThumbnail: 'https://picsum.photos/seed/prod4/100/100',
              name: 'Bedroom Atmosphere Multifunctional Sp...',
              price: 0.00
            },
            {
              id: '5',
              videoThumbnail: 'https://picsum.photos/seed/vid5/400/800',
              productThumbnail: 'https://picsum.photos/seed/prod5/100/100',
              name: 'Sample Candle',
              price: 499.00
            }
          ]);
        }
      } catch (error) {
        console.error("Error fetching shop by videos settings:", error);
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
    
    // Convert string prices to numbers before saving
    const processedItems = items.map(item => ({
      ...item,
      price: Number(item.price),
      originalPrice: item.originalPrice ? Number(item.originalPrice) : undefined
    }));

    try {
      await setDoc(doc(db, 'settings', 'shopByVideos'), { items: processedItems });
      setMessage({ type: 'success', text: 'Shop by Videos updated successfully!' });
    } catch (error: any) {
      console.error("Error saving shop by videos settings:", error);
      setMessage({ type: 'error', text: error.message || 'Failed to save settings.' });
    } finally {
      setSaving(false);
    }
  };

  const addItem = () => {
    setItems([...items, { 
      id: Date.now().toString(), 
      name: 'New Product', 
      price: 0, 
      videoThumbnail: '', 
      productThumbnail: '' 
    }]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const updateItem = (id: string, field: keyof VideoProduct, value: string | number) => {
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
        <h1 className="text-2xl font-bold">Shop by Videos Settings</h1>
        <button 
          onClick={addItem}
          className="bg-black text-white py-2 px-4 rounded font-medium hover:bg-gray-800 flex items-center"
        >
          <Plus size={18} className="mr-2" />
          Add Video Card
        </button>
      </div>

      {message.text && (
        <div className={`p-4 rounded-md mb-8 ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <p className="text-gray-600 mb-6 text-sm">
          Manage the video cards displayed in the "Shop by Videos" section. You can reorder them, update their images, and change product details.
        </p>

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
                  <label className="block text-xs font-medium text-gray-700 mb-1">Product Name</label>
                  <input 
                    required 
                    type="text" 
                    value={item.name} 
                    onChange={e => updateItem(item.id, 'name', e.target.value)} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                    placeholder="e.g., Lady Protective Razor Set"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Video Thumbnail (Upload Image)</label>
                  {item.videoThumbnail && (
                    <img src={item.videoThumbnail} alt="Video Thumbnail" className="h-24 w-auto object-cover rounded mb-2 border border-gray-200" referrerPolicy="no-referrer" />
                  )}
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={async (e) => {
                      if (e.target.files && e.target.files[0]) {
                        try {
                          const base64 = await compressImage(e.target.files[0], 400, 800);
                          updateItem(item.id, 'videoThumbnail', base64);
                        } catch (err) {
                          console.error("Error compressing image", err);
                          alert("Failed to process image");
                        }
                      }
                    }} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" 
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Product Thumbnail (Upload Image)</label>
                  {item.productThumbnail && (
                    <img src={item.productThumbnail} alt="Product Thumbnail" className="h-16 w-16 object-cover rounded mb-2 border border-gray-200" referrerPolicy="no-referrer" />
                  )}
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={async (e) => {
                      if (e.target.files && e.target.files[0]) {
                        try {
                          const base64 = await compressImage(e.target.files[0], 150, 150);
                          updateItem(item.id, 'productThumbnail', base64);
                        } catch (err) {
                          console.error("Error compressing image", err);
                          alert("Failed to process image");
                        }
                      }
                    }} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Price (Rs.)</label>
                  <input 
                    required
                    type="number" 
                    min="0"
                    step="0.01"
                    value={item.price} 
                    onChange={e => updateItem(item.id, 'price', e.target.value)} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Original Price (Rs.) - Optional</label>
                  <input 
                    type="number" 
                    min="0"
                    step="0.01"
                    value={item.originalPrice || ''} 
                    onChange={e => updateItem(item.id, 'originalPrice', e.target.value)} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                    placeholder="Leave blank if no discount"
                  />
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
              No video cards added yet. Click "Add Video Card" to start.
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
