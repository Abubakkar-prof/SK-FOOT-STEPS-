import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, RefreshCw, Zap, TrendingUp } from 'lucide-react';
import { products, getProducts } from '../services/mockData';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';

export const Home = () => {
  const [featured, setFeatured] = useState<Product[]>([]);

  useEffect(() => {
    getProducts().then(all => setFeatured(all.slice(0, 4)));
  }, []);

  return (
    <div className="pb-16">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-gray-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2012&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80" />
        </div>

        <div className="relative z-10 container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up text-center lg:text-left">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-accent-500 uppercase bg-accent-500/10 rounded-full border border-accent-500/20">
              New Collection 2024
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-6 leading-tight">
              Run <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Beyond.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Experience the next generation of running technology. Engineered for speed, designed for comfort, and built for the long run.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/catalog" className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all hover:scale-105">
                Shop New Arrivals
              </Link>
              <Link to="/catalog?category=Running" className="bg-white/10 backdrop-blur border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
                Explore Tech
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10">
           <h2 className="text-3xl font-bold tracking-tight">Shop by Category</h2>
           <Link to="/catalog" className="text-sm font-medium underline underline-offset-4 hover:text-accent-600 mt-2 md:mt-0">View all categories</Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/catalog?category=Running" className="group relative h-96 overflow-hidden rounded-3xl">
            <img src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1974&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Running" />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-8 left-8">
              <h3 className="text-3xl font-bold text-white mb-2">Running</h3>
              <div className="flex items-center text-white/90 text-sm font-medium group-hover:translate-x-2 transition-transform">
                Shop Now <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </div>
          </Link>
          <Link to="/catalog?category=Casual" className="group relative h-96 overflow-hidden rounded-3xl">
            <img src="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1996&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Casual" />
             <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-8 left-8">
              <h3 className="text-3xl font-bold text-white mb-2">Casual</h3>
              <div className="flex items-center text-white/90 text-sm font-medium group-hover:translate-x-2 transition-transform">
                Shop Now <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </div>
          </Link>
          <Link to="/catalog?category=Boots" className="group relative h-96 overflow-hidden rounded-3xl">
            <img src="https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1974&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Boots" />
             <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-8 left-8">
              <h3 className="text-3xl font-bold text-white mb-2">Boots</h3>
              <div className="flex items-center text-white/90 text-sm font-medium group-hover:translate-x-2 transition-transform">
                Shop Now <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tight">Trending Now</h2>
            <p className="text-gray-500 text-lg">Our most coveted styles, featuring the latest in comfort technology and sustainable materials.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-16 text-center">
             <Link to="/catalog" className="inline-block border-b-2 border-black pb-1 text-lg font-bold hover:text-accent-600 hover:border-accent-600 transition-colors">View all products</Link>
          </div>
        </div>
      </section>

      {/* Feature Split Section */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="bg-black rounded-[3rem] overflow-hidden text-white grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 lg:p-24 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-accent-500 font-bold mb-6">
                    <Zap className="w-5 h-5" />
                    <span>SOLE TECHNOLOGY</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">CloudWalk™ Foam</h2>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                    Our proprietary foam technology delivers 40% more energy return than standard EVA. 
                    It adapts to your stride, providing personalized cushioning that lasts mile after mile.
                </p>
                <ul className="space-y-4 mb-10">
                    <li className="flex items-center gap-3 text-lg">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"><Truck className="w-4 h-4" /></div>
                        Ultra-lightweight composition
                    </li>
                    <li className="flex items-center gap-3 text-lg">
                         <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"><ShieldCheck className="w-4 h-4" /></div>
                        Impact absorption zones
                    </li>
                    <li className="flex items-center gap-3 text-lg">
                         <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"><TrendingUp className="w-4 h-4" /></div>
                        Enhanced durability
                    </li>
                </ul>
                <Link to="/catalog" className="bg-white text-black px-8 py-3 rounded-full font-bold w-fit hover:bg-gray-200 transition-colors">
                    Learn More
                </Link>
            </div>
            <div className="relative h-96 lg:h-auto">
                <img 
                    src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1964&auto=format&fit=crop" 
                    className="absolute inset-0 w-full h-full object-cover" 
                    alt="Technology"
                />
            </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 py-12 border-t">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
          <div className="flex flex-col items-center p-6">
            <Truck className="w-10 h-10 text-gray-900 mb-4" />
            <h3 className="font-bold text-lg mb-2">Free Global Shipping</h3>
            <p className="text-gray-500 text-sm">On all orders over $150</p>
          </div>
          <div className="flex flex-col items-center p-6">
            <ShieldCheck className="w-10 h-10 text-gray-900 mb-4" />
            <h3 className="font-bold text-lg mb-2">Secure Payment</h3>
            <p className="text-gray-500 text-sm">Encrypted transactions</p>
          </div>
          <div className="flex flex-col items-center p-6">
            <RefreshCw className="w-10 h-10 text-gray-900 mb-4" />
            <h3 className="font-bold text-lg mb-2">30 Days Return</h3>
            <p className="text-gray-500 text-sm">Hassle-free return policy</p>
          </div>
        </div>
      </section>
    </div>
  );
};