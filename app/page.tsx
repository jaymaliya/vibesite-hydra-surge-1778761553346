'use client';

import { useState } from 'react';

export default function Home() {
  const [selectedImage, setSelectedImage] = useState('/product-1.jpeg');
  
  const productImages = [
    '/product-1.jpeg',
    '/product-2.jpeg',
    '/product-3.jpeg',
    '/product-4.jpeg'
  ];

  return (
    <main className="bg-[#0a0a0a] text-white overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#00ff41]/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#00ff41] to-[#00d9ff] rounded-sm flex items-center justify-center font-bold text-[#0a0a0a] text-xl">
              HS
            </div>
            <span className="font-bebas text-2xl tracking-wider">HYDRA SURGE</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#product" className="hover:text-[#00ff41] transition-colors duration-300">Shop</a>
            <a href="#benefits" className="hover:text-[#00ff41] transition-colors duration-300">Features</a>
            <a href="#testimonials" className="hover:text-[#00ff41] transition-colors duration-300">Reviews</a>
            <button className="bg-gradient-to-r from-[#00ff41] to-[#00d9ff] text-[#0a0a0a] px-8 py-3 font-bold hover:shadow-[0_0_30px_rgba(0,255,65,0.5)] transition-all duration-300 uppercase tracking-wider">
              Buy Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section - Full Bleed with Overlay */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 hero-section">
        <div className="absolute inset-0 z-0">
          <img 
            src="/product-1.jpeg" 
            alt="Hydra Surge Pro Bottle" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-[#0a0a0a]/80 to-[#0a0a0a]"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="inline-block mb-6 px-6 py-2 bg-[#00ff41]/10 border border-[#00ff41] backdrop-blur-sm">
            <span className="text-[#00ff41] font-bold tracking-widest text-sm">10,000+ HAPPY CUSTOMERS</span>
          </div>
          
          <h1 className="font-bebas text-7xl md:text-9xl mb-6 leading-none tracking-tight hero-title">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff41] via-[#00d9ff] to-[#ff006e]">
              DRINK BOLD.
            </span>
            <br />
            <span className="text-white">STAY UNSTOPPABLE.</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-gray-300 leading-relaxed hero-subtitle">
            Experience hydration engineered for performance. Hydra Surge keeps you electric, focused, and relentless—whether you're crushing workouts or conquering your day.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center hero-cta">
            <button className="bg-gradient-to-r from-[#00ff41] to-[#00d9ff] text-[#0a0a0a] px-10 py-4 font-bold text-lg hover:shadow-[0_0_40px_rgba(0,255,65,0.6)] transition-all duration-300 uppercase tracking-wider glow-button">
              Shop Now
            </button>
            <button className="border-2 border-[#00ff41] text-[#00ff41] px-10 py-4 font-bold text-lg hover:bg-[#00ff41]/10 transition-all duration-300 uppercase tracking-wider">
              Learn More
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
          <div className="w-6 h-10 border-2 border-[#00ff41] rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-[#00ff41] rounded-full animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* Problem/Lifestyle Section */}
      <section className="relative py-24 px-6 diagonal-section-top">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="lifestyle-content">
              <h2 className="font-bebas text-5xl md:text-6xl mb-6 leading-tight">
                ENGINEERED FOR THE
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff41] to-[#00d9ff]"> RELENTLESS</span>
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Your hydration shouldn't hold you back. Whether you're powering through intense training sessions, navigating back-to-back meetings, or exploring the great outdoors—your water bottle needs to match your energy.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Hydra Surge is built for those who refuse to settle. No compromises. No excuses. Just pure, unstoppable performance.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 lifestyle-grid">
              <div className="glass-card p-6 hover:border-[#00ff41] transition-all duration-300">
                <div className="text-4xl mb-3">💪</div>
                <h3 className="font-bold text-xl mb-2">Peak Performance</h3>
                <p className="text-sm text-gray-400">Built for athletes who demand excellence</p>
              </div>
              <div className="glass-card p-6 hover:border-[#00ff41] transition-all duration-300">
                <div className="text-4xl mb-3">🌍</div>
                <h3 className="font-bold text-xl mb-2">Planet First</h3>
                <p className="text-sm text-gray-400">Sustainable without sacrifice</p>
              </div>
              <div className="glass-card p-6 hover:border-[#00ff41] transition-all duration-300">
                <div className="text-4xl mb-3">🔥</div>
                <h3 className="font-bold text-xl mb-2">Bold Design</h3>
                <p className="text-sm text-gray-400">Stand out from the ordinary</p>
              </div>
              <div className="glass-card p-6 hover:border-[#00ff41] transition-all duration-300">
                <div className="text-4xl mb-3">⚡</div>
                <h3 className="font-bold text-xl mb-2">Zero Limits</h3>
                <p className="text-sm text-gray-400">Engineered for extremes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="product" className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 product-header">
            <h2 className="font-bebas text-6xl md:text-7xl mb-4">
              HYDRA SURGE
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff41] to-[#00d9ff]"> PRO BOTTLE</span>
            </h2>
            <p className="text-xl text-gray-300">Fearless hydration that lasts</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Product Images */}
            <div className="product-gallery">
              <div className="mb-6 overflow-hidden bg-[#111111] rounded-sm border border-[#333333] hover:border-[#00ff41] transition-all duration-300">
                <img 
                  src={selectedImage} 
                  alt="Hydra Surge Pro Bottle" 
                  className="w-full h-auto transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {productImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`border-2 overflow-hidden transition-all duration-300 ${
                      selectedImage === img 
                        ? 'border-[#00ff41] shadow-[0_0_20px_rgba(0,255,65,0.4)]' 
                        : 'border-[#333333] hover:border-[#00d9ff]'
                    }`}
                  >
                    <img src={img} alt={`Product view ${idx + 1}`} className="w-full h-auto" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="product-details">
              <div className="glass-card p-8">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-[#00ff41] text-xl">
                    ★★★★★
                  </div>
                  <span className="text-gray-400">(2,847 reviews)</span>
                </div>

                <h3 className="font-bebas text-4xl mb-4">HYDRA SURGE PRO BOTTLE</h3>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Engineered with premium BPA-free materials and eco-conscious design, the Hydra Surge Pro Bottle delivers fearless hydration that lasts. Impact-resistant, leak-proof, and designed to match your relentless lifestyle. Every sip fuels your next move.
                </p>

                <div className="flex items-baseline gap-4 mb-6">
                  <span className="font-bebas text-5xl text-[#00ff41]">₹1,499</span>
                  <span className="text-2xl text-gray-500 line-through">₹2,499</span>
                  <span className="bg-[#ff006e] px-3 py-1 text-sm font-bold">SAVE 40%</span>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-8">
                  <div className="text-center p-3 bg-[#0a0a0a] border border-[#333333]">
                    <div className="text-2xl mb-1">🚚</div>
                    <div className="text-xs text-gray-400">Free Delivery</div>
                  </div>
                  <div className="text-center p-3 bg-[#0a0a0a] border border-[#333333]">
                    <div className="text-2xl mb-1">↩️</div>
                    <div className="text-xs text-gray-400">Easy Returns</div>
                  </div>
                  <div className="text-center p-3 bg-[#0a0a0a] border border-[#333333]">
                    <div className="text-2xl mb-1">🔒</div>
                    <div className="text-xs text-gray-400">Secure Payment</div>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-[#00ff41] to-[#00d9ff] text-[#0a0a0a] py-4 font-bold text-lg hover:shadow-[0_0_40px_rgba(0,255,65,0.6)] transition-all duration-300 uppercase tracking-wider glow-button">
                  Buy Now
                </button>

                <div className="mt-6 p-4 bg-[#00ff41]/10 border border-[#00ff41]">
                  <p className="text-sm text-center">
                    <span className="font-bold text-[#00ff41]">⚡ LIMITED OFFER:</span> Free premium carrying case with every purchase!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="relative py-24 px-6 diagonal-section-top diagonal-section-bottom">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 benefits-header">
            <h2 className="font-bebas text-6xl md:text-7xl mb-4">
              ENGINEERED FOR
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff41] to-[#00d9ff]"> EXCELLENCE</span>
            </h2>
            <p className="text-xl text-gray-300">Every detail designed to fuel your unstoppable lifestyle</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-card p-8 hover:border-[#00ff41] transition-all duration-300 group benefits-card">
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">💧</div>
              <h3 className="font-bebas text-2xl mb-3 text-[#00ff41]">ALL-DAY HYDRATION</h3>
              <p className="text-gray-400 leading-relaxed">
                Advanced insulation technology keeps your water at the perfect temperature for 24+ hours, so you stay refreshed and unstoppable.
              </p>
            </div>

            <div className="glass-card p-8 hover:border-[#00d9ff] transition-all duration-300 group benefits-card">
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">⚡</div>
              <h3 className="font-bebas text-2xl mb-3 text-[#00d9ff]">ELECTRIC PERFORMANCE</h3>
              <p className="text-gray-400 leading-relaxed">
                Lightweight yet durable construction powers through intense workouts, hikes, and everyday grind without breaking a sweat.
              </p>
            </div>

            <div className="glass-card p-8 hover:border-[#00ff41] transition-all duration-300 group benefits-card">
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">🌿</div>
              <h3 className="font-bebas text-2xl mb-3 text-[#00ff41]">ECO-WARRIOR GRADE</h3>
              <p className="text-gray-400 leading-relaxed">
                100% recyclable materials and sustainable manufacturing mean bold hydration that doesn't compromise our planet's future.
              </p>
            </div>

            <div className="glass-card p-8 hover:border-[#ff006e] transition-all duration-300 group benefits-card">
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">🔒</div>
              <h3 className="font-bebas text-2xl mb-3 text-[#ff006e]">LEAK-PROOF GUARANTEE</h3>
              <p className="text-gray-400 leading-relaxed">
                Military-grade seal technology ensures zero spills, maximum confidence, and zero regrets in your gym bag or backpack.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 testimonials-header">
            <h2 className="font-bebas text-6xl md:text-7xl mb-4">
              JOIN THE
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff41] to-[#00d9ff]"> MOVEMENT</span>
            </h2>
            <p className="text-xl text-gray-300">10,000+ unstoppable humans powered by Hydra Surge</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-8 hover:border-[#00ff41] transition-all duration-300 testimonial-card">
              <div className="flex text-[#00ff41] text-xl mb-4">★★★★★</div>
              <p className="text-gray-300 mb-6 leading-relaxed italic">
                "Hydra Surge changed my workout game. It's durable, keeps my water ice-cold, and the design is absolutely fire. Feels premium."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00ff41] to-[#00d9ff] flex items-center justify-center font-bold text-[#0a0a0a]">
                  P
                </div>
                <div>
                  <div className="font-bold">Priya</div>
                  <div className="text-sm text-gray-400">Mumbai</div>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 hover:border-[#00d9ff] transition-all duration-300 testimonial-card">
              <div className="flex text-[#00ff41] text-xl mb-4">★★★★★</div>
              <p className="text-gray-300 mb-6 leading-relaxed italic">
                "Finally, a water bottle that matches my energy. Zero leaks, premium build quality, and I love that it's eco-friendly. Worth every rupee."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00ff41] to-[#00d9ff] flex items-center justify-center font-bold text-[#0a0a0a]">
                  R
                </div>
                <div>
                  <div className="font-bold">Rahul</div>
                  <div className="text-sm text-gray-400">Delhi</div>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 hover:border-[#ff006e] transition-all duration-300 testimonial-card">
              <div className="flex text-[#00ff41] text-xl mb-4">★★★★★</div>
              <p className="text-gray-300 mb-6 leading-relaxed italic">
                "I'm obsessed. The temperature retention is insane, it looks bold, and knowing it's sustainable makes me feel good about my purchase. Highly recommend."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00ff41] to-[#00d9ff] flex items-center justify-center font-bold text-[#0a0a0a]">
                  A
                </div>
                <div>
                  <div className="font-bold">Anita</div>
                  <div className="text-sm text-gray-400">Ahmedabad</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-6 diagonal-section-top">
        <div className="max-w-5xl mx-auto text-center cta-section">
          <div className="glass-card p-12 md:p-16 border-2 border-[#00ff41]">
            <h2 className="font-bebas text-5xl md:text-7xl mb-6 leading-tight">
              READY TO GO
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff41] to-[#00d9ff]"> UNSTOPPABLE?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              Join thousands of bold humans who refuse to settle. Get your Hydra Surge Pro Bottle today and experience hydration engineered for excellence.
            </p>
            <button className="bg-gradient-to-r from-[#00ff41] to-[#00d9ff] text-[#0a0a0a] px-12 py-5 font-bold text-xl hover:shadow-[0_0_50px_rgba(0,255,65,0.7)] transition-all duration-300 uppercase tracking-wider glow-button inline-block">
              Shop Now - ₹1,499
            </button>
            <p className="text-sm text-gray-400 mt-6">
              ✓ Free Shipping ✓ 30-Day Returns ✓ Lifetime Warranty
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 border-t border-[#333333]">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#00ff41] to-[#00d9ff] rounded-sm flex items-center justify-center font-bold text-[#0a0a0a] text-2xl">
              HS
            </div>
            <span className="font-bebas text-3xl tracking-wider">HYDRA SURGE</span>
          </div>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Hydra Surge powers bold humans who refuse to compromise on performance, sustainability, or style.
          </p>
          <div className="flex justify-center gap-8 text-sm text-gray-500">
            <a href="#" className="hover:text-[#00ff41] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#00ff41] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#00ff41] transition-colors">Contact</a>
          </div>
          <div className="mt-8 text-gray-600 text-sm">
            © 2024 Hydra Surge. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}