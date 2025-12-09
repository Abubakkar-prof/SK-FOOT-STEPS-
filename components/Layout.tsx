import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, User, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { itemCount, toggleCart } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const { wishlist } = useWishlist();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? "text-black font-semibold" : "text-gray-500 hover:text-black";

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className="sticky top-0 z-40 w-full backdrop-blur-md flex-none transition-colors duration-500 lg:z-50 lg:border-b lg:border-slate-900/10 bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4 border-b border-slate-900/10 lg:border-0 flex items-center justify-between">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold tracking-tighter mr-8 flex items-center gap-2">
                <span className="bg-black text-white px-2 py-1 rounded">SC</span> SoleCraft
              </Link>
              <nav className="hidden lg:flex space-x-8 text-sm font-medium">
                <Link to="/" className={isActive('/')}>Home</Link>
                <Link to="/catalog" className={isActive('/catalog')}>Shop All</Link>
                <Link to="/catalog?category=Running" className={isActive('/catalog?category=Running')}>Running</Link>
                <Link to="/catalog?category=Casual" className={isActive('/catalog?category=Casual')}>Casual</Link>
              </nav>
            </div>
            
            <div className="flex items-center space-x-4 sm:space-x-6">
              <div className="hidden md:flex items-center relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3" />
                <input 
                  type="text" 
                  placeholder="Search shoes..." 
                  className="pl-10 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-black/5 w-64 transition-all"
                />
              </div>

              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium hidden md:block">Hi, {user?.name}</span>
                  {user?.role === 'admin' && (
                    <Link to="/admin" className="text-sm font-medium text-accent-600 hover:text-accent-500">Admin</Link>
                  )}
                  <button onClick={logout} className="text-sm text-gray-500 hover:text-black">Logout</button>
                </div>
              ) : (
                <Link to="/auth" className="hidden lg:block text-sm font-medium text-gray-500 hover:text-black">Sign In</Link>
              )}

              <Link to="/wishlist" className="relative group p-2">
                <Heart className="w-6 h-6 text-gray-700 group-hover:text-black transition-colors" />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
              </Link>

              <button 
                onClick={() => toggleCart(true)}
                className="relative group p-2"
              >
                <ShoppingBag className="w-6 h-6 text-gray-700 group-hover:text-black transition-colors" />
                {itemCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-accent-600 rounded-full">
                    {itemCount}
                  </span>
                )}
              </button>

              <button 
                className="lg:hidden p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b shadow-xl p-4 animate-fade-in-up">
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="text-lg font-medium p-2 hover:bg-gray-50 rounded" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
              <Link to="/catalog" className="text-lg font-medium p-2 hover:bg-gray-50 rounded" onClick={() => setIsMobileMenuOpen(false)}>Shop All</Link>
              <Link to="/wishlist" className="text-lg font-medium p-2 hover:bg-gray-50 rounded" onClick={() => setIsMobileMenuOpen(false)}>My Wishlist</Link>
              <hr />
              {!isAuthenticated && <Link to="/auth" className="text-lg font-medium p-2 hover:bg-gray-50 rounded">Sign In</Link>}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold mb-4 tracking-tighter">SoleCraft</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Engineered for comfort. Designed for life. The premium choice for footwear enthusiasts worldwide.
            </p>
            <div className="flex space-x-4">
              {/* Social placeholders */}
              <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer">X</div>
              <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer">In</div>
              <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer">Fb</div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-6 text-lg">Shop</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><Link to="/catalog" className="hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link to="/catalog" className="hover:text-white transition-colors">Best Sellers</Link></li>
              <li><Link to="/catalog" className="hover:text-white transition-colors">Sale</Link></li>
              <li><Link to="/catalog" className="hover:text-white transition-colors">Collections</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-6 text-lg">Support</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-6 text-lg">Stay in the loop</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe to receive news, access to exclusive deals, and more.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Enter your email" className="bg-gray-800 border-none rounded-lg px-4 py-3 text-sm w-full focus:ring-1 focus:ring-white outline-none" />
              <button className="bg-white text-black px-6 py-3 rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} SoleCraft Inc. All rights reserved.
        </div>
      </footer>
    </div>
  );
};