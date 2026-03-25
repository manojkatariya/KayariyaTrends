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

interface Testimonial {
  id: string;
  name: string;
  avatarUrl: string;
  rating: number;
  text: string;
  verified: boolean;
}

export function AdminTestimonials() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [title, setTitle] = useState('What Our Customers Say');
  const [subtitle, setSubtitle] = useState("Don't just take our word for it - see what our satisfied customers have to say about their experience.");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docRef = doc(db, 'settings', 'testimonials');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.items) setItems(data.items);
          if (data.title) setTitle(data.title);
          if (data.subtitle) setSubtitle(data.subtitle);
        } else {
          setItems([
            {
              id: '1',
              name: 'Alexa Rickman',
              avatarUrl: '',
              rating: 5,
              text: "Excellent customer service and attention to detail are provided. I've never encountered such professional service. Highly recommended!",
              verified: true
            },
            {
              id: '2',
              name: 'Sarah Johnson',
              avatarUrl: '',
              rating: 5,
              text: "Outstanding service and incredible results! This has exceeded all our expectations and helped us achieve our goals faster than we thought possible.",
              verified: true
            }
          ]);
        }
      } catch (error) {
        console.error("Error fetching testimonials settings:", error);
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
      await setDoc(doc(db, 'settings', 'testimonials'), { items, title, subtitle });
      setMessage({ type: 'success', text: 'Testimonials updated successfully!' });
    } catch (error: any) {
      console.error("Error saving testimonials settings:", error);
      setMessage({ type: 'error', text: error.message || 'Failed to save settings.' });
    } finally {
      setSaving(false);
    }
  };

  const addItem = () => {
    setItems([...items, { 
      id: Date.now().toString(), 
      name: 'New Customer', 
      avatarUrl: '', 
      rating: 5, 
      text: 'Great product!', 
      verified: true 
    }]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const updateItem = (id: string, field: keyof Testimonial, value: any) => {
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
        <h1 className="text-2xl font-bold">Testimonials Settings</h1>
        <button 
          onClick={addItem}
          className="bg-black text-white py-2 px-4 rounded font-medium hover:bg-gray-800 flex items-center"
        >
          <Plus size={18} className="mr-2" />
          Add Testimonial
        </button>
      </div>

      {message.text && (
        <div className={`p-4 rounded-md mb-8 ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
        <h2 className="text-lg font-semibold mb-4">Section Header</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input 
              type="text" 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
              className="w-full border border-gray-300 rounded px-3 py-2" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
            <textarea 
              value={subtitle} 
              onChange={e => setSubtitle(e.target.value)} 
              className="w-full border border-gray-300 rounded px-3 py-2" 
              rows={2}
            />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold mb-4">Testimonial Cards</h2>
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
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Customer Name</label>
                  <input 
                    required 
                    type="text" 
                    value={item.name} 
                    onChange={e => updateItem(item.id, 'name', e.target.value)} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Rating (1-5)</label>
                  <input 
                    required 
                    type="number" 
                    min="1"
                    max="5"
                    value={item.rating} 
                    onChange={e => updateItem(item.id, 'rating', parseInt(e.target.value))} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1">Review Text</label>
                  <textarea 
                    required 
                    value={item.text} 
                    onChange={e => updateItem(item.id, 'text', e.target.value)} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                    rows={3}
                  />
                </div>

                <div className="md:col-span-2 flex items-center">
                  <input 
                    type="checkbox" 
                    id={`verified-${item.id}`}
                    checked={item.verified} 
                    onChange={e => updateItem(item.id, 'verified', e.target.checked)} 
                    className="mr-2" 
                  />
                  <label htmlFor={`verified-${item.id}`} className="text-sm text-gray-700">Show "Verified Customer" badge</label>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1">Avatar Image (Optional)</label>
                  {item.avatarUrl && (
                    <div className="mb-2 relative inline-block">
                      <div className="h-16 w-16 rounded-full border border-gray-200 overflow-hidden">
                        <img src={item.avatarUrl} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <button 
                        type="button"
                        onClick={() => updateItem(item.id, 'avatarUrl', '')}
                        className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        title="Remove Image"
                      >
                        <Trash2 size={10} />
                      </button>
                    </div>
                  )}
                  {!item.avatarUrl && (
                    <div className="mt-1 flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center">
                        <ImageIcon size={20} className="text-gray-400" />
                      </div>
                      <label className="cursor-pointer bg-white border border-gray-300 rounded-md px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50">
                        <span>Upload Avatar</span>
                        <input 
                          type="file" 
                          className="sr-only" 
                          accept="image/*"
                          onChange={async (e) => {
                            if (e.target.files && e.target.files[0]) {
                              try {
                                const base64 = await compressImage(e.target.files[0], 200, 200);
                                updateItem(item.id, 'avatarUrl', base64);
                              } catch (err) {
                                console.error("Error compressing image", err);
                                alert("Failed to process image");
                              }
                            }
                          }}
                        />
                      </label>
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
              No testimonials added yet. Click "Add Testimonial" to start.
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
