import { useState } from 'react';
import { designImages } from '../lib/data';
import { Reveal } from './Reveal';
import { WordReveal } from './WordReveal';

export function Work() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="work" className="py-24 md:py-32 bg-zinc-950 relative border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 md:gap-8">
          <h2 className="text-4xl md:text-7xl font-black tracking-tighter">
            <span className="text-primary">/</span>{' '}
            <WordReveal as="span" text="Selected Work" staggerMs={90} />
          </h2>
          <Reveal stagger="stagger-2">
            <p className="text-white/50 uppercase tracking-widest text-xs md:text-sm font-bold max-w-xs md:text-right">
              Graphic Design Showcase
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {designImages.map((img, i) => (
            <Reveal key={img.src} stagger={`stagger-${(i % 3) + 1}`}>
              <div 
                className="group relative aspect-[4/5] overflow-hidden bg-black/50 cursor-pointer border border-white/5"
                onClick={() => setSelectedImage(img.src)}
              >
                {/* Loader placeholder before image loads */}
                <div className="absolute inset-0 flex items-center justify-center -z-10 bg-zinc-900">
                  <div className="w-8 h-8 border-2 border-white/20 border-t-primary rounded-full animate-spin"></div>
                </div>
                
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-60" 
                />
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <span className="bg-primary text-white px-6 py-3 text-xs font-bold uppercase tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    View
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 md:p-12 cursor-zoom-out animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-7xl max-h-full flex items-center justify-center">
            <img 
              src={selectedImage} 
              alt="Enlarged design view" 
              className="max-w-full max-h-[90vh] object-contain shadow-2xl border border-white/10"
            />
            <button 
              className="absolute top-4 right-4 md:-top-12 md:-right-12 text-white/50 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
              title="Close"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
