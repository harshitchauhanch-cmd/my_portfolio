import { useEffect, useRef, useState } from 'react';

/**
 * Splits text into words and reveals them one after another with a
 * staggered slide-up + fade animation, triggered when scrolled into view.
 */
export function WordReveal({
  text,
  className = '',
  wordClassName = '',
  lastWordClassName = '',
  baseDelay = 0,
  staggerMs = 70,
  as = 'span',
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  lastWordClassName?: string;
  baseDelay?: number;
  staggerMs?: number;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p';
}) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (ref.current) observer.unobserve(ref.current);
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -40px 0px' }
    );

    const current = ref.current;
    if (current) observer.observe(current);
    return () => {
      if (current) observer.unobserve(current);
    };
  }, []);

  const words = text.split(' ');
  const Tag = as as any;

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom mr-[0.28em] last:mr-0">
          <span
            className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${wordClassName} ${
              i === words.length - 1 ? lastWordClassName : ''
            } ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-[110%] opacity-0'}`}
            style={{ transitionDelay: `${baseDelay + i * staggerMs}ms` }}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
