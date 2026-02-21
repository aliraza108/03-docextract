import { useEffect } from 'react';
import { getSchemas } from '../services/api';

export const useSchemas = (setSchemas, setError) => {
  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const data = await getSchemas();
        if (mounted) {
          setSchemas(data);
        }
      } catch (error) {
        if (mounted && setError) {
          setError('Unable to load schemas.');
        }
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, [setSchemas, setError]);
};
