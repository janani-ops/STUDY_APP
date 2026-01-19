
import React, { useState } from 'react';
import { askTutor } from '../services/gemini';

const AIDemo: React.FC = () => {
  const [input, setInput] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    setLoading(true);
    const result = await askTutor(input);
    setAnswer(result);
    setLoading(false);
  };

  return (
    <section id="demo" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
          <div className="bg-slate-900 px-8 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <span className="text-slate-400 text-xs font-mono uppercase tracking-widest">Lumina AI Terminal v1.0</span>
          </div>
          
          <div className="p-8 lg:p-12">
            <div className="mb-10 text-center">
              <h3 className="text-3xl font-bold text-slate-900 mb-2">Try the Tutor Yourself</h3>
              <p className="text-slate-600">Ask a complex academic question and witness the depth of Lumina.</p>
            </div>

            <form onSubmit={handleSubmit} className="relative mb-8">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ex: Explain Schrödinger's cat in simple terms..."
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5 text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all pr-32"
              />
              <button
                type="submit"
                disabled={loading}
                className="absolute right-2 top-2 bottom-2 bg-indigo-600 text-white px-6 rounded-xl font-bold hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Thinking...' : 'Consult'}
              </button>
            </form>

            <div className={`transition-all duration-500 overflow-hidden ${answer || loading ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="bg-slate-900 text-slate-200 p-8 rounded-2xl font-mono text-sm leading-relaxed whitespace-pre-wrap border border-slate-800">
                {loading ? (
                  <div className="flex flex-col space-y-2">
                    <div className="h-4 bg-slate-800 rounded w-3/4 animate-pulse"></div>
                    <div className="h-4 bg-slate-800 rounded w-1/2 animate-pulse"></div>
                    <div className="h-4 bg-slate-800 rounded w-5/6 animate-pulse"></div>
                  </div>
                ) : (
                  <>
                    <div className="text-indigo-400 mb-4 font-bold uppercase tracking-widest text-[10px]">Lumina Response:</div>
                    {answer}
                  </>
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <span className="text-xs text-slate-400 uppercase font-semibold">Try these:</span>
              <button 
                onClick={() => setInput("What are the key causes of the Industrial Revolution?")}
                className="text-xs font-bold px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 rounded-full transition-colors"
              >
                Industrial Revolution
              </button>
              <button 
                onClick={() => setInput("How does backpropagation work in neural networks?")}
                className="text-xs font-bold px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 rounded-full transition-colors"
              >
                Neural Networks
              </button>
              <button 
                onClick={() => setInput("Summarize Dante's Inferno.")}
                className="text-xs font-bold px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 rounded-full transition-colors"
              >
                Dante's Inferno
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIDemo;
