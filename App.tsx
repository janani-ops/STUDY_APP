
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import AIDemo from './components/AIDemo';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <AIDemo />
      
      {/* Social Proof Bar */}
      <section className="bg-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-slate-400 text-sm font-bold uppercase tracking-widest mb-10">Trusted by students from the world's leading institutions</p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {['Oxford', 'MIT', 'Stanford', 'Harvard', 'Cambridge', 'ETH Zurich'].map((uni) => (
              <div key={uni} className="flex items-center justify-center">
                <span className="text-white text-xl font-serif font-bold">{uni}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-indigo-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-indigo-400 rounded-full blur-[150px] opacity-20"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Accelerate Your Learning?</h2>
          <p className="text-indigo-100 text-xl mb-10 leading-relaxed">
            Join thousands of students achieving academic excellence with Lumina. No credit card required to start.
          </p>
          <button className="px-10 py-5 bg-white text-indigo-600 hover:bg-slate-50 rounded-2xl font-bold text-xl transition-all shadow-2xl shadow-indigo-900/40 transform hover:-translate-y-1">
            Join Lumina for Free
          </button>
          <p className="mt-6 text-indigo-200 text-sm">Join 12,342 others today.</p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default App;
