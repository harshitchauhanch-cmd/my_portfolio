import { Reveal } from './Reveal';
import { WordReveal } from './WordReveal';

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 relative border-t border-white/5 bg-black overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-[13vw] md:text-[8vw] leading-none font-black uppercase tracking-tighter mb-8">
            <WordReveal
              as="span"
              text="Let's Create"
              staggerMs={120}
              lastWordClassName="text-outline hover:text-primary transition-colors cursor-default"
            />
          </h2>
          
          <Reveal stagger="stagger-1">
            <p className="text-xl md:text-2xl text-white/60 font-light mb-16">
              Available for freelance opportunities. Let's build something unforgettable.
            </p>
          </Reveal>
          
          <Reveal stagger="stagger-2">
            <a 
              href="mailto:harshitchauhan.ch@gmail.com" 
              className="inline-block bg-primary text-white px-12 py-6 font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300 transform hover:-translate-y-1"
            >
              Start a Conversation
            </a>
          </Reveal>

          <Reveal stagger="stagger-2" className="mt-10 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-10 font-mono text-white/70 text-sm md:text-base tracking-wide">
            <a href="mailto:harshitchauhan.ch@gmail.com" className="hover:text-primary transition-colors">
              harshitchauhan.ch@gmail.com
            </a>
            <span className="hidden md:inline text-white/20">/</span>
            <a href="tel:+919528021017" className="hover:text-primary transition-colors">
              +91 95280 21017
            </a>
          </Reveal>

          <Reveal stagger="stagger-2" className="mt-10">
            <a
              href={`${import.meta.env.BASE_URL}resume/Harshit-Chauhan-Resume.pdf`}
              download="Harshit-Chauhan-Resume.pdf"
              className="inline-flex items-center gap-3 border border-white/20 text-white px-8 py-4 font-bold uppercase tracking-widest text-xs md:text-sm hover:border-primary hover:text-primary transition-all"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              Download Resume
            </a>
          </Reveal>
          
          <Reveal stagger="stagger-3" className="mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/40 text-sm font-mono">
              © {new Date().getFullYear()} Harshit Chauhan / All Rights Reserved
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-white/40 hover:text-white uppercase text-xs tracking-widest font-bold transition-colors">Twitter</a>
              <a href="#" className="text-white/40 hover:text-white uppercase text-xs tracking-widest font-bold transition-colors">LinkedIn</a>
              <a href="#" className="text-white/40 hover:text-white uppercase text-xs tracking-widest font-bold transition-colors">Github</a>
            </div>
          </Reveal>
        </div>
      </div>
      
      {/* Decorative gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[50vh] bg-gradient-to-t from-primary/20 to-transparent pointer-events-none -z-10 opacity-30"></div>
    </section>
  );
}
