import { Reveal } from './Reveal';
import { WordReveal } from './WordReveal';
import { RotatingText } from './RotatingText';

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center pt-24 md:pt-20 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <Reveal>
          <p className="text-primary font-black tracking-[0.15em] md:tracking-[0.2em] uppercase mb-6 pl-1 md:pl-2 text-xl md:text-3xl min-h-[1.5em]">
            <RotatingText
              words={['Web Development', 'Graphic Design', 'Video Editing', 'SEO Analysis']}
            />
          </p>
        </Reveal>
        
        <div className="flex flex-col">
          <WordReveal
            as="h1"
            text="Harshit"
            baseDelay={100}
            staggerMs={90}
            className="text-[11vw] leading-[0.85] md:text-[7vw] font-black uppercase text-white tracking-tighter whitespace-nowrap"
          />
          <WordReveal
            as="h1"
            text="Chauhan"
            baseDelay={300}
            staggerMs={90}
            className="text-[11vw] leading-[0.85] md:text-[7vw] font-black uppercase text-outline text-outline-hover transition-colors duration-300 tracking-tighter indent-[8vw] md:indent-[5vw] whitespace-nowrap"
          />
        </div>

        <WordReveal
          as="p"
          text="1+ year bridging the gap between design and code. Specializing in web development, graphic design, video editing, and SEO analysis to build digital experiences that leave a mark."
          baseDelay={550}
          staggerMs={35}
          className="mt-10 md:mt-16 max-w-2xl block text-lg md:text-2xl text-white/70 leading-relaxed font-light"
        />

        <Reveal stagger="stagger-4" className="mt-10 md:mt-12 flex flex-wrap gap-4 md:gap-6">
          <a href="#work" className="bg-primary text-white px-6 md:px-8 py-3.5 md:py-4 font-bold uppercase tracking-widest text-xs md:text-sm hover:bg-white hover:text-black transition-all">
            View Work
          </a>
          <a href="#about" className="border border-white/20 text-white px-6 md:px-8 py-3.5 md:py-4 font-bold uppercase tracking-widest text-xs md:text-sm hover:border-white transition-all">
            More About Me
          </a>
          <a
            href={`${import.meta.env.BASE_URL}resume/Harshit-Chauhan-Resume.pdf`}
            download="Harshit-Chauhan-Resume.pdf"
            className="border border-primary text-primary px-6 md:px-8 py-3.5 md:py-4 font-bold uppercase tracking-widest text-xs md:text-sm hover:bg-primary hover:text-white transition-all"
          >
            Download Resume
          </a>
        </Reveal>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute right-0 top-1/4 w-[50vw] h-[50vw] bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10 mix-blend-screen"></div>
    </section>
  );
}
