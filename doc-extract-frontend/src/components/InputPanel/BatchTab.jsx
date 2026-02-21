import { DOC_TYPES } from '../../utils/formatters.js';
import styles from './InputPanel.module.css';

export default function BatchTab({ batchDocs, onDocChange, onAdd, onRemove, onSubmit, disabled }) {
  return (
    <div>
      <div className={styles.batchDescription}>Add up to 10 document text slots.</div>
      <div className={styles.batchList}>
        {batchDocs.map((doc, index) => (
          <div key={doc.id} className={styles.batchSlot}>
            <div className={styles.batchHeader}>
              <div>{`DOC ${String(index + 1).padStart(2, '0')}`}</div>
              {batchDocs.length > 1 && (
                <button
                  type="button"
                  className={styles.batchRemove}
                  onClick={() => onRemove(doc.id)}
                  disabled={disabled}
                >
                  [ REMOVE ]
                </button>
              )}
            </div>
            <div className={styles.batchControls}>
              <select
                className={styles.batchSelect}
                value={doc.document_type}
                onChange={(event) => onDocChange(doc.id, { document_type: event.target.value })}
                disabled={disabled}
              >
                {DOC_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              className={styles.batchTextarea}
              placeholder="Paste document text..."
              value={doc.text}
              onChange={(event) => onDocChange(doc.id, { text: event.target.value })}
              onKeyDown={(event) => {
                if (event.ctrlKey && event.key === 'Enter') {
                  event.preventDefault();
                  onSubmit();
                }
              }}
              disabled={disabled}
            />
          </div>
        ))}
      </div>
      {batchDocs.length < 10 && (
        <button type="button" className={styles.batchAdd} onClick={onAdd} disabled={disabled}>
          [ + ADD DOCUMENT ]
        </button>
      )}
    </div>
  );
}
