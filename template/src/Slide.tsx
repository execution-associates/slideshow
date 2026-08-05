import { Fragment } from 'react';
import { motion } from 'motion/react';
import type { Slide as SlideData } from './slides';
import { Mark } from './Mark';
import { deckConfig } from './deck.config';

/** Render a title string with {braced} spans highlighted in accent color. */
function Title({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/(\{[^}]+\})/g).filter(Boolean);
  return (
    <h1 className={className}>
      {parts.map((p, i) =>
        p.startsWith('{') ? (
          <span className="ac" key={i}>
            {p.slice(1, -1)}
          </span>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </h1>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

// Staggered container + item variants for the foreground content.
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.11, delayChildren: 0.22 },
  },
};
const item = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease },
  },
};

export function Slide({
  data,
  index,
  frozen = false,
}: {
  data: SlideData;
  index: number;
  /** render in final state with no animation (used for PDF export) */
  frozen?: boolean;
}) {
  const titleClass = `title${data.titleSize === 'xl' ? ' title--xl' : data.titleSize === 'sm' ? ' title--sm' : ''}`;
  const frameClass = `frame${data.align === 'center' ? ' frame--center' : ''}`;
  const scrim = `slide__scrim scrim--${data.scrim ?? 'left'}`;

  return (
    <div className="slide">
      {/* Ken-Burns background (frozen mid-zoom for export) */}
      <motion.div
        className="slide__bg"
        style={{ backgroundImage: `url(${data.bg})` }}
        initial={frozen ? { scale: 1.12, opacity: 1 } : { scale: 1.08, opacity: 0 }}
        animate={frozen ? { scale: 1.12, opacity: 1 } : { scale: 1.16, opacity: 1 }}
        transition={
          frozen
            ? { duration: 0 }
            : { opacity: { duration: 1.1, ease }, scale: { duration: 16, ease: 'linear' } }
        }
      />
      <div className={scrim} />

      <motion.div
        className={frameClass}
        variants={container}
        initial={frozen ? 'show' : 'hidden'}
        animate="show"
        transition={frozen ? { duration: 0 } : undefined}
        key={`frame-${index}`}
      >
        {data.kicker && (
          <motion.div className="kicker" variants={item}>
            {data.kicker}
          </motion.div>
        )}

        <motion.div variants={item}>
          <Title text={data.title} className={titleClass} />
        </motion.div>

        {data.lead && (
          <motion.p className="lead" variants={item}>
            {data.lead}
          </motion.p>
        )}

        {data.stat && (
          <motion.div className="stat" variants={item}>
            <div className="stat__v">{data.stat.v}</div>
            <div className="stat__l">{data.stat.l}</div>
          </motion.div>
        )}

        {data.cards && (
          <motion.div
            className="cols"
            variants={item}
            style={data.cards.length === 1 ? { gridTemplateColumns: '1fr', width: '70%' } : undefined}
          >
            {data.cards.map((c, i) => (
              <div className="card" key={i}>
                <div className="card__label">{c.label}</div>
                <p>{c.text}</p>
              </div>
            ))}
          </motion.div>
        )}

        {data.cols && (
          <motion.div className="cols" variants={item}>
            {data.cols.map((col, i) => (
              <div key={i}>
                {col.head && <div className={`col__head ${col.tone ?? ''}`}>{col.head}</div>}
                <ul className={`col__list ${col.tone ?? 'plain'}`}>
                  {col.items.map((it, j) => (
                    <li key={j}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        )}

        {data.bullets && (
          <motion.ul className="bullets" variants={item}>
            {data.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </motion.ul>
        )}

        {data.steps && (
          <motion.div className="steps" variants={item}>
            {data.steps.map((s, i) => (
              <div className="step" key={i}>
                <div className="step__n">{s.n}</div>
                <div className="step__t">{s.t}</div>
                {s.s && <div className="step__s">{s.s}</div>}
              </div>
            ))}
          </motion.div>
        )}

        {data.grid && (
          <motion.div className={`grid${data.gridCols === 3 ? ' grid--3' : ''}`} variants={item}>
            {data.grid.map((g, i) => (
              <div className="chip" key={i}>
                <p className="chip__t">{g.t}</p>
                {g.s && <p className="chip__s">{g.s}</p>}
              </div>
            ))}
          </motion.div>
        )}

        {data.footnote && (
          <motion.div className="footnote" variants={item}>
            {data.footnote}
          </motion.div>
        )}
      </motion.div>

      {/* footer band (driven by deck.config.ts; set footer to null to hide) */}
      {deckConfig.footer && (
        <div className="deckbar">
          <div className="deckbar__tag">
            {deckConfig.footer.tagline.map((t, i) => (
              <Fragment key={i}>
                {i > 0 && <i>·</i>} <span>{t}</span>
              </Fragment>
            ))}
          </div>
          <div className="deckbar__brand">
            <Mark className="mark" />
            {deckConfig.footer.brand}
          </div>
        </div>
      )}
    </div>
  );
}
