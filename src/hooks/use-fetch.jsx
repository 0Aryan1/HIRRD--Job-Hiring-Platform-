import { useState } from "react";
import { useSession } from '@clerk/clerk-react'

const useFetch = (cb, options = {}) => {
  const [data, setData] = useState(undefined);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);

  const { session, isLoaded } = useSession();

  const fn = async (...args) => {
    setLoading(true);
    setError(null);

    try {
      if (!isLoaded || !session) {
        throw new Error("Session not ready");
      }

      const supabaseAccessToken = await session.getToken({
        template: 'supabase',
      });

      const response = await cb(supabaseAccessToken, options, ...args);
      setData(response);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  return { fn, data, loading, error, isReady: isLoaded && !!session };
};

export default useFetch;