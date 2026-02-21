import { useMemo, useState } from 'react';
import { confidenceLevel, formatConfidence } from '../../utils/formatters.js';
import { jsonToHighlightedHTML } from '../../utils/jsonHighlight.js';

const extractPayload = (result) => {
  if (!result || typeof result !== 'object') {
    return result;
  }
  return result.data || result.extracted_data || result.extracted || result.result || result.payload || result;
};

export default function BatchResultCard({ result, index }) {
  const [expanded, setExpanded] = useState(false);
  const payload = useMemo(() => extractPayload(result), [result]);
  const jsonString = useMemo(() => JSON.stringify(payload ?? {}, null, 2), [payload]);
  const lines = jsonString.split('\n');
  const preview = lines.slice(0, 5).join('\n');
  const docType = result?.document_type || result?.type || 'unknown';
  const confidence = result?.confidence ?? result?.score ?? null;
  const level = confidenceLevel(confidence).toUpperCase();

  const html = jsonToHighlightedHTML(expanded ? jsonString : preview);

  return (
    <div className="batch-card">
      <div className="batch-card-header">
        <div>{`DOC ${String(index + 1).padStart(2, '0')}`}</div>
        <div>{`${docType.toUpperCase()} ${level}`}</div>
      </div>
      <pre className="batch-card-body" dangerouslySetInnerHTML={{ __html: html }} />
      <div className="batch-card-body">{`Confidence: ${formatConfidence(confidence)}`}</div>
      <button type="button" className="batch-card-toggle" onClick={() => setExpanded(!expanded)}>
        {expanded ? '[ COLLAPSE ]' : '[ EXPAND ]'}
      </button>
    </div>
  );
}
