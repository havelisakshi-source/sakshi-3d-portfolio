import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import DisintegratePhoto from './DisintegratePhoto';
import { about } from '../data/content';
import { prefersReduced } from '../lib/motion';

const chips = ['LangGraph', 'RAG', 'YOLOv8', 'FastAPI'];

export default function HeroPhoto({ play }) {
  const root = useRef();

  useLayoutEffect(() => {
    if (!play || prefersReduced) return;
    const q = (s) => root.current.querySelector(s);
    const hero = root.current.closest('section');

    // mouse parallax: each layer moves a different amount
    const layers = [
      [q('.hp-photo-layer'), -22, -12],
      [q('.hp-ring-layer'), 30, 18],
      [q('.hp-chips-layer'), 48, 26],
    ].map(([el, mx, my]) => ({
      mx, my,
      x: gsap.quickTo(el, 'x', { duration: 1, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 1, ease: 'power3' }),
    }));
    const move = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      layers.forEach((l) => { l.x(nx * l.mx); l.y(ny * l.my); });
    };
    window.addEventListener('pointermove', move);

    const ctx = gsap.context(() => {
      // ring first, tags pop in once the photo has formed
      gsap.timeline({ delay: 0.3 })
        .fromTo('.hp-ring', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.6, ease: 'expo.out' })
        .fromTo('.hp-chip', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.8)', stagger: 0.12 }, '+=0.9');

      // ring + tags fade away while the photo turns to dust
      gsap.to('.hp-ring-layer, .hp-chips-layer', {
        opacity: 0, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: '45% top', scrub: true },
      });
    }, root);

    return () => {
      window.removeEventListener('pointermove', move);
      ctx.revert();
    };
  }, [play]);

  return (
    <div className="hp" ref={root} aria-hidden="true">
      <div className="hp-ring-layer">
        <div className="hp-ring" />
      </div>

      <div className="hp-photo-layer">
        <div className="hp-float">
          <DisintegratePhoto src={about.cutout} fallback={about.photo} play={play} />
        </div>
      </div>

      <div className="hp-chips-layer">
        {chips.map((c, i) => (
          <span key={c} className={`hp-chip c${i + 1}`}>{c}</span>
        ))}
      </div>
    </div>
  );
}