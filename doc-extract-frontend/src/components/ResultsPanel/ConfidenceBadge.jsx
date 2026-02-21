import styles from './ResultsPanel.module.css';

const labels = {
  high: 'HIGH CONFIDENCE',
  medium: 'MEDIUM CONFIDENCE',
  low: 'LOW CONFIDENCE'
};

export default function ConfidenceBadge({ level, label }) {
  return (
    <div className={`${styles.confidenceBadge} ${styles[level]}`}>
      {labels[level] || 'CONFIDENCE'} {label}
    </div>
  );
}
