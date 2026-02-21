import styles from './DocTypeSelector.module.css';

export default function DocTypeSelector({ label, options, selected, onSelect }) {
  return (
    <section className={styles.wrapper}>
      <div className={styles.label}>{label}</div>
      <div className={styles.row}>
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={`${styles.pill} ${selected === option ? styles.pillActive : ''}`}
            onClick={() => onSelect(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </section>
  );
}
