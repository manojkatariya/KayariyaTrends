export function PromoBanner() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Banner 1 */}
          <div className="relative overflow-hidden bg-gray-100 h-80 group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=1000" 
              alt="Winter Collection" 
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="absolute inset-0 flex flex-col justify-center p-8 sm:p-12">
              <span className="text-white text-sm font-bold tracking-wider uppercase mb-2">Mid-Season Sale</span>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">Winter<br/>Collection</h3>
              <a href="#" className="text-white font-medium underline underline-offset-4 hover:text-gray-200 w-fit">
                Discover Now
              </a>
            </div>
          </div>

          {/* Banner 2 */}
          <div className="relative overflow-hidden bg-gray-100 h-80 group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=1000" 
              alt="Accessories" 
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="absolute inset-0 flex flex-col justify-center p-8 sm:p-12 items-end text-right">
              <span className="text-white text-sm font-bold tracking-wider uppercase mb-2">New Arrivals</span>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">Premium<br/>Accessories</h3>
              <a href="#" className="text-white font-medium underline underline-offset-4 hover:text-gray-200 w-fit">
                Shop Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
