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
        resolve(canvas.toDataURL('image/png', 0.8));
      };
      img.onerror = (error) => reject(error);
    };
    reader.onerror = (error) => reject(error);
  });
};

interface CollectionItem {
  id: string;
  title: string;
  bgColor: string;
  imageUrl: string;
  linkUrl?: string;
}

export function AdminCollections() {
  const [items, setItems] = useState<CollectionItem[]>([]);
  const [title, setTitle] = useState('Shop By Collections');
  const [subtitle, setSubtitle] = useState('Share information about your brand with your customers. Describe a products to your store.');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docRef = doc(db, 'settings', 'collections');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.items) setItems(data.items);
          if (data.title) setTitle(data.title);
          if (data.subtitle) setSubtitle(data.subtitle);
        } else {
          setItems([
            { id: '1', title: 'Fashion & Beauty', bgColor: '#F3A871', imageUrl: '', linkUrl: '' },
            { id: '2', title: 'Home Decor', bgColor: '#A3E075', imageUrl: '', linkUrl: '' },
            { id: '3', title: 'Phone Accessories', bgColor: '#F8D254', imageUrl: '', linkUrl: '' },
            { id: '4', title: 'Baby Accessories', bgColor: '#73D2DE', imageUrl: '', linkUrl: '' },
            { id: '5', title: 'Travel & Outdoor', bgColor: '#F27059', imageUrl: '', linkUrl: '' }
          ]);
        }
      } catch (error) {
        console.error("Error fetching collections settings:", error);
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
      await setDoc(doc(db, 'settings', 'collections'), { items, title, subtitle });
      setMessage({ type: 'success', text: 'Collections updated successfully!' });
    } catch (error: any) {
      console.error("Error saving collections settings:", error);
      setMessage({ type: 'error', text: error.message || 'Failed to save settings.' });
    } finally {
      setSaving(false);
    }
  };

  const addItem = () => {
    setItems([...items, { id: Date.now().toString(), title: 'New Collection', bgColor: '#E5E7EB', imageUrl: '', linkUrl: '' }]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const updateItem = (id: string, field: keyof CollectionItem, value: string) => {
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
        <h1 className="text-2xl font-bold">Shop By Collections Settings</h1>
        <button 
          onClick={addItem}
          className="bg-black text-white py-2 px-4 rounded font-medium hover:bg-gray-800 flex items-center"
        >
          <Plus size={18} className="mr-2" />
          Add Collection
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
        <h2 className="text-lg font-semibold mb-4">Collection Cards</h2>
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
                  <label className="block text-xs font-medium text-gray-700 mb-1">Collection Title</label>
                  <input 
                    required 
                    type="text" 
                    value={item.title} 
                    onChange={e => updateItem(item.id, 'title', e.target.value)} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Background Color (Hex)</label>
                  <div className="flex gap-2">
                    <input 
                      type="color" 
                      value={item.bgColor} 
                      onChange={e => updateItem(item.id, 'bgColor', e.target.value)} 
                      className="h-9 w-9 rounded cursor-pointer border border-gray-300 p-0.5" 
                    />
                    <input 
                      required 
                      type="text" 
                      value={item.bgColor} 
                      onChange={e => updateItem(item.id, 'bgColor', e.target.value)} 
                      className="flex-grow border border-gray-300 rounded px-3 py-2 text-sm uppercase" 
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1">Link URL (Category or Product path, optional)</label>
                  <input 
                    type="text" 
                    value={item.linkUrl || ''} 
                    onChange={e => updateItem(item.id, 'linkUrl', e.target.value)} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                    placeholder="e.g., /category/fashion or /product/123"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1">Line Art / Icon (Upload Image)</label>
                  {item.imageUrl && (
                    <div className="mb-2 relative inline-block">
                      <div className="h-24 w-24 rounded border border-gray-200 p-2 flex items-center justify-center" style={{ backgroundColor: item.bgColor }}>
                        <img src={item.imageUrl} alt="Preview" className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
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
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={async (e) => {
                      if (e.target.files && e.target.files[0]) {
                        try {
                          const base64 = await compressImage(e.target.files[0], 400, 400);
                          updateItem(item.id, 'imageUrl', base64);
                        } catch (err) {
                          console.error("Error compressing image", err);
                          alert("Failed to process image");
                        }
                      }
                    }} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" 
                  />
                  <p className="text-xs text-gray-500 mt-1">Upload a transparent PNG with black line art for best results.</p>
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
              No collections added yet. Click "Add Collection" to start.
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
