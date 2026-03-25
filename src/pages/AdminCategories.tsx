import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { Loader2, Plus, Trash2, Edit2, X, Save, Image as ImageIcon } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  image: string;
  itemCount: number;
}

export function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [itemCount, setItemCount] = useState(0);
  const [saving, setSaving] = useState(false);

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

  const resetForm = () => {
    setName('');
    setImage('');
    setItemCount(0);
    setEditingId(null);
    setIsModalOpen(false);
  };

  const handleEdit = (cat: Category) => {
    setName(cat.name);
    setImage(cat.image);
    setItemCount(cat.itemCount);
    setEditingId(cat.id);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await deleteDoc(doc(db, 'categories', id));
      } catch (error) {
        console.error("Error deleting category:", error);
        alert("Failed to delete category");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const catData = { name, image, itemCount: Number(itemCount) };
      if (editingId) {
        await updateDoc(doc(db, 'categories', editingId), catData);
      } else {
        await addDoc(collection(db, 'categories'), catData);
      }
      resetForm();
    } catch (error) {
      console.error("Error saving category:", error);
      alert("Failed to save category");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="animate-spin" /></div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Categories Management</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-black text-white py-2 px-4 rounded font-medium hover:bg-gray-800 flex items-center"
        >
          <Plus size={18} className="mr-2" />
          Add Category
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-4 font-medium text-gray-600">Image</th>
              <th className="p-4 font-medium text-gray-600">Name</th>
              <th className="p-4 font-medium text-gray-600">Item Count</th>
              <th className="p-4 font-medium text-gray-600 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-8 text-center text-gray-500">
                  No categories found. Click "Add Category" to create one.
                </td>
              </tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-4">
                    <div className="w-16 h-16 rounded overflow-hidden bg-gray-100">
                      {cat.image ? (
                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <ImageIcon size={24} />
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="p-4 font-medium">{cat.name}</td>
                  <td className="p-4 text-gray-600">{cat.itemCount}</td>
                  <td className="p-4 text-right">
                    <button 
                      onClick={() => handleEdit(cat)}
                      className="text-blue-600 hover:text-blue-800 p-2"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(cat.id)}
                      className="text-red-600 hover:text-red-800 p-2 ml-2"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative">
            <button 
              onClick={resetForm}
              className="absolute top-4 right-4 text-gray-400 hover:text-black"
            >
              <X size={24} />
            </button>
            <h2 className="text-xl font-bold mb-6">{editingId ? 'Edit Category' : 'Add Category'}</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input 
                  required 
                  type="text" 
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                  className="w-full border border-gray-300 rounded px-3 py-2" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <input 
                  required 
                  type="url" 
                  value={image} 
                  onChange={e => setImage(e.target.value)} 
                  className="w-full border border-gray-300 rounded px-3 py-2" 
                  placeholder="https://..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Item Count</label>
                <input 
                  required 
                  type="number" 
                  min="0"
                  value={itemCount} 
                  onChange={e => setItemCount(Number(e.target.value))} 
                  className="w-full border border-gray-300 rounded px-3 py-2" 
                />
              </div>

              <button 
                type="submit" 
                disabled={saving}
                className="w-full bg-black text-white py-3 rounded font-medium hover:bg-gray-800 disabled:opacity-50 flex justify-center items-center mt-6"
              >
                {saving ? <Loader2 className="animate-spin" size={20} /> : (editingId ? 'Update Category' : 'Add Category')}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
