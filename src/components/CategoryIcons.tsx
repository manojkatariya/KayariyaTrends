import { Sofa, Luggage, Baby, Dumbbell, UtensilsCrossed, Smartphone, PawPrint } from 'lucide-react';
import { Link } from 'react-router-dom';

const BeautyIcon = ({ size = 24, strokeWidth = 2, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="4" y="10" width="6" height="10" rx="1" />
    <path d="M7 10V6" />
    <path d="M5 6h4" />
    <rect x="14" y="14" width="6" height="6" rx="1" />
    <path d="M15 14v-2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2" />
  </svg>
);

const categories = [
  { name: 'Home Decor', color: '#a8e67b', icon: Sofa },
  { name: 'Travel &\nOutdoor', color: '#ff7675', icon: Luggage },
  { name: 'Baby\nAccessories', color: '#7ed6df', icon: Baby },
  { name: 'Fitness &\nWellness', color: '#f8a5c2', icon: Dumbbell },
  { name: 'Fashion &\nBeauty', color: '#f3a683', icon: BeautyIcon },
  { name: 'Home &\nKitchen', color: '#f368e0', icon: UtensilsCrossed },
  { name: 'Phone\nAccessories', color: '#fbc531', icon: Smartphone },
  { name: 'Pet\nSupplies', color: '#4cd137', icon: PawPrint },
];

export function CategoryIcons() {
  return (
    <div className="w-full bg-white py-10 border-b border-gray-100 overflow-x-auto hide-scrollbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-max">
        <div className="flex justify-between items-start gap-6 lg:gap-8">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            const categoryUrl = encodeURIComponent(cat.name.replace(/\n/g, ' '));
            return (
              <Link to={`/category/${categoryUrl}`} key={index} className="flex flex-col items-center w-24 cursor-pointer group">
                <div 
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-[1.5px] border-black flex items-center justify-center mb-3 transition-transform group-hover:scale-105 shadow-sm"
                  style={{ backgroundColor: cat.color }}
                >
                  <Icon size={40} strokeWidth={1.5} className="text-black" />
                </div>
                <span className="text-[13px] sm:text-[14px] font-bold text-black text-center leading-tight whitespace-pre-line">
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
