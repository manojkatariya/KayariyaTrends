import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { Loader2, Save, Plus, Trash2 } from 'lucide-react';

export function AdminFooter() {
  const [data, setData] = useState({
    newsletter: {
      title: 'Subscribe to our emails',
      subtitle: 'Be the first to know about new collections and exclusive offers.'
    },
    about: {
      title: 'Katariya Trend',
      description: 'Explore our online store featuring the most popular and sought-after products on the market. Shop trendy must-haves now.'
    },
    quickLinks: {
      title: 'Quick links',
      links: [
        { label: 'Home page', url: '#' },
        { label: 'Search', url: '#' },
        { label: 'Collections', url: '#' },
        { label: 'Policies', url: '#' }
      ]
    },
    customerSupport: {
      title: 'Customer Support',
      links: [
        { label: 'Home page', url: '#' },
        { label: 'Search', url: '#' },
        { label: 'Collections', url: '#' },
        { label: 'Policies', url: '#' }
      ]
    },
    contactInfo: {
      title: 'Contact Info',
      phone: '+0123 456 789',
      email: 'support@storename.com',
      address: '123, your office address, street, city, country, postal code.'
    },
    copyright: '© 2026, Katariya Trend Powered by Shopify',
    whatsappNumber: '1234567890'
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docRef = doc(db, 'settings', 'footer');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setData(prev => ({ ...prev, ...docSnap.data() }));
        }
      } catch (error) {
        console.error("Error fetching Footer settings:", error);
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
      await setDoc(doc(db, 'settings', 'footer'), data);
      setMessage({ type: 'success', text: 'Footer settings updated successfully!' });
    } catch (error: any) {
      console.error("Error saving Footer settings:", error);
      setMessage({ type: 'error', text: error.message || 'Failed to save settings.' });
    } finally {
      setSaving(false);
    }
  };

  const updateNestedField = (section: string, field: string, value: any) => {
    setData(prev => ({
      ...prev,
      [section]: {
        ...(prev as any)[section],
        [field]: value
      }
    }));
  };

  const updateLink = (section: 'quickLinks' | 'customerSupport', index: number, field: 'label' | 'url', value: string) => {
    const newLinks = [...data[section].links];
    newLinks[index] = { ...newLinks[index], [field]: value };
    updateNestedField(section, 'links', newLinks);
  };

  const addLink = (section: 'quickLinks' | 'customerSupport') => {
    const newLinks = [...data[section].links, { label: 'New Link', url: '#' }];
    updateNestedField(section, 'links', newLinks);
  };

  const removeLink = (section: 'quickLinks' | 'customerSupport', index: number) => {
    const newLinks = data[section].links.filter((_, i) => i !== index);
    updateNestedField(section, 'links', newLinks);
  };

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="animate-spin" /></div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Footer Settings</h1>
        <button 
          onClick={handleSave}
          disabled={saving}
          className="bg-black text-white py-2 px-6 rounded font-medium hover:bg-gray-800 disabled:opacity-50 flex items-center"
        >
          {saving ? <Loader2 className="animate-spin mr-2" size={18} /> : <Save className="mr-2" size={18} />}
          Save Changes
        </button>
      </div>

      {message.text && (
        <div className={`p-4 rounded-md mb-8 ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Newsletter & General */}
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Newsletter Section</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input 
                  type="text" 
                  value={data.newsletter.title} 
                  onChange={e => updateNestedField('newsletter', 'title', e.target.value)} 
                  className="w-full border border-gray-300 rounded px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                <input 
                  type="text" 
                  value={data.newsletter.subtitle} 
                  onChange={e => updateNestedField('newsletter', 'subtitle', e.target.value)} 
                  className="w-full border border-gray-300 rounded px-3 py-2" 
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">About Section (Column 1)</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input 
                  type="text" 
                  value={data.about.title} 
                  onChange={e => updateNestedField('about', 'title', e.target.value)} 
                  className="w-full border border-gray-300 rounded px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea 
                  value={data.about.description} 
                  onChange={e => updateNestedField('about', 'description', e.target.value)} 
                  className="w-full border border-gray-300 rounded px-3 py-2" 
                  rows={4}
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Contact Info (Column 4)</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input 
                  type="text" 
                  value={data.contactInfo.title} 
                  onChange={e => updateNestedField('contactInfo', 'title', e.target.value)} 
                  className="w-full border border-gray-300 rounded px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input 
                  type="text" 
                  value={data.contactInfo.phone} 
                  onChange={e => updateNestedField('contactInfo', 'phone', e.target.value)} 
                  className="w-full border border-gray-300 rounded px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input 
                  type="text" 
                  value={data.contactInfo.email} 
                  onChange={e => updateNestedField('contactInfo', 'email', e.target.value)} 
                  className="w-full border border-gray-300 rounded px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <textarea 
                  value={data.contactInfo.address} 
                  onChange={e => updateNestedField('contactInfo', 'address', e.target.value)} 
                  className="w-full border border-gray-300 rounded px-3 py-2" 
                  rows={2}
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Bottom Bar & Floating Buttons</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Copyright Text</label>
                <input 
                  type="text" 
                  value={data.copyright} 
                  onChange={e => setData(prev => ({ ...prev, copyright: e.target.value }))} 
                  className="w-full border border-gray-300 rounded px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number (include country code, no +)</label>
                <input 
                  type="text" 
                  value={data.whatsappNumber} 
                  onChange={e => setData(prev => ({ ...prev, whatsappNumber: e.target.value }))} 
                  className="w-full border border-gray-300 rounded px-3 py-2" 
                  placeholder="1234567890"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Links Columns */}
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Quick Links (Column 2)</h2>
              <button onClick={() => addLink('quickLinks')} className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center">
                <Plus size={16} className="mr-1" /> Add Link
              </button>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Column Title</label>
              <input 
                type="text" 
                value={data.quickLinks.title} 
                onChange={e => updateNestedField('quickLinks', 'title', e.target.value)} 
                className="w-full border border-gray-300 rounded px-3 py-2" 
              />
            </div>
            <div className="space-y-3">
              {data.quickLinks.links.map((link, index) => (
                <div key={index} className="flex gap-2 items-start">
                  <div className="flex-grow space-y-2">
                    <input 
                      type="text" 
                      value={link.label} 
                      onChange={e => updateLink('quickLinks', index, 'label', e.target.value)} 
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                      placeholder="Label"
                    />
                    <input 
                      type="text" 
                      value={link.url} 
                      onChange={e => updateLink('quickLinks', index, 'url', e.target.value)} 
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                      placeholder="URL (# for empty)"
                    />
                  </div>
                  <button onClick={() => removeLink('quickLinks', index)} className="text-red-500 hover:text-red-700 p-2 mt-1">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Customer Support (Column 3)</h2>
              <button onClick={() => addLink('customerSupport')} className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center">
                <Plus size={16} className="mr-1" /> Add Link
              </button>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Column Title</label>
              <input 
                type="text" 
                value={data.customerSupport.title} 
                onChange={e => updateNestedField('customerSupport', 'title', e.target.value)} 
                className="w-full border border-gray-300 rounded px-3 py-2" 
              />
            </div>
            <div className="space-y-3">
              {data.customerSupport.links.map((link, index) => (
                <div key={index} className="flex gap-2 items-start">
                  <div className="flex-grow space-y-2">
                    <input 
                      type="text" 
                      value={link.label} 
                      onChange={e => updateLink('customerSupport', index, 'label', e.target.value)} 
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                      placeholder="Label"
                    />
                    <input 
                      type="text" 
                      value={link.url} 
                      onChange={e => updateLink('customerSupport', index, 'url', e.target.value)} 
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm" 
                      placeholder="URL (# for empty)"
                    />
                  </div>
                  <button onClick={() => removeLink('customerSupport', index)} className="text-red-500 hover:text-red-700 p-2 mt-1">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
