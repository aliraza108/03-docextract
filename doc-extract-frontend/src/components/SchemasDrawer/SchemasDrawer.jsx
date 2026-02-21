import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import styles from './SchemasDrawer.module.css';

const normalizeSchemas = (schemas) => {
  if (!schemas) {
    return [];
  }
  if (Array.isArray(schemas)) {
    return schemas.map((schema) => ({
      name: schema.name || schema.type || 'schema',
      fields: schema.fields || schema.properties || []
    }));
  }
  if (schemas.schemas) {
    return Object.entries(schemas.schemas).map(([name, fields]) => ({ name, fields }));
  }
  return Object.entries(schemas).map(([name, fields]) => ({ name, fields }));
};

export default function SchemasDrawer({ open, schemas, onClose }) {
  const [expanded, setExpanded] = useState({});
  const items = useMemo(() => normalizeSchemas(schemas), [schemas]);

  const toggle = (name) => {
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className={styles.drawer}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <div className={styles.drawerHeader}>
              <div>SUPPORTED SCHEMAS</div>
              <button type="button" className={styles.closeButton} onClick={onClose}>
                [  ]
              </button>
            </div>
            <div className={styles.drawerBody}>
              {items.length === 0 && <div className={styles.empty}>No schemas loaded.</div>}
              {items.map((item) => (
                <div key={item.name} className={styles.schemaBlock}>
                  <button
                    type="button"
                    className={styles.schemaHeader}
                    onClick={() => toggle(item.name)}
                  >
                    {item.name.toUpperCase()}
                  </button>
                  {expanded[item.name] && (
                    <div className={styles.schemaFields}>
                      {Array.isArray(item.fields)
                        ? item.fields.map((field, index) => (
                            <div key={`${item.name}-${field}-${index}`}>{`- ${field}`}</div>
                          ))
                        : Object.keys(item.fields || {}).map((field) => (
                            <div key={`${item.name}-${field}`}>{`- ${field}`}</div>
                          ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
