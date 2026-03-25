import { ShoppingBag, Search, User, Menu, X, ChevronDown, LogOut } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { auth, logOut } from '../firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { AuthModal } from './AuthModal';
import { CartDrawer } from './CartDrawer';
import { SearchModal } from './SearchModal';
import { Link, useNavigate } from 'react-router-dom';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleUserClick = () => {
    if (user) {
      setIsUserDropdownOpen(!isUserDropdownOpen);
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const handleLogout = async () => {
    try {
      await logOut();
      setIsUserDropdownOpen(false);
    } catch (error) {
      console.error("Error logging out", error);
    }
  };

  const scrollToFooter = (e: React.MouseEvent) => {
    e.preventDefault();
    const footer = document.getElementById('footer');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#eec142] border-b border-[#dcb03a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-[#3e3314] hover:text-black"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center lg:w-1/4">
            <Link to="/" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#3e3314]" style={{ fontFamily: 'Georgia, serif' }}>
              Katariya Trend
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 lg:w-2/4 justify-start pl-8 relative group">
            <Link to="/" className="text-[15px] font-medium text-[#3e3314] hover:text-black transition-colors">Home</Link>
            
            <div className="relative group/shop">
              <button className="text-[15px] font-medium text-[#3e3314] hover:text-black transition-colors flex items-center gap-1 py-4">
                Shop <ChevronDown size={14} />
              </button>
              <div className="absolute left-0 top-full mt-0 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2 opacity-0 invisible group-hover/shop:opacity-100 group-hover/shop:visible transition-all duration-200 z-50">
                <Link to="/category/Home%20Decor" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Home Decor</Link>
                <Link to="/category/Travel%20%26%20Outdoor" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Travel & Outdoor</Link>
                <Link to="/category/Baby%20Accessories" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Baby Accessories</Link>
                <Link to="/category/Fitness%20%26%20Wellness" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Fitness & Wellness</Link>
                <Link to="/category/Fashion%20%26%20Beauty" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Fashion & Beauty</Link>
                <Link to="/category/Home%20%26%20Kitchen" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Home & Kitchen</Link>
                <Link to="/category/Phone%20Accessories" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Phone Accessories</Link>
                <Link to="/category/Pet%20Supplies" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Pet Supplies</Link>
              </div>
            </div>

            <div className="relative group/bestsellers">
              <button className="text-[15px] font-medium text-[#3e3314] hover:text-black transition-colors flex items-center gap-1 py-4">
                BestSellers <ChevronDown size={14} />
              </button>
              <div className="absolute left-0 top-full mt-0 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2 opacity-0 invisible group-hover/bestsellers:opacity-100 group-hover/bestsellers:visible transition-all duration-200 z-50">
                <Link to="/category/Home%20Decor" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Top Home Decor</Link>
                <Link to="/category/Fashion%20%26%20Beauty" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Top Fashion</Link>
                <Link to="/category/Phone%20Accessories" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Top Accessories</Link>
              </div>
            </div>

            <a href="#footer" onClick={scrollToFooter} className="text-[15px] font-medium text-[#3e3314] hover:text-black transition-colors">Contact</a>
            
            <div className="relative group/more">
              <button className="text-[15px] font-medium text-[#3e3314] hover:text-black transition-colors flex items-center gap-1 py-4">
                More <ChevronDown size={14} />
              </button>
              <div className="absolute left-0 top-full mt-0 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2 opacity-0 invisible group-hover/more:opacity-100 group-hover/more:visible transition-all duration-200 z-50">
                <a href="#footer" onClick={scrollToFooter} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">About Us</a>
                <a href="#footer" onClick={scrollToFooter} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">FAQ</a>
                <a href="#footer" onClick={scrollToFooter} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Policies</a>
              </div>
            </div>
          </nav>

          {/* Icons */}
          <div className="flex items-center justify-end space-x-5 lg:w-1/4">
            <button onClick={() => setIsSearchOpen(true)} className="text-[#3e3314] hover:text-black transition-colors">
              <Search size={22} strokeWidth={1.5} />
            </button>
            
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={handleUserClick} 
                className="text-[#3e3314] hover:text-black transition-colors flex items-center gap-2"
              >
                {user && user.photoURL ? (
                  <img src={user.photoURL} alt="Profile" className="w-6 h-6 rounded-full border border-[#3e3314]" referrerPolicy="no-referrer" />
                ) : (
                  <User size={22} strokeWidth={1.5} />
                )}
              </button>

              {/* User Dropdown */}
              {isUserDropdownOpen && user && (
                <div className="absolute right-0 mt-3 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-100 mb-1">
                    <p className="text-sm font-medium text-gray-900 truncate">{user.displayName || 'User'}</p>
                    <p className="text-xs text-gray-500 truncate">
                      {user.email?.endsWith('@shoponic.app') ? user.email.replace('@shoponic.app', '') : user.email}
                    </p>
                  </div>
                  <Link to="/" onClick={() => setIsUserDropdownOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">My Profile</Link>
                  <Link to="/" onClick={() => setIsUserDropdownOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">My Orders</Link>
                  <button 
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 mt-1 border-t border-gray-100 pt-2"
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            <button onClick={() => setIsCartOpen(true)} className="text-[#3e3314] hover:text-black transition-colors relative">
              <ShoppingBag size={22} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-[#eec142] border-t border-[#dcb03a] absolute w-full z-50">
          <div className="px-4 pt-2 pb-6 space-y-1 shadow-lg">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-[#3e3314] border-b border-[#dcb03a]">Home</Link>
            
            <div className="border-b border-[#dcb03a]">
              <div className="px-3 py-3 text-base font-medium text-[#3e3314] flex justify-between items-center">
                Shop <ChevronDown size={16} />
              </div>
              <div className="pl-6 pb-2 space-y-2">
                <Link to="/category/Home%20Decor" onClick={() => setIsMenuOpen(false)} className="block py-2 text-sm text-[#3e3314]">Home Decor</Link>
                <Link to="/category/Travel%20%26%20Outdoor" onClick={() => setIsMenuOpen(false)} className="block py-2 text-sm text-[#3e3314]">Travel & Outdoor</Link>
                <Link to="/category/Baby%20Accessories" onClick={() => setIsMenuOpen(false)} className="block py-2 text-sm text-[#3e3314]">Baby Accessories</Link>
                <Link to="/category/Fitness%20%26%20Wellness" onClick={() => setIsMenuOpen(false)} className="block py-2 text-sm text-[#3e3314]">Fitness & Wellness</Link>
                <Link to="/category/Fashion%20%26%20Beauty" onClick={() => setIsMenuOpen(false)} className="block py-2 text-sm text-[#3e3314]">Fashion & Beauty</Link>
              </div>
            </div>

            <div className="border-b border-[#dcb03a]">
              <div className="px-3 py-3 text-base font-medium text-[#3e3314] flex justify-between items-center">
                BestSellers <ChevronDown size={16} />
              </div>
              <div className="pl-6 pb-2 space-y-2">
                <Link to="/category/Home%20Decor" onClick={() => setIsMenuOpen(false)} className="block py-2 text-sm text-[#3e3314]">Top Home Decor</Link>
                <Link to="/category/Fashion%20%26%20Beauty" onClick={() => setIsMenuOpen(false)} className="block py-2 text-sm text-[#3e3314]">Top Fashion</Link>
              </div>
            </div>

            <a href="#footer" onClick={scrollToFooter} className="block px-3 py-3 text-base font-medium text-[#3e3314] border-b border-[#dcb03a]">Contact</a>
            
            <div>
              <div className="px-3 py-3 text-base font-medium text-[#3e3314] flex justify-between items-center">
                More <ChevronDown size={16} />
              </div>
              <div className="pl-6 pb-2 space-y-2">
                <a href="#footer" onClick={scrollToFooter} className="block py-2 text-sm text-[#3e3314]">About Us</a>
                <a href="#footer" onClick={scrollToFooter} className="block py-2 text-sm text-[#3e3314]">FAQ</a>
              </div>
            </div>
          </div>
        </div>
      )}

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onLoginClick={() => setIsAuthModalOpen(true)}
      />

      <SearchModal 
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </header>
  );
}
