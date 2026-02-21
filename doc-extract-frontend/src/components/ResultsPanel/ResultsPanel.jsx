import { useMemo } from 'react';
import { motion } from 'framer-motion';
import JsonBlock from './JsonBlock.jsx';
import ConfidenceBadge from './ConfidenceBadge.jsx';
import { confidenceLevel, formatConfidence, truncateText } from '../../utils/formatters.js';
import styles from './ResultsPanel.module.css';

const extractPayload = (result) => {
  if (!result || typeof result !== 'object') {
    return result;
  }

  const directPayload =
    result.data || result.extracted_data || result.extracted || result.result || result.payload || result.fields;

  if (directPayload) {
    return directPayload;
  }

  const metadataKeys = new Set([
    'document_type',
    'confidence',
    'processing_notes',
    'notes',
    'text_preview',
    'status',
    'message',
    'schema'
  ]);

  return Object.fromEntries(Object.entries(result).filter(([key]) => !metadataKeys.has(key)));
};

export default function ResultsPanel({ result, onNewExtraction, inputText }) {
  const documentType = result?.document_type || result?.type || 'unknown';
  const confidence = result?.confidence ?? result?.score ?? null;
  const notes = result?.processing_notes || result?.notes || [];
  const normalizedNotes = Array.isArray(notes) ? notes : notes ? [notes] : [];
  const preview = result?.text_preview || truncateText(inputText, 300);

  const payload = useMemo(() => extractPayload(result), [result]);
  const jsonString = useMemo(() => JSON.stringify(payload ?? {}, null, 2), [payload]);
  const level = confidenceLevel(confidence);

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'extracted-data.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.section
      className={styles.panel}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.header}>EXTRACTED DATA</div>
          <div className={styles.badgeRow}>
            <div className={styles.typeBadge}>{documentType}</div>
            <ConfidenceBadge level={level} label={formatConfidence(confidence)} />
          </div>
          <JsonBlock jsonString={jsonString} />
          <button type="button" className={styles.downloadButton} onClick={handleDownload}>
            [ DOWNLOAD JSON ]
          </button>
        </div>
        <div className={styles.right}>
          <div className={styles.header}>PROCESSING INFO</div>
          <div className={styles.infoItem}>{`Document Type: ${documentType}`}</div>
          <div className={styles.infoItem}>{`Confidence: ${formatConfidence(confidence)}`}</div>
          <div className={styles.infoItem}>Text Preview:</div>
          <div className={styles.previewBox}>{preview || 'No preview available.'}</div>
          <div className={styles.infoItem}>Processing Notes:</div>
          <div className={styles.notes}>
            {normalizedNotes.length > 0
              ? normalizedNotes.map((note, index) => <div key={`${note}-${index}`}>{`- ${note}`}</div>)
              : 'No notes returned.'}
          </div>
          <button type="button" className={styles.newButton} onClick={onNewExtraction}>
            [ NEW EXTRACTION ]
          </button>
        </div>
      </div>
    </motion.section>
  );
}
