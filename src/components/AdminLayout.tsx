import { useEffect, useState } from 'react';
import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import { auth, signInWithGoogle, logOut } from '../firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { LayoutDashboard, Package, Tags, Users, LogOut, Loader2, Image as ImageIcon, Megaphone, Type, Video, Grid, Tag, Star, MessageSquareQuote, HelpCircle, PanelBottom } from 'lucide-react';

export function AdminLayout() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="animate-spin text-black" size={48} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
          <h2 className="text-2xl font-bold mb-6">Admin Login</h2>
          <p className="text-gray-500 mb-8">Please sign in with your authorized Google account to access the admin dashboard.</p>
          <button
            onClick={signInWithGoogle}
            className="w-full bg-black text-white font-medium py-3 px-4 rounded hover:bg-gray-800 transition-colors"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  const navItems = [
    { path: '/admin', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { path: '/admin/announcement', icon: <Megaphone size={20} />, label: 'Announcement Bar' },
    { path: '/admin/marquee', icon: <Type size={20} />, label: 'Press Marquee' },
    { path: '/admin/shop-by-videos', icon: <Video size={20} />, label: 'Shop by Videos' },
    { path: '/admin/collections', icon: <Grid size={20} />, label: 'Collections' },
    { path: '/admin/sale-banner', icon: <Tag size={20} />, label: 'Sale Banner' },
    { path: '/admin/featured-collection', icon: <Star size={20} />, label: 'Featured Collection' },
    { path: '/admin/testimonials', icon: <MessageSquareQuote size={20} />, label: 'Testimonials' },
    { path: '/admin/faq', icon: <HelpCircle size={20} />, label: 'FAQ' },
    { path: '/admin/footer', icon: <PanelBottom size={20} />, label: 'Footer' },
    { path: '/admin/banners', icon: <ImageIcon size={20} />, label: 'Banners' },
    { path: '/admin/products', icon: <Package size={20} />, label: 'Products' },
    { path: '/admin/categories', icon: <Tags size={20} />, label: 'Categories' },
    { path: '/admin/users', icon: <Users size={20} />, label: 'Users' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <Link to="/" className="text-xl font-bold tracking-tighter">KATARIYA TREND ADMIN</Link>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
                  isActive 
                    ? 'bg-black text-white' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-black'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3 mb-4 px-2">
            <img src={user.photoURL || ''} alt="Profile" className="w-8 h-8 rounded-full" />
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-gray-900 truncate">{user.displayName}</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
            </div>
          </div>
          <button
            onClick={logOut}
            className="flex items-center space-x-3 w-full px-4 py-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
