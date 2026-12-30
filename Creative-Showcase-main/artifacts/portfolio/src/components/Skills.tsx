import { Reveal } from './Reveal';
import { WordReveal } from './WordReveal';

const disciplines = [
  { title: 'Web Development', desc: 'HTML, CSS, JavaScript' },
  { title: 'Graphic Design', desc: 'Brand Identity, UI/UX, Print' },
  { title: 'Video Editing', desc: 'Adobe Premiere Pro, Wondershare Filmora, Grok' },
  { title: 'SEO Analysis', desc: 'Technical SEO, Content Strategy' }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 relative border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-7xl font-black mb-16 tracking-tighter">
          <span className="text-primary">/</span>{' '}
          <WordReveal as="span" text="Expertise" staggerMs={90} />
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {disciplines.map((d, i) => (
            <Reveal key={d.title} stagger={`stagger-${(i % 4) + 1}`}>
              <div className="group border border-white/10 bg-black/50 p-8 hover:bg-primary transition-colors duration-500 min-h-[300px] flex flex-col justify-end">
                <h3 className="text-2xl font-bold uppercase tracking-tight mb-4 group-hover:text-black transition-colors">
                  {d.title}
                </h3>
                <p className="text-white/50 font-light group-hover:text-black/70 transition-colors">
                  {d.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      
      {/* Massive Background Text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full flex whitespace-nowrap opacity-[0.03] select-none pointer-events-none -z-10">
        <h2 className="text-[25vw] font-black uppercase text-white leading-none">
          SKILLS SKILLS SKILLS
        </h2>
      </div>
    </section>
  );
}
