export const DOC_TYPES = [
  'AUTO-DETECT',
  'invoice',
  'receipt',
  'purchase_order',
  'resume',
  'job_application',
  'contract',
  'agreement',
  'email',
  'meeting_notes',
  'report',
  'form'
];

export const toApiDocType = (value) => {
  if (!value || value === 'AUTO-DETECT') {
    return null;
  }
  return value;
};

export const formatBytes = (bytes) => {
  if (!Number.isFinite(bytes)) {
    return '0 B';
  }
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  const kb = bytes / 1024;
  if (kb < 1024) {
    return `${kb.toFixed(1)} KB`;
  }
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
};

export const formatConfidence = (value) => {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'N/A';
  }
  const normalized = value > 1 ? value : value * 100;
  return `${Math.round(normalized)}%`;
};

export const confidenceLevel = (value) => {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'low';
  }
  const normalized = value > 1 ? value / 100 : value;
  if (normalized >= 0.85) {
    return 'high';
  }
  if (normalized >= 0.6) {
    return 'medium';
  }
  return 'low';
};

export const truncateText = (text, length = 300) => {
  if (!text) {
    return '';
  }
  if (text.length <= length) {
    return text;
  }
  return `${text.slice(0, length)}...`;
};
