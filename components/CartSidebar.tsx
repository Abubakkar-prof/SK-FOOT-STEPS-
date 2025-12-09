import React from 'react';
import { useCart } from '../context/CartContext';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CartSidebar = () => {
  const { isCartOpen, toggleCart, items, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => toggleCart(false)} />
      
      <div className="absolute inset-y-0 right-0 max-w-md w-full flex">
        <div className="w-full bg-white shadow-xl flex flex-col h-full animate-slide-in-right">
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-xl font-bold">Shopping Cart</h2>
            <button onClick={() => toggleCart(false)} className="p-2 hover:bg-gray-100 rounded-full">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 mb-4">Your cart is empty.</p>
                <button onClick={() => toggleCart(false)} className="text-accent-600 font-medium hover:underline">
                  Continue Shopping
                </button>
              </div>
            ) : (
              items.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={item.product.images[0]} alt={item.product.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-medium line-clamp-1">{item.product.title}</h3>
                      <p className="text-sm text-gray-500">{item.variant.color} / Size {item.variant.size}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border rounded-lg">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-gray-50"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-2 text-sm font-medium">{item.quantity}</span>
                        <button 
                           onClick={() => updateQuantity(item.id, item.quantity + 1)}
                           className="p-1 hover:bg-gray-50"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-medium">${item.product.price * item.quantity}</span>
                        <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:bg-red-50 p-1 rounded">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="border-t p-6 bg-gray-50 space-y-4">
            <div className="flex justify-between text-lg font-bold">
              <span>Subtotal</span>
              <span>${cartTotal}</span>
            </div>
            <p className="text-xs text-gray-500 text-center">Shipping & taxes calculated at checkout</p>
            <Link 
              to="/checkout"
              onClick={() => toggleCart(false)}
              className={`block w-full bg-black text-white text-center py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors ${items.length === 0 ? 'opacity-50 pointer-events-none' : ''}`}
            >
              Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};