import { useCallback, useEffect, useReducer } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero.jsx';
import InputPanel from './components/InputPanel/InputPanel.jsx';
import DocTypeSelector from './components/DocTypeSelector/DocTypeSelector.jsx';
import PipelineVisualizer from './components/PipelineVisualizer/PipelineVisualizer.jsx';
import ResultsPanel from './components/ResultsPanel/ResultsPanel.jsx';
import BatchResults from './components/BatchResults/BatchResults.jsx';
import SchemasDrawer from './components/SchemasDrawer/SchemasDrawer.jsx';
import Footer from './components/Footer/Footer.jsx';
import { DOC_TYPES, toApiDocType } from './utils/formatters.js';
import { useHealthCheck } from './hooks/useHealthCheck.js';
import { useSchemas } from './hooks/useSchemas.js';
import { useExtraction } from './hooks/useExtraction.js';

const initialState = {
  activeTab: 'upload',
  selectedDocType: 'AUTO-DETECT',
  file: null,
  textInput: '',
  batchDocs: [{ id: 1, text: '', document_type: 'AUTO-DETECT' }],
  status: 'idle',
  pipelineStep: 0,
  result: null,
  batchResults: [],
  schemas: null,
  apiLive: false,
  drawerOpen: false,
  error: null,
  lastMode: null
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_TAB':
      return {
        ...state,
        activeTab: action.tab,
        status: 'idle',
        pipelineStep: 0,
        result: null,
        batchResults: [],
        error: null
      };
    case 'SET_SELECTED_DOC_TYPE':
      return { ...state, selectedDocType: action.value };
    case 'SET_FILE':
      return { ...state, file: action.file };
    case 'SET_TEXT':
      return { ...state, textInput: action.text };
    case 'SET_BATCH_DOCS':
      return { ...state, batchDocs: action.batchDocs };
    case 'SET_STATUS':
      return { ...state, status: action.status };
    case 'SET_PIPELINE_STEP':
      return { ...state, pipelineStep: action.step };
    case 'SET_RESULT':
      return { ...state, result: action.result };
    case 'SET_BATCH_RESULTS':
      return { ...state, batchResults: action.results };
    case 'SET_SCHEMAS':
      return { ...state, schemas: action.schemas };
    case 'SET_API_LIVE':
      return { ...state, apiLive: action.value };
    case 'SET_DRAWER_OPEN':
      return { ...state, drawerOpen: action.value };
    case 'SET_ERROR':
      return { ...state, error: action.error };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    case 'SET_LAST_MODE':
      return { ...state, lastMode: action.mode };
    case 'RESET':
      return {
        ...initialState,
        schemas: state.schemas,
        apiLive: state.apiLive
      };
    default:
      return state;
  }
};

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      staggerChildren: 0.08
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { runExtraction, resetExtraction } = useExtraction(dispatch);

  useHealthCheck((value) => dispatch({ type: 'SET_API_LIVE', value }));

  useSchemas(
    (schemas) => dispatch({ type: 'SET_SCHEMAS', schemas }),
    (message) => dispatch({ type: 'SET_ERROR', error: message })
  );

  useEffect(() => {
    if (!state.error) {
      return undefined;
    }
    const id = setTimeout(() => {
      dispatch({ type: 'CLEAR_ERROR' });
    }, 8000);
    return () => clearTimeout(id);
  }, [state.error]);

  const clearError = useCallback(() => dispatch({ type: 'CLEAR_ERROR' }), []);

  const handleSubmit = useCallback(() => {
    clearError();

    if (state.status === 'processing' || state.status === 'uploading') {
      return;
    }

    if (state.activeTab === 'upload') {
      if (!state.file) {
        dispatch({ type: 'SET_ERROR', error: 'Please select a file before extraction.' });
        return;
      }
      runExtraction({
        mode: 'file',
        file: state.file,
        documentType: toApiDocType(state.selectedDocType)
      });
      return;
    }

    if (state.activeTab === 'text') {
      if (!state.textInput.trim()) {
        dispatch({ type: 'SET_ERROR', error: 'Paste document text to extract structured data.' });
        return;
      }
      runExtraction({
        mode: 'text',
        text: state.textInput,
        documentType: toApiDocType(state.selectedDocType)
      });
      return;
    }

    const documents = state.batchDocs
      .filter((doc) => doc.text.trim())
      .map((doc) => ({
        text: doc.text,
        document_type: toApiDocType(doc.document_type)
      }));

    if (!documents.length) {
      dispatch({ type: 'SET_ERROR', error: 'Add at least one document to batch extract.' });
      return;
    }

    runExtraction({ mode: 'batch', documents });
  }, [clearError, runExtraction, state]);

  const updateBatchDoc = useCallback((id, patch) => {
    clearError();
    dispatch({
      type: 'SET_BATCH_DOCS',
      batchDocs: state.batchDocs.map((doc) => (doc.id === id ? { ...doc, ...patch } : doc))
    });
  }, [clearError, state.batchDocs]);

  const addBatchDoc = useCallback(() => {
    clearError();
    if (state.batchDocs.length >= 10) {
      return;
    }
    const nextId = Math.max(...state.batchDocs.map((doc) => doc.id)) + 1;
    dispatch({
      type: 'SET_BATCH_DOCS',
      batchDocs: [...state.batchDocs, { id: nextId, text: '', document_type: 'AUTO-DETECT' }]
    });
  }, [clearError, state.batchDocs]);

  const removeBatchDoc = useCallback((id) => {
    clearError();
    dispatch({
      type: 'SET_BATCH_DOCS',
      batchDocs: state.batchDocs.filter((doc) => doc.id !== id)
    });
  }, [clearError, state.batchDocs]);

  const showResults = state.status === 'success' && state.result && state.lastMode !== 'batch';
  const showBatchResults = state.status === 'success' && state.batchResults.length > 0;

  const inputDisabled = state.status === 'processing' || state.status === 'uploading';

  return (
    <div className="app">
      <Header
        apiLive={state.apiLive}
        onOpenSchemas={() => dispatch({ type: 'SET_DRAWER_OPEN', value: true })}
      />

      <motion.main className="section" initial="hidden" animate="visible" variants={pageVariants}>
        <div className="container">
          <motion.div variants={itemVariants}>
            <Hero />
          </motion.div>

          <motion.div variants={itemVariants}>
            <InputPanel
              activeTab={state.activeTab}
              onTabChange={(tab) => dispatch({ type: 'SET_TAB', tab })}
              file={state.file}
              onFileChange={(file) => {
                clearError();
                dispatch({ type: 'SET_FILE', file });
              }}
              onFileClear={() => {
                clearError();
                dispatch({ type: 'SET_FILE', file: null });
              }}
              textInput={state.textInput}
              onTextChange={(text) => {
                clearError();
                dispatch({ type: 'SET_TEXT', text });
              }}
              batchDocs={state.batchDocs}
              onBatchDocChange={updateBatchDoc}
              onAddBatchDoc={addBatchDoc}
              onRemoveBatchDoc={removeBatchDoc}
              docTypeSelector={
                state.activeTab !== 'batch' ? (
                  <DocTypeSelector
                    label="DOCUMENT TYPE (optional - leave blank for auto-detect)"
                    options={DOC_TYPES}
                    selected={state.selectedDocType}
                    onSelect={(value) => {
                      clearError();
                      dispatch({ type: 'SET_SELECTED_DOC_TYPE', value });
                    }}
                  />
                ) : null
              }
              onSubmit={handleSubmit}
              status={state.status}
              error={state.error}
              disabled={inputDisabled}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <PipelineVisualizer status={state.status} step={state.pipelineStep} />
          </motion.div>

          <AnimatePresence mode="wait">
            {showResults && (
              <ResultsPanel
                key="results"
                result={state.result}
                onNewExtraction={resetExtraction}
                inputText={state.textInput}
              />
            )}
          </AnimatePresence>

          {showBatchResults && (
            <motion.div variants={itemVariants}>
              <BatchResults results={state.batchResults} />
            </motion.div>
          )}
        </div>
      </motion.main>

      <SchemasDrawer
        open={state.drawerOpen}
        schemas={state.schemas}
        onClose={() => dispatch({ type: 'SET_DRAWER_OPEN', value: false })}
      />

      <Footer />
    </div>
  );
}
