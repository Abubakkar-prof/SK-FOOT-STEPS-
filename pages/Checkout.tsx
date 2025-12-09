import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { Check, CreditCard, Loader2 } from 'lucide-react';

const steps = ['Shipping', 'Payment', 'Confirmation'];

export const Checkout = () => {
  const { items, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', email: '', address: '', city: '', zip: '', cardName: '', cardNumber: '', exp: '', cvc: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 0) {
      setStep(1);
    } else if (step === 1) {
      setLoading(true);
      // Simulate Stripe API call
      setTimeout(() => {
        setLoading(false);
        setStep(2);
        clearCart();
      }, 2000);
    }
  };

  if (items.length === 0 && step !== 2) {
      return <div className="p-20 text-center">Your cart is empty. <br/><button onClick={() => navigate('/catalog')} className="text-blue-600 underline mt-4">Go Shopping</button></div>
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <div className="flex justify-center items-center">
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <div className={`flex items-center gap-2 ${i <= step ? 'text-black font-bold' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${i < step ? 'bg-green-500 border-green-500 text-white' : i === step ? 'border-black' : 'border-gray-200'}`}>
                  {i < step ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                <span>{s}</span>
              </div>
              {i < steps.length - 1 && <div className={`w-12 h-0.5 mx-4 ${i < step ? 'bg-green-500' : 'bg-gray-200'}`} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          {step === 2 ? (
            <div className="text-center py-12 bg-gray-50 rounded-2xl animate-fade-in-up">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Order Confirmed!</h2>
              <p className="text-gray-600 mb-8">Thank you for your purchase. We've sent a confirmation email to {formData.email}.</p>
              <button onClick={() => navigate('/')} className="bg-black text-white px-8 py-3 rounded-lg font-bold">Return Home</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8 animate-fade-in-up">
              {step === 0 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold mb-6">Contact & Shipping</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <input required name="name" placeholder="Full Name" onChange={handleChange} className="col-span-2 border p-3 rounded-lg w-full" />
                    <input required name="email" type="email" placeholder="Email" onChange={handleChange} className="col-span-2 border p-3 rounded-lg w-full" />
                    <input required name="address" placeholder="Address" onChange={handleChange} className="col-span-2 border p-3 rounded-lg w-full" />
                    <input required name="city" placeholder="City" onChange={handleChange} className="border p-3 rounded-lg w-full" />
                    <input required name="zip" placeholder="ZIP Code" onChange={handleChange} className="border p-3 rounded-lg w-full" />
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold mb-6">Payment Method</h2>
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-6">
                    <div className="flex items-center gap-3 mb-4">
                        <CreditCard className="w-5 h-5" />
                        <span className="font-semibold">Credit Card (Secure Stripe Test)</span>
                    </div>
                    <div className="space-y-4">
                        <input required name="cardNumber" placeholder="Card Number (4242 4242 4242 4242)" className="border p-3 rounded-lg w-full bg-white" />
                        <div className="grid grid-cols-2 gap-4">
                            <input required name="exp" placeholder="MM/YY" className="border p-3 rounded-lg w-full bg-white" />
                            <input required name="cvc" placeholder="CVC" className="border p-3 rounded-lg w-full bg-white" />
                        </div>
                    </div>
                  </div>
                </div>
              )}

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" /> : (step === 0 ? 'Continue to Payment' : `Pay $${cartTotal}`)}
              </button>
            </form>
          )}
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 p-6 rounded-2xl h-fit">
          <h3 className="font-bold mb-4 text-lg">Order Summary</h3>
          <div className="space-y-4 mb-4">
            {items.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.quantity}x {item.product.title}</span>
                <span className="font-medium">${item.product.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${cartTotal}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>
            <div className="flex justify-between font-bold text-xl pt-2 border-t mt-2">
              <span>Total</span>
              <span>${cartTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};