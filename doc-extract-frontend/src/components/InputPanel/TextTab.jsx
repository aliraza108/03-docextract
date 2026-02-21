import styles from './InputPanel.module.css';

export default function TextTab({ text, onChange, onSubmit, disabled }) {
  const max = 50000;

  return (
    <div>
      <textarea
        className={styles.textarea}
        placeholder="Paste invoice, resume, contract, email, or any document text here..."
        value={text}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.ctrlKey && event.key === 'Enter') {
            event.preventDefault();
            onSubmit();
          }
        }}
        maxLength={max}
        disabled={disabled}
      />
      <div className={styles.charCount}>{`${text.length} / ${max} chars`}</div>
    </div>
  );
}
