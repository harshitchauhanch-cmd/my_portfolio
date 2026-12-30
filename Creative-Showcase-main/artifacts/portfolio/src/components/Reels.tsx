import { Reveal } from './Reveal';
import { WordReveal } from './WordReveal';

const reels = [
  { src: '/videos/comment-cds-reel.mp4', title: 'CDS Comment Reel' },
  { src: '/videos/comment-maths-reel.mp4', title: 'Maths Comment Reel' },
  { src: '/videos/comment-podcast-reel.mp4', title: 'Podcast Reel' },
  { src: '/videos/podcast-reel.mp4', title: 'Podcast Showcase' },
  { src: '/videos/independence-day-reel.mp4', title: 'Independence Day Reel' },
];

export function Reels() {
  return (
    <section id="reels" className="py-24 md:py-32 bg-zinc-950 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 md:gap-8">
          <h2 className="text-4xl md:text-7xl font-black tracking-tighter">
            <span className="text-primary">/</span>{' '}
            <WordReveal as="span" text="Reels Showcase" staggerMs={90} />
          </h2>
          <Reveal stagger="stagger-2">
            <p className="text-white/50 uppercase tracking-widest text-xs md:text-sm font-bold max-w-xs md:text-right">
              Video Editing Showcase
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {reels.map((reel, i) => (
            <Reveal key={reel.src} stagger={`stagger-${(i % 3) + 1}`}>
              <article className="group relative">
                <div className="aspect-[9/16] overflow-hidden bg-black border border-white/5">
                  <video
                    src={reel.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover bg-black"
                  />
                </div>
                <p className="mt-3 text-sm font-bold text-white/70 group-hover:text-white transition-colors">
                  {reel.title}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
