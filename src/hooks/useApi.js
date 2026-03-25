import React, { useState, useEffect } from 'react';

export const useApi = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const result = await response.json();
        setData(Array.isArray(result) ? result : []);
      } catch (err) {
        console.warn('API fetch warning:', err);
        setError(err.message || err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };
    if (url) fetchData();
  }, [url]);

  return { data, loading, error };
};


