import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { Loader2, Save, Image as ImageIcon, Trash2 } from 'lucide-react';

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

export function AdminSaleBanner() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  const [data, setData] = useState({
    subtitle: 'SUMMER SALE',
    title: 'UPTO 50% OFF',
    buttonText: 'SHOP NOW',
    buttonLink: '/products',
    bgColor: '#F4D054',
    bgImageUrl: ''
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docRef = doc(db, 'settings', 'saleBanner');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setData(prev => ({ ...prev, ...docSnap.data() }));
        }
      } catch (error) {
        console.error("Error fetching sale banner settings:", error);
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
      await setDoc(doc(db, 'settings', 'saleBanner'), data);
      setMessage({ type: 'success', text: 'Sale Banner updated successfully!' });
    } catch (error: any) {
      console.error("Error saving sale banner settings:", error);
      setMessage({ type: 'error', text: error.message || 'Failed to save settings.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="animate-spin" /></div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Sale Banner Settings</h1>
      </div>

      {message.text && (
        <div className={`p-4 rounded-md mb-8 ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
              <input 
                type="text" 
                value={data.subtitle} 
                onChange={e => setData({...data, subtitle: e.target.value})} 
                className="w-full border border-gray-300 rounded px-3 py-2" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Main Title</label>
              <input 
                type="text" 
                value={data.title} 
                onChange={e => setData({...data, title: e.target.value})} 
                className="w-full border border-gray-300 rounded px-3 py-2" 
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Button Text</label>
              <input 
                type="text" 
                value={data.buttonText} 
                onChange={e => setData({...data, buttonText: e.target.value})} 
                className="w-full border border-gray-300 rounded px-3 py-2" 
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Button Link</label>
              <input 
                type="text" 
                value={data.buttonLink} 
                onChange={e => setData({...data, buttonLink: e.target.value})} 
                className="w-full border border-gray-300 rounded px-3 py-2" 
                placeholder="/products or https://..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Background Color (Hex)</label>
              <div className="flex gap-2">
                <input 
                  type="color" 
                  value={data.bgColor} 
                  onChange={e => setData({...data, bgColor: e.target.value})} 
                  className="h-10 w-10 rounded cursor-pointer border border-gray-300 p-0.5" 
                />
                <input 
                  type="text" 
                  value={data.bgColor} 
                  onChange={e => setData({...data, bgColor: e.target.value})} 
                  className="flex-grow border border-gray-300 rounded px-3 py-2 uppercase" 
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Background Image (Optional)</label>
              {data.bgImageUrl && (
                <div className="mb-2 relative inline-block w-full max-w-md">
                  <img src={data.bgImageUrl} alt="Background Preview" className="w-full h-auto rounded border border-gray-200" referrerPolicy="no-referrer" />
                  <button 
                    type="button"
                    onClick={() => setData({...data, bgImageUrl: ''})}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 shadow-md"
                    title="Remove Image"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              )}
              {!data.bgImageUrl && (
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                  <div className="space-y-1 text-center">
                    <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600">
                      <label htmlFor="bg-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                        <span>Upload a file</span>
                        <input 
                          id="bg-upload" 
                          type="file" 
                          className="sr-only" 
                          accept="image/*"
                          onChange={async (e) => {
                            if (e.target.files && e.target.files[0]) {
                              try {
                                const base64 = await compressImage(e.target.files[0], 1920, 1080);
                                setData({...data, bgImageUrl: base64});
                              } catch (err) {
                                console.error("Error compressing image", err);
                                alert("Failed to process image");
                              }
                            }
                          }}
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB (1920x1080 recommended)</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200 flex justify-end">
            <button 
              disabled={saving} 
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
