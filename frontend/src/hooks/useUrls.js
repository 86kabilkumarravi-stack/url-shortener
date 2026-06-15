import { useCallback, useEffect, useState } from 'react';
import { listUrls } from '@/api/urls.js';

export const useUrls = () => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await listUrls();
      setUrls(response.data.urls);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { urls, setUrls, loading, error, refresh };
};
