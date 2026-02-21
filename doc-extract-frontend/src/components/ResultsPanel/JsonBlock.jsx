import { useEffect, useMemo, useState } from 'react';
import { jsonToHighlightedHTML } from '../../utils/jsonHighlight.js';
import styles from './ResultsPanel.module.css';

export default function JsonBlock({ jsonString }) {
  const safeString = jsonString || '';
  const [displayText, setDisplayText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let frame;
    let index = 0;
    let last = performance.now();

    const step = (timestamp) => {
      const delta = timestamp - last;
      const chars = Math.max(1, Math.floor(delta / 3));
      index = Math.min(safeString.length, index + chars);
      setDisplayText(safeString.slice(0, index));
      if (index < safeString.length) {
        frame = requestAnimationFrame(step);
      }
      last = timestamp;
    };

    setDisplayText('');
    frame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frame);
  }, [safeString]);

  const highlighted = useMemo(() => jsonToHighlightedHTML(displayText), [displayText]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(safeString);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      setCopied(false);
    }
  };

  return (
    <div className={styles.jsonBlock}>
      <div className={styles.jsonToolbar}>
        <button
          type="button"
          className={`${styles.copyButton} ${copied ? styles.copyFlash : ''}`}
          onClick={handleCopy}
        >
          {copied ? '[ COPIED ]' : '[ COPY ]'}
        </button>
      </div>
      <pre className={styles.jsonOutput} dangerouslySetInnerHTML={{ __html: highlighted }} />
    </div>
  );
}
