import { motion } from 'framer-motion';
import { toolbox } from '../data/content';

/* three rows, split from the flat toolbox list */
const rows = [
  { items: toolbox.slice(0, 10),  dir: 'left',  speed: 42, label: 'Languages · Frontend · Backend' },
  { items: toolbox.slice(10, 21), dir: 'right', speed: 50, label: 'AI · ML · Agents' },
  { items: toolbox.slice(21),     dir: 'left',  speed: 36, label: 'Tooling · Deploy' },
];

const initials = (n) =>
  n.replace(/[^A-Za-z0-9 ]/g, '').split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

function Card({ t }) {
  return (
    <div className="tb-card" title={t.name}>
      <span className="tb-chip">
        {t.logo ? (
          <img
            src={t.logo}
            alt={t.name}
            width="34"
            height="34"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.replaceWith(Object.assign(document.createElement('b'), { textContent: initials(t.name) }));
            }}
          />
        ) : (
          <b>{initials(t.name)}</b>
        )}
      </span>
      <span className="tb-name">{t.name}</span>
    </div>
  );
}

function Row({ items, dir, speed, label }) {
  // make each half long enough to cover wide screens, then duplicate for a seamless loop
  const half = [...items, ...items];
  return (
    <div className="tb-row">
      <div className="tb-rowlabel">{label}</div>
      <div className="tb-mask">
        <div
          className={`tb-track ${dir === 'right' ? 'is-right' : ''}`}
          style={{ animationDuration: `${speed}s` }}
        >
          {[...half, ...half].map((t, i) => <Card key={t.name + i} t={t} />)}
        </div>
      </div>
    </div>
  );
}

export default function Toolkit() {
  return (
    <section id="skills" className="tb">
      <div className="tb-head">
        <motion.span
          className="tb-eyebrow"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          03 // STACK
        </motion.span>
        <motion.h2
          className="tb-title"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          My toolbox
        </motion.h2>
        <motion.p
          className="tb-sub"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          The tools I use to build, ship and iterate.
        </motion.p>
      </div>

      <motion.div
        className="tb-rows"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {rows.map((r) => <Row key={r.label} {...r} />)}
      </motion.div>
    </section>
  );
}