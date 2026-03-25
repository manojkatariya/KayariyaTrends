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

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export function AdminFAQ() {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [title, setTitle] = useState('Frequently Asked Questions');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docRef = doc(db, 'settings', 'faq');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.faqs) setFaqs(data.faqs);
          if (data.title) setTitle(data.title);
          if (data.imageUrl !== undefined) setImageUrl(data.imageUrl);
        } else {
          setFaqs([
            { id: '1', question: 'Collapsible row', answer: 'This is the answer to the frequently asked question. You can edit this in the admin panel.' },
            { id: '2', question: 'Collapsible row', answer: 'This is the answer to the frequently asked question. You can edit this in the admin panel.' },
            { id: '3', question: 'Collapsible row', answer: 'This is the answer to the frequently asked question. You can edit this in the admin panel.' }
          ]);
        }
      } catch (error) {
        console.error("Error fetching FAQ settings:", error);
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
      await setDoc(doc(db, 'settings', 'faq'), { faqs, title, imageUrl });
      setMessage({ type: 'success', text: 'FAQ section updated successfully!' });
    } catch (error: any) {
      console.error("Error saving FAQ settings:", error);
      setMessage({ type: 'error', text: error.message || 'Failed to save settings.' });
    } finally {
      setSaving(false);
    }
  };

  const addItem = () => {
    setFaqs([...faqs, { 
      id: Date.now().toString(), 
      question: 'New Question', 
      answer: 'Answer goes here.' 
    }]);
  };

  const removeItem = (id: string) => {
    setFaqs(faqs.filter(item => item.id !== id));
  };

  const updateItem = (id: string, field: keyof FAQItem, value: string) => {
    setFaqs(faqs.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index > 0) {
      const newItems = [...faqs];
      [newItems[index - 1], newItems[index]] = [newItems[index], newItems[index - 1]];
      setFaqs(newItems);
    } else if (direction === 'down' && index < faqs.length - 1) {
      const newItems = [...faqs];
      [newItems[index], newItems[index + 1]] = [newItems[index + 1], newItems[index]];
      setFaqs(newItems);
    }
  };

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="animate-spin" /></div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">FAQ Settings</h1>
        <button 
          onClick={addItem}
          className="bg-black text-white py-2 px-4 rounded font-medium hover:bg-gray-800 flex items-center"
        >
          <Plus size={18} className="mr-2" />
          Add Question
        </button>
      </div>

      {message.text && (
        <div className={`p-4 rounded-md mb-8 ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
        <h2 className="text-lg font-semibold mb-4">Section Header & Image</h2>
        <div className="space-y-6">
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Side Image (Optional)</label>
            {imageUrl ? (
              <div className="mb-2 relative inline-block">
                <div className="h-48 w-80 rounded border border-gray-200 overflow-hidden">
                  <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <button 
                  type="button"
                  onClick={() => setImageUrl('')}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                  title="Remove Image"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ) : (
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md bg-gray-50 max-w-xl">
                <div className="space-y-1 text-center">
                  <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="flex text-sm text-gray-600 justify-center">
                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500 px-3 py-2 border border-gray-300">
                      <span>Upload a file</span>
                      <input 
                        type="file" 
                        className="sr-only" 
                        accept="image/*"
                        onChange={async (e) => {
                          if (e.target.files && e.target.files[0]) {
                            try {
                              const base64 = await compressImage(e.target.files[0], 1000, 1000);
                              setImageUrl(base64);
                            } catch (err) {
                              console.error("Error compressing image", err);
                              alert("Failed to process image");
                            }
                          }
                        }}
                      />
                    </label>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">PNG, JPG, GIF up to 5MB</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold mb-4">FAQ Items</h2>
        <form onSubmit={handleSave} className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={faq.id} className="flex items-start gap-4 p-5 border border-gray-200 rounded-lg bg-gray-50">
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
                  disabled={index === faqs.length - 1}
                  className="text-gray-400 hover:text-black disabled:opacity-30"
                >
                  <GripVertical size={16} />
                </button>
              </div>
              
              <div className="flex-grow space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Question</label>
                  <input 
                    required 
                    type="text" 
                    value={faq.question} 
                    onChange={e => updateItem(faq.id, 'question', e.target.value)} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Answer</label>
                  <textarea 
                    required 
                    value={faq.answer} 
                    onChange={e => updateItem(faq.id, 'answer', e.target.value)} 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                    rows={3}
                  />
                </div>
              </div>

              <button 
                type="button" 
                onClick={() => removeItem(faq.id)}
                className="text-red-500 hover:text-red-700 p-2"
                title="Remove Item"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}

          {faqs.length === 0 && (
            <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
              No FAQs added yet. Click "Add Question" to start.
            </div>
          )}

          <div className="pt-6 border-t border-gray-200 flex justify-end mt-8">
            <button 
              disabled={saving || faqs.length === 0} 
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
