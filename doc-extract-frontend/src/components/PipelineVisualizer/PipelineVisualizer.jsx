import { motion, AnimatePresence } from 'framer-motion';
import styles from './PipelineVisualizer.module.css';

const steps = ['CLASSIFIER', 'EXTRACTOR', 'VALIDATOR'];

export default function PipelineVisualizer({ status, step }) {
  const visible = status !== 'idle';

  const getState = (index) => {
    if (status === 'success') {
      return 'complete';
    }
    if (index + 1 < step) {
      return 'complete';
    }
    if (index + 1 === step) {
      return 'active';
    }
    return 'pending';
  };

  const statusLine = (() => {
    if (status === 'success') {
      return 'Done.';
    }
    if (step === 1) {
      return 'Classifying document type...';
    }
    if (step === 2) {
      return 'Extracting structured fields...';
    }
    if (step === 3) {
      return 'Validating output quality...';
    }
    if (status === 'error') {
      return 'Extraction failed.';
    }
    return 'Standing by.';
  })();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={styles.container}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className={styles.steps}>
            {steps.map((label, index) => {
              const state = getState(index);
              return (
                <div key={label} className={styles.stepGroup}>
                  <div className={`${styles.step} ${styles[state]}`}>{`[ ${label} ]`}</div>
                  {index < steps.length - 1 && <div className={styles.line} />}
                </div>
              );
            })}
          </div>
          <div className={styles.statusLine}>{statusLine}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
