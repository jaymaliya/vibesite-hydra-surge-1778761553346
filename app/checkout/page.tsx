'use client';

import { useState, useEffect } from 'react';

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function Checkout() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handlePayment = async () => {
    setLoading(true);

    try {
      const response = await fetch('/api/payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: 149900,
          currency: 'INR',
          productName: 'Hydra Surge Pro Bottle',
        }),
      });

      const order = await response.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'Hydra Surge',
        description: 'Hydra Surge Pro Bottle',
        order_id: order.id,
        handler: function (response: any) {
          alert('Payment successful! Order ID: ' + response.razorpay_order_id);
          window.location.href = '/';
        },
        prefill: {
          name: '',
          email: '',
          contact: '',
        },
        theme: {
          color: '#00ff41',
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center px-6 py-12">
      <div className="max-w-2xl w-full">
        <div className="glass-card p-8 md:p-12 border-2 border-[#00ff41]">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#00ff41] to-[#00d9ff] rounded-sm flex items-center justify-center font-bold text-[#0a0a0a] text-2xl">
                HS
              </div>
              <span className="font-bebas text-3xl tracking-wider">HYDRA SURGE</span>
            </div>
            <h1 className="font-bebas text-5xl mb-2">CHECKOUT</h1>
            <p className="text-gray-400">Complete your order</p>
          </div>

          <div className="bg-[#111111] p-6 rounded-sm mb-8 border border-[#333333]">
            <h2 className="font-bebas text-2xl mb-4 text-[#00ff41]">ORDER SUMMARY</h2>
            <div className="flex justify-between items-center mb-3">
              <span>Hydra Surge Pro Bottle</span>
              <span>₹1,499</span>
            </div>
            <div className="flex justify-between items-center mb-3 text-[#00ff41]">
              <span>Discount (40%)</span>
              <span>-₹1,000</span>
            </div>
            <div className="flex justify-between items-center mb-3">
              <span>Shipping</span>
              <span className="text-[#00ff41]">FREE</span>
            </div>
            <div className="border-t border-[#333333] my-4"></div>
            <div className="flex justify-between items-center font-bold text-xl">
              <span>Total</span>
              <span className="text-[#00ff41]">₹1,499</span>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <div className="w-6 h-6 bg-[#00ff41]/20 rounded-full flex items-center justify-center text-[#00ff41]">✓</div>
              <span>Free Shipping on All Orders</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <div className="w-6 h-6 bg-[#00ff41]/20 rounded-full flex items-center justify-center text-[#00ff41]">✓</div>
              <span>30-Day Easy Returns</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <div className="w-6 h-6 bg-[#00ff41]/20 rounded-full flex items-center justify-center text-[#00ff41]">✓</div>
              <span>Lifetime Warranty</span>
            </div>
          </div>

          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#00ff41] to-[#00d9ff] text-[#0a0a0a] py-4 font-bold text-lg hover:shadow-[0_0_40px_rgba(0,255,65,0.6)] transition-all duration-300 uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : 'Proceed to Payment'}
          </button>

          <p className="text-center text-sm text-gray-500 mt-6">
            Secure payment powered by Razorpay
          </p>
        </div>
      </div>
    </div>
  );
}