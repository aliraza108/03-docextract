import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import styles from './Hero.module.css';

const words = ['INTELLIGENT', 'DOCUMENT', 'EXTRACTION'];

const countUp = (target, duration, setValue) => {
  let start = null;
  const step = (timestamp) => {
    if (!start) {
      start = timestamp;
    }
    const progress = Math.min((timestamp - start) / duration, 1);
    setValue(Math.floor(progress * target));
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };
  requestAnimationFrame(step);
};

export default function Hero() {
  const [docTypes, setDocTypes] = useState(0);
  const [pipelineCount, setPipelineCount] = useState(0);

  useEffect(() => {
    countUp(11, 1200, setDocTypes);
    countUp(3, 800, setPipelineCount);
  }, []);

  return (
    <section className={styles.hero}>
      <motion.h1 className={styles.title}>
        {words.map((word, index) => (
          <motion.span
            key={word}
            className={styles.word}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.12, duration: 0.6, ease: 'easeOut' }}
          >
            {word}
          </motion.span>
        ))}
      </motion.h1>
      <motion.p
        className={styles.subline}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        Upload any document. Get structured JSON. No templates. No rules.
      </motion.p>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <div className={styles.statValue}>{docTypes}</div>
          <div className={styles.statLabel}>DOCUMENT TYPES</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statValue}>{pipelineCount}</div>
          <div className={styles.statLabel}>AGENT PIPELINE</div>
        </div>
      </div>
    </section>
  );
}
