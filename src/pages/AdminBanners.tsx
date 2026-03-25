import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, doc, setDoc, deleteDoc, addDoc, query, orderBy } from 'firebase/firestore';
import { Loader2, Save, Plus, Trash2, Edit2, X } from 'lucide-react';

interface Banner {
  id: string;
  tagline: string;
  title1: string;
  title2: string;
  discountText: string;
  description: string;
  button1Text: string;
  button1Link: string;
  button2Text: string;
  image: string;
  backgroundColor: string;
  order: number;
}

export function AdminBanners() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const fetchBanners = async () => {
    try {
      const q = query(collection(db, 'banners'), orderBy('order', 'asc'));
      const querySnapshot = await getDocs(q);
      const bannersData: Banner[] = [];
      querySnapshot.forEach((doc) => {
        bannersData.push({ id: doc.id, ...doc.data() } as Banner);
      });
      setBanners(bannersData);
    } catch (error) {
      console.error("Error fetching banners:", error);
      // Fallback if index is missing
      try {
        const querySnapshot = await getDocs(collection(db, 'banners'));
        const bannersData: Banner[] = [];
        querySnapshot.forEach((doc) => {
          bannersData.push({ id: doc.id, ...doc.data() } as Banner);
        });
        setBanners(bannersData.sort((a, b) => (a.order || 0) - (b.order || 0)));
      } catch (e) {
        console.error("Fallback fetch failed", e);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleAddNew = () => {
    setEditingBanner({
      id: '',
      tagline: '15 BEST TOYS FOR SPOILING YOUR FUR BABY',
      title1: 'SUMMER SALE',
      title2: 'UP TO',
      discountText: '50% OFF',
      description: '',
      button1Text: 'SHOP NOW',
      button1Link: '#',
      button2Text: '',
      image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=1000',
      backgroundColor: '#eec142',
      order: banners.length
    });
    setIsFormOpen(true);
  };

  const handleEdit = (banner: Banner) => {
    setEditingBanner({ ...banner });
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this banner?')) return;
    try {
      await deleteDoc(doc(db, 'banners', id));
      setBanners(banners.filter(b => b.id !== id));
      setMessage({ type: 'success', text: 'Banner deleted successfully!' });
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'Failed to delete banner.' });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBanner) return;
    setSaving(true);
    setMessage({ type: '', text: '' });
    
    try {
      const bannerData = {
        tagline: editingBanner.tagline || '',
        title1: editingBanner.title1 || '',
        title2: editingBanner.title2 || '',
        discountText: editingBanner.discountText || '',
        description: editingBanner.description || '',
        button1Text: editingBanner.button1Text || '',
        button1Link: editingBanner.button1Link || '',
        button2Text: editingBanner.button2Text || '',
        image: editingBanner.image || '',
        backgroundColor: editingBanner.backgroundColor || '#eec142',
        order: Number(editingBanner.order) || 0
      };

      if (editingBanner.id) {
        await setDoc(doc(db, 'banners', editingBanner.id), bannerData);
      } else {
        await addDoc(collection(db, 'banners'), bannerData);
      }
      
      await fetchBanners();
      setIsFormOpen(false);
      setMessage({ type: 'success', text: 'Banner saved successfully!' });
    } catch (error: any) {
      console.error("Error saving banner:", error);
      setMessage({ type: 'error', text: error.message || 'Failed to save banner.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center py-12"><Loader2 className="animate-spin" /></div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Banner Management</h1>
        {!isFormOpen && (
          <button 
            onClick={handleAddNew}
            className="bg-black text-white px-4 py-2 rounded-md flex items-center hover:bg-gray-800"
          >
            <Plus size={18} className="mr-2" /> Add New Banner
          </button>
        )}
      </div>

      {message.text && (
        <div className={`p-4 rounded-md mb-8 ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {message.text}
        </div>
      )}

      {isFormOpen && editingBanner ? (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold">{editingBanner.id ? 'Edit Banner' : 'Add New Banner'}</h2>
            <button onClick={() => setIsFormOpen(false)} className="text-gray-500 hover:text-black">
              <X size={24} />
            </button>
          </div>
          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title Line 1 *</label>
                <input required type="text" value={editingBanner.title1} onChange={e => setEditingBanner({...editingBanner, title1: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2" placeholder="e.g. SUMMER SALE" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title Line 2</label>
                <input type="text" value={editingBanner.title2} onChange={e => setEditingBanner({...editingBanner, title2: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2" placeholder="e.g. UP TO" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Discount Text (Large)</label>
                <input type="text" value={editingBanner.discountText} onChange={e => setEditingBanner({...editingBanner, discountText: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2" placeholder="e.g. 50% OFF" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tagline (Small text below discount)</label>
                <input type="text" value={editingBanner.tagline} onChange={e => setEditingBanner({...editingBanner, tagline: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2" placeholder="e.g. 15 BEST TOYS FOR SPOILING YOUR FUR BABY" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Button Text</label>
                <input type="text" value={editingBanner.button1Text} onChange={e => setEditingBanner({...editingBanner, button1Text: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2" placeholder="e.g. SHOP NOW" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Button Link</label>
                <input type="text" value={editingBanner.button1Link} onChange={e => setEditingBanner({...editingBanner, button1Link: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2" placeholder="e.g. /products or https://..." />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Background Color</label>
                <div className="flex gap-2">
                  <input type="color" value={editingBanner.backgroundColor} onChange={e => setEditingBanner({...editingBanner, backgroundColor: e.target.value})} className="h-10 w-10 border border-gray-300 rounded p-1" />
                  <input type="text" value={editingBanner.backgroundColor} onChange={e => setEditingBanner({...editingBanner, backgroundColor: e.target.value})} className="flex-1 border border-gray-300 rounded px-3 py-2" placeholder="#eec142" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label>
                <input type="number" value={editingBanner.order} onChange={e => setEditingBanner({...editingBanner, order: parseInt(e.target.value)})} className="w-full border border-gray-300 rounded px-3 py-2" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image URL *</label>
              <input required type="url" value={editingBanner.image} onChange={e => setEditingBanner({...editingBanner, image: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2" placeholder="https://..." />
              {editingBanner.image && (
                <div className="mt-4 p-4 rounded" style={{ backgroundColor: editingBanner.backgroundColor }}>
                  <img src={editingBanner.image} alt="Preview" className="h-48 object-contain mx-auto" />
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-gray-200 flex justify-end gap-4">
              <button type="button" onClick={() => setIsFormOpen(false)} className="px-6 py-2 border border-gray-300 rounded font-medium hover:bg-gray-50">Cancel</button>
              <button disabled={saving} type="submit" className="bg-black text-white py-2 px-6 rounded font-medium hover:bg-gray-800 disabled:opacity-50 flex items-center">
                {saving ? <Loader2 className="animate-spin mr-2" size={18} /> : <Save className="mr-2" size={18} />}
                Save Banner
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {banners.length === 0 ? (
            <div className="bg-white p-8 text-center rounded-lg border border-gray-200">
              <p className="text-gray-500 mb-4">No banners found.</p>
              <button onClick={handleAddNew} className="text-black font-medium underline">Create your first banner</button>
            </div>
          ) : (
            banners.map((banner) => (
              <div key={banner.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col md:flex-row">
                <div className="md:w-1/3 h-48 md:h-auto relative" style={{ backgroundColor: banner.backgroundColor || '#eec142' }}>
                  <img src={banner.image} alt={banner.title1} className="w-full h-full object-contain p-4" />
                </div>
                <div className="p-6 md:w-2/3 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="text-xl font-bold">{banner.title1} {banner.title2}</h3>
                      <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">Order: {banner.order}</span>
                    </div>
                    <p className="text-2xl font-extrabold mt-2">{banner.discountText}</p>
                    <p className="text-sm text-gray-600 mt-1">{banner.tagline}</p>
                  </div>
                  <div className="flex justify-end gap-3 mt-6">
                    <button onClick={() => handleEdit(banner)} className="flex items-center text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1.5 rounded">
                      <Edit2 size={16} className="mr-1" /> Edit
                    </button>
                    <button onClick={() => handleDelete(banner.id)} className="flex items-center text-red-600 hover:text-red-800 bg-red-50 px-3 py-1.5 rounded">
                      <Trash2 size={16} className="mr-1" /> Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
