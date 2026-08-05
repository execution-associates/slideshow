import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { slides } from './slides';
import { Slide } from './Slide';

const ease = [0.22, 1, 0.36, 1] as const;

// direction-aware slide transition
const variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 80 : -80, scale: 0.985 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -80 : 80, scale: 0.985 }),
};

export function Deck() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const [fs, setFs] = useState(false);
  const [idle, setIdle] = useState(false);
  const idleTimer = useRef<number | undefined>(undefined);

  // keep a ref of index for stable callbacks
  const indexRef = useRef(index);
  indexRef.current = index;

  const go = useCallback((next: number, direction: number) => {
    setState(([cur]) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, next));
      return [clamped, direction || (clamped > cur ? 1 : -1)];
    });
  }, []);

  const next = useCallback(() => go(indexRef.current + 1, 1), [go]);
  const prev = useCallback(() => go(indexRef.current - 1, -1), [go]);

  const toggleFs = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const onFs = () => setFs(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
        case 'PageDown':
          e.preventDefault();
          next();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          prev();
          break;
        case 'Home':
          go(0, -1);
          break;
        case 'End':
          go(slides.length - 1, 1);
          break;
        case 'f':
        case 'F':
          toggleFs();
          break;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, go, toggleFs]);

  // idle-hide controls
  useEffect(() => {
    const wake = () => {
      setIdle(false);
      window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => setIdle(true), 2600);
    };
    wake();
    window.addEventListener('mousemove', wake);
    window.addEventListener('keydown', wake);
    return () => {
      window.removeEventListener('mousemove', wake);
      window.removeEventListener('keydown', wake);
      window.clearTimeout(idleTimer.current);
    };
  }, []);

  const data = slides[index];

  return (
    <div className="app">
      <div className="stage">
        <AnimatePresence custom={dir} mode="popLayout" initial={false}>
          <motion.div
            key={data.id}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.62, ease }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <Slide data={data} index={index} />
          </motion.div>
        </AnimatePresence>

        <div
          className="progress"
          style={{ width: `${((index + 1) / slides.length) * 100}%` }}
        />
      </div>

      <div className="hint" style={{ opacity: index === 0 && !idle ? 1 : 0 }}>
        ← → to navigate · F for fullscreen
      </div>

      <div className={`controls${idle ? ' hidden' : ''}`}>
        <button onClick={prev} aria-label="Previous" disabled={index === 0}>
          ‹
        </button>
        <span className="count">
          {String(index + 1).padStart(2, '0')} / {slides.length}
        </span>
        <button onClick={next} aria-label="Next" disabled={index === slides.length - 1}>
          ›
        </button>
        <button className="pill" onClick={toggleFs} aria-label="Toggle fullscreen">
          {fs ? 'Exit' : 'Present'}
        </button>
      </div>
    </div>
  );
}
