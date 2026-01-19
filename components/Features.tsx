
import React from 'react';

const features = [
  {
    title: 'Adaptive Learning Paths',
    description: 'Lumina analyzes your learning style and tailors the curriculum to focus on your specific knowledge gaps.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    image: 'https://picsum.photos/seed/feat1/600/400'
  },
  {
    title: '24/7 Expert Support',
    description: 'Get instant, rigorous explanations for any academic query, from differential calculus to classical literature.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    image: 'https://picsum.photos/seed/feat2/600/400'
  },
  {
    title: 'Multi-Lingual Mastery',
    description: 'Learn and communicate in over 50 languages. Lumina makes quality education accessible to everyone, everywhere.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.583L9 14.066M7 7l2.43 5.432m0 0L12.57 20m-3.14-7.568L6.43 20m3.14-7.568l1.43-1.43" />
      </svg>
    ),
    image: 'https://picsum.photos/seed/feat3/600/400'
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-4">Unmatched Intelligence</h2>
          <p className="text-4xl font-bold text-slate-900 sm:text-5xl">Designed for the Modern Student</p>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto">
            Our technology bridge the gap between static content and interactive tutoring.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature, idx) => (
            <div key={idx} className="group">
              <div className="mb-6 rounded-2xl overflow-hidden shadow-lg aspect-video">
                <img src={feature.image} alt={feature.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900">{feature.title}</h3>
              </div>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
