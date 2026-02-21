import { useCallback } from 'react';
import { extractBatch, extractFile, extractText } from '../services/api';

const normalizeBatchResults = (payload) => {
  if (Array.isArray(payload)) {
    return payload;
  }
  if (payload?.results) {
    return payload.results;
  }
  if (payload?.data) {
    return payload.data;
  }
  return [];
};

export const useExtraction = (dispatch) => {
  const runExtraction = useCallback(async ({ mode, file, text, documents, documentType }) => {
    dispatch({ type: 'CLEAR_ERROR' });
    dispatch({ type: 'SET_STATUS', status: mode === 'file' ? 'uploading' : 'processing' });
    dispatch({ type: 'SET_PIPELINE_STEP', step: 1 });
    dispatch({ type: 'SET_RESULT', result: null });
    dispatch({ type: 'SET_BATCH_RESULTS', results: [] });
    dispatch({ type: 'SET_LAST_MODE', mode });

    try {
      let response;
      if (mode === 'file') {
        const responsePromise = extractFile(file, documentType);
        dispatch({ type: 'SET_STATUS', status: 'processing' });
        response = await responsePromise;
      } else if (mode === 'text') {
        response = await extractText(text, documentType);
      } else {
        response = await extractBatch(documents);
      }

      dispatch({ type: 'SET_PIPELINE_STEP', step: 2 });
      await new Promise((resolve) => requestAnimationFrame(resolve));
      dispatch({ type: 'SET_PIPELINE_STEP', step: 3 });

      if (mode === 'batch') {
        dispatch({ type: 'SET_BATCH_RESULTS', results: normalizeBatchResults(response) });
      } else {
        dispatch({ type: 'SET_RESULT', result: response });
      }

      dispatch({ type: 'SET_STATUS', status: 'success' });
    } catch (error) {
      const message = error?.message || 'Extraction failed.';
      dispatch({ type: 'SET_ERROR', error: message });
      dispatch({ type: 'SET_STATUS', status: 'error' });
      dispatch({ type: 'SET_PIPELINE_STEP', step: 0 });
    }
  }, [dispatch]);

  const resetExtraction = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, [dispatch]);

  return { runExtraction, resetExtraction };
};
