import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductBySlug, getProducts } from '../services/mockData';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Star, Truck, Shield, Check, Heart, Share2, Info, RefreshCw } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';

export const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    if (slug) {
      getProductBySlug(slug).then(p => {
        setProduct(p || null);
        if (p) {
          setSelectedColor(p.variants[0].color);
          setSelectedImage(0);
          setSelectedSize('');
          
          // Load related products
          getProducts().then(all => {
             const others = all.filter(item => item.category === p.category && item.id !== p.id).slice(0, 4);
             setRelated(others);
          });
        }
      });
    }
  }, [slug]);

  if (!product) return <div className="h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div></div>;

  const sizes = Array.from(new Set(product.variants.map(v => v.size))).sort((a,b) => Number(a) - Number(b));
  const colors = Array.from(new Set(product.variants.map(v => v.color)));
  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    const variant = product.variants.find(v => v.size === selectedSize && v.color === selectedColor);
    if (variant) {
      addToCart(product, variant, 1);
    }
  };

  const isOutOfStock = (size: string) => {
    const v = product.variants.find(v => v.size === size && v.color === selectedColor);
    return !v || v.stock === 0;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Breadcrumbs */}
      <div className="text-sm text-gray-500 mb-8 flex gap-2">
        <Link to="/" className="hover:text-black">Home</Link> / 
        <Link to="/catalog" className="hover:text-black">Catalog</Link> / 
        <span className="text-black">{product.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        {/* Images Grid */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden relative group">
            <img 
              src={product.images[selectedImage]} 
              alt={product.title} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute top-4 right-4 flex gap-3">
                 <button className="bg-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform">
                    <Share2 className="w-5 h-5 text-gray-700" />
                 </button>
                 <button 
                    onClick={() => toggleWishlist(product)}
                    className="bg-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform"
                 >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
                 </button>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-black opacity-100' : 'border-transparent opacity-70 hover:opacity-100'}`}
              >
                <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-2">
            <span className="text-accent-600 font-bold tracking-wider text-sm uppercase">{product.category}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">{product.title}</h1>
          
          <div className="flex items-center gap-6 mb-8">
             <div className="text-3xl font-bold">${product.price}</div>
             <div className="h-8 w-px bg-gray-200"></div>
             <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-3 py-1 rounded-lg transition-colors">
                <div className="flex text-yellow-400">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                </div>
                <span className="text-gray-500 text-sm underline decoration-gray-300">{product.reviews.length} reviews</span>
             </div>
          </div>

          <p className="text-gray-600 text-lg mb-8 leading-relaxed font-light">{product.description}</p>

          <div className="space-y-8 mb-8">
            {/* Color Selection */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">Select Color: <span className="text-gray-500 font-normal normal-case">{selectedColor}</span></h3>
              <div className="flex gap-3">
                {colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-6 py-2 border rounded-full text-sm font-medium transition-all ${selectedColor === color ? 'bg-black text-white border-black scale-105' : 'bg-white text-gray-900 border-gray-200 hover:border-gray-900'}`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <div className="flex justify-between items-center mb-3">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">Select Size</h3>
                  <button className="text-sm text-gray-500 underline flex items-center gap-1 hover:text-black"><Info className="w-3 h-3"/> Size Guide</button>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                {sizes.map(size => {
                  const oos = isOutOfStock(size);
                  return (
                    <button
                      key={size}
                      disabled={oos}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 rounded-lg text-sm font-medium border transition-all 
                        ${selectedSize === size ? 'border-black bg-black text-white shadow-lg' : 'border-gray-200 hover:border-black'} 
                        ${oos ? 'opacity-40 cursor-not-allowed bg-gray-50 decoration-slate-400 line-through' : ''}`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex gap-4 mb-8">
             <button 
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className="flex-1 bg-black text-white py-5 rounded-full font-bold text-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-1 shadow-xl hover:shadow-2xl"
            >
              {!selectedSize ? 'Select Size' : 'Add to Cart'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 bg-gray-50 p-6 rounded-2xl">
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-black" />
                <span>Free shipping over $150</span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-black" />
                <span>2 year warranty included</span>
              </div>
               <div className="flex items-center gap-3">
                <RefreshCw className="w-5 h-5 text-black" />
                <span>Free 30-day returns</span>
              </div>
               <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-black" />
                <span>Authenticity Guaranteed</span>
              </div>
            </div>
        </div>
      </div>

      {/* Tabs / Info Sections */}
      <div className="border-t pt-16 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
              <h3 className="text-2xl font-bold mb-6">Product Features</h3>
              <ul className="space-y-4">
                  {product.features.map(f => (
                      <li key={f} className="flex items-start gap-3">
                          <div className="bg-green-100 p-1 rounded-full mt-0.5"><Check className="w-3 h-3 text-green-700" /></div>
                          <span className="text-gray-700">{f}</span>
                      </li>
                  ))}
              </ul>
          </div>
          <div className="md:col-span-8">
              <h3 className="text-2xl font-bold mb-6">Reviews ({product.reviews.length})</h3>
              <div className="space-y-6">
                  {product.reviews.map(review => (
                      <div key={review.id} className="bg-gray-50 p-6 rounded-2xl">
                          <div className="flex justify-between items-start mb-2">
                              <div>
                                  <div className="font-bold">{review.username}</div>
                                  <div className="text-xs text-gray-500">{review.date}</div>
                              </div>
                              <div className="flex">
                                  {[...Array(5)].map((_, i) => (
                                      <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                                  ))}
                              </div>
                          </div>
                          <p className="text-gray-700">{review.text}</p>
                      </div>
                  ))}
                  {product.reviews.length === 0 && <p className="text-gray-500">No reviews yet.</p>}
              </div>
          </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
          <div className="border-t mt-24 pt-16">
              <h2 className="text-3xl font-bold mb-12">You might also like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {related.map(p => (
                      <ProductCard key={p.id} product={p} />
                  ))}
              </div>
          </div>
      )}

    </div>
  );
};