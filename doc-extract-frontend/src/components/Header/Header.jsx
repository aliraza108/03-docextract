import { useEffect, useState } from 'react';
import styles from './Header.module.css';

export default function Header({ apiLive, onOpenSchemas }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <div className={styles.logo}>DOCEXTRACT</div>
        <div className={styles.actions}>
          <div className={styles.status}>
            <span className={`${styles.dot} ${apiLive ? styles.dotLive : styles.dotDown}`} />
            <span className={styles.statusText}>{apiLive ? 'API LIVE' : 'API DOWN'}</span>
          </div>
          <button type="button" className={styles.schemasButton} onClick={onOpenSchemas}>
            VIEW SCHEMAS
          </button>
        </div>
      </div>
    </header>
  );
}
