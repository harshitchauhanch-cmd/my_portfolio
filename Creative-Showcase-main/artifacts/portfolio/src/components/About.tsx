import { Reveal } from './Reveal';
import { WordReveal } from './WordReveal';

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-zinc-950 relative border-t border-white/5">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-7xl font-black mb-16 tracking-tighter">
          <span className="text-primary">/</span>{' '}
          <WordReveal as="span" text="Who I Am" staggerMs={90} />
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
          <Reveal stagger="stagger-1">
            <p className="text-2xl md:text-4xl leading-tight font-heading font-medium text-white/90">
              I don't just write code or push pixels. I orchestrate entire digital ecosystems from concept to execution.
            </p>
          </Reveal>
          
          <Reveal stagger="stagger-2" className="flex flex-col gap-8">
            <p className="text-lg text-white/60 leading-relaxed font-light">
              I'm Harshit Chauhan, a versatile freelancer who refuses to be boxed into a single discipline. I believe the best products come from a deep understanding of how design, development, content, and discovery interact. 
            </p>
            <p className="text-lg text-white/60 leading-relaxed font-light">
              Whether I'm architecting a fast, responsive web application, designing a high-conversion landing page, editing a compelling brand video, or optimizing a site to dominate search rankings — my goal is always maximum impact.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mt-8 pt-8 border-t border-white/10">
              <div>
                <h3 className="font-bold uppercase tracking-widest text-xs text-primary mb-2">Based In</h3>
                <p className="text-white/80">Worldwide (Remote)</p>
              </div>
              <div>
                <h3 className="font-bold uppercase tracking-widest text-xs text-primary mb-2">Experience</h3>
                <p className="text-white/80">1+ Year</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
