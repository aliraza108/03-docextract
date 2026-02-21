import { useEffect } from 'react';
import { checkHealth } from '../services/api';

export const useHealthCheck = (setApiLive, setError) => {
  useEffect(() => {
    let mounted = true;

    const run = async () => {
      try {
        await checkHealth();
        if (mounted) {
          setApiLive(true);
        }
      } catch (error) {
        if (mounted) {
          setApiLive(false);
          if (setError) {
            setError('API health check failed.');
          }
        }
      }
    };

    run();
    const id = setInterval(run, 30000);

    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, [setApiLive, setError]);
};
