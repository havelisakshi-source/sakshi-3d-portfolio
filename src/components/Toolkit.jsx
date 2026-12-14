import { motion } from 'framer-motion';
import { toolbox } from '../data/content';

/* One tile: logo if we have one, otherwise a clean wordmark.
   If the logo URL ever fails to load, it falls back to the wordmark too. */
function Tile({ t, i }) {
  const showText = (el) => {
    el.style.display = 'none';
    el.nextSibling && (el.nextSibling.style.display = 'block');
  };
  return (
    <motion.div
      className={`tb-tile ${t.wide ? 'is-wide' : ''}`}
      initial={{ opacity: 0, y: 28, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (i % 6) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.04 }}
      title={t.name}
    >
      {t.logo ? (
        <>
          <img src={t.logo} alt={t.name} loading="lazy" onError={(e) => showText(e.currentTarget)} />
          <span className="tb-word" style={{ display: 'none' }}>{t.name}</span>
        </>
      ) : (
        <span className="tb-word">{t.name}</span>
      )}
      <span className="tb-cap">{t.name}</span>
    </motion.div>
  );
}

export default function Toolkit() {
  return (
    <section id="skills" className="tb">
      <motion.h2
        className="tb-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        My toolbox
      </motion.h2>
      <p className="tb-sub">The tools I use to build, ship and iterate.</p>

      <div className="tb-grid">
        {toolbox.map((t, i) => <Tile key={t.name} t={t} i={i} />)}
      </div>
    </section>
  );
}