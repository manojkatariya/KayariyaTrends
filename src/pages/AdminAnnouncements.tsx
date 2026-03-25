import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { Loader2, Save } from 'lucide-react';

export function AdminAnnouncements() {
  const [text1, setText1] = useState('🎉 WELCOME TO OUR STORE');
  const [text2, setText2] = useState('✨ FREE SHIPPING OVER ₹999');
  const [buttonText, setButtonText] = useState('SHOP NOW');
  const [buttonLink, setButtonLink] = useState('#');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docRef = doc(db, 'settings', 'announcement');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.text1) setText1(data.text1);
          if (data.text2) setText2(data.text2);
          if (data.buttonText) setButtonText(data.buttonText);
          if (data.buttonLink) setButtonLink(data.buttonLink);
        }
      } catch (error) {
        console.error("Error fetching announcement settings:", error);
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
      await setDoc(doc(db, 'settings', 'announcement'), {
        text1,
        text2,
        buttonText,
        buttonLink
      }, { merge: true });
      setMessage({ type: 'success', text: 'Announcement bar updated successfully!' });
    } catch (error: any) {
      console.error("Error saving announcement settings:", error);
      setMessage({ type: 'error', text: error.message || 'Failed to save settings.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="animate-spin" /></div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">Announcement Bar Settings</h1>
      {message.text && (
        <div className={`p-4 rounded-md mb-8 ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {message.text}
        </div>
      )}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 max-w-2xl">
        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Text 1 (e.g., Welcome Message)</label>
            <input required type="text" value={text1} onChange={e => setText1(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Text 2 (e.g., Shipping Offer)</label>
            <input required type="text" value={text2} onChange={e => setText2(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2" />
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Button Text</label>
              <input required type="text" value={buttonText} onChange={e => setButtonText(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Button Link</label>
              <input required type="text" value={buttonLink} onChange={e => setButtonLink(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2" />
            </div>
          </div>
          <div className="pt-4 border-t border-gray-200 flex justify-end">
            <button disabled={saving} type="submit" className="bg-black text-white py-2 px-6 rounded font-medium hover:bg-gray-800 disabled:opacity-50 flex items-center">
              {saving ? <Loader2 className="animate-spin mr-2" size={18} /> : <Save className="mr-2" size={18} />}
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
