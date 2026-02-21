import { useDropzone } from 'react-dropzone';
import { formatBytes } from '../../utils/formatters.js';
import styles from './InputPanel.module.css';

const ACCEPTED = {
  'application/pdf': ['.pdf'],
  'image/png': ['.png'],
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/tiff': ['.tiff'],
  'image/bmp': ['.bmp'],
  'image/webp': ['.webp'],
  'text/plain': ['.txt', '.md', '.csv'],
  'message/rfc822': ['.eml']
};

export default function UploadTab({ file, onFileChange, onFileClear, disabled }) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (accepted) => {
      if (accepted && accepted.length > 0) {
        onFileChange(accepted[0]);
      }
    },
    multiple: false,
    accept: ACCEPTED,
    disabled
  });

  return (
    <div>
      {file && (
        <div className={styles.fileInfo}>
          <div>
            <div className={styles.fileName}>{file.name}</div>
            <div className={styles.fileMeta}>{formatBytes(file.size)}</div>
          </div>
          <div className={styles.fileTags}>
            <span className={styles.fileTag}>{file.type || 'FILE'}</span>
            <button type="button" className={styles.clearButton} onClick={onFileClear}>
              [ X ]
            </button>
          </div>
        </div>
      )}
      <div
        {...getRootProps({
          className: `${styles.dropZone} ${isDragActive ? styles.dropZoneActive : ''}`
        })}
      >
        <input {...getInputProps()} />
        <div className={styles.dropZoneText}>
          {isDragActive ? 'RELEASE TO UPLOAD' : 'DROP FILE HERE\nOR CLICK TO BROWSE\nPDF  PNG  JPG  TXT  EML'}
        </div>
      </div>
    </div>
  );
}
