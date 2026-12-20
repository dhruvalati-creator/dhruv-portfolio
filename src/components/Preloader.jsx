import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 1250;

    const tick = (now) => {
      const ratio = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 220);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: 'blur(12px)',
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <motion.div
            className="preloader-core"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="preloader-ring preloader-ring--outer" />
            <div className="preloader-ring preloader-ring--inner" />
            <span className="preloader-monogram aurora-gradient-text">DA</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.24em',
              color: 'var(--laser-cyan)',
              textTransform: 'uppercase',
            }}
          >
            INITIALIZING NEON AURORA // {String(progress).padStart(3, '0')}%
          </motion.div>

          <div className="preloader-bar">
            <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
          </div>

          <div
            style={{
              marginTop: '0.85rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.62rem',
              letterSpacing: '0.22em',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
            }}
          >
            DHRUV ALATI • DIGITAL DIMENSION
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
