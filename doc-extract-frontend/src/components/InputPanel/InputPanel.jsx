import { AnimatePresence, motion } from 'framer-motion';
import UploadTab from './UploadTab.jsx';
import TextTab from './TextTab.jsx';
import BatchTab from './BatchTab.jsx';
import styles from './InputPanel.module.css';

const panelVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } }
};

export default function InputPanel({
  activeTab,
  onTabChange,
  file,
  onFileChange,
  onFileClear,
  textInput,
  onTextChange,
  batchDocs,
  onBatchDocChange,
  onAddBatchDoc,
  onRemoveBatchDoc,
  docTypeSelector,
  onSubmit,
  status,
  error,
  disabled
}) {
  const isProcessing = status === 'processing' || status === 'uploading';

  const submitLabel = (() => {
    if (status === 'success') {
      return '[ EXTRACTION COMPLETE ]';
    }
    if (isProcessing) {
      return '[ PROCESSING... ]';
    }
    if (activeTab === 'batch') {
      return '[ EXTRACT ALL ]';
    }
    return '[ EXTRACT STRUCTURED DATA ]';
  })();

  return (
    <section className={styles.panel}>
      <div className={styles.tabs}>
        {['upload', 'text', 'batch'].map((tab) => (
          <button
            key={tab}
            type="button"
            className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
            onClick={() => onTabChange(tab)}
          >
            {tab === 'upload' && 'UPLOAD FILE'}
            {tab === 'text' && 'PASTE TEXT'}
            {tab === 'batch' && 'BATCH MODE'}
          </button>
        ))}
      </div>

      <div className={styles.content}>
        <AnimatePresence mode="wait">
          {activeTab === 'upload' && (
            <motion.div key="upload" variants={panelVariants} initial="hidden" animate="visible" exit="exit">
              <UploadTab file={file} onFileChange={onFileChange} onFileClear={onFileClear} disabled={disabled} />
            </motion.div>
          )}
          {activeTab === 'text' && (
            <motion.div key="text" variants={panelVariants} initial="hidden" animate="visible" exit="exit">
              <TextTab text={textInput} onChange={onTextChange} onSubmit={onSubmit} disabled={disabled} />
            </motion.div>
          )}
          {activeTab === 'batch' && (
            <motion.div key="batch" variants={panelVariants} initial="hidden" animate="visible" exit="exit">
              <BatchTab
                batchDocs={batchDocs}
                onDocChange={onBatchDocChange}
                onAdd={onAddBatchDoc}
                onRemove={onRemoveBatchDoc}
                onSubmit={onSubmit}
                disabled={disabled}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {docTypeSelector && <div className={styles.docTypeSlot}>{docTypeSelector}</div>}

      {activeTab !== 'batch' && (
        <button
          type="button"
          className={`${styles.submitButton} ${isProcessing ? styles.submitButtonLoading : ''}`}
          onClick={onSubmit}
          disabled={disabled}
        >
          {submitLabel}
        </button>
      )}

      {activeTab === 'batch' && (
        <div className={styles.batchSubmit}>
          <button
            type="button"
            className={`${styles.submitButton} ${isProcessing ? styles.submitButtonLoading : ''}`}
            onClick={onSubmit}
            disabled={disabled}
          >
            {submitLabel}
          </button>
        </div>
      )}

      {error && <div className={styles.errorBox}>{error}</div>}
    </section>
  );
}
