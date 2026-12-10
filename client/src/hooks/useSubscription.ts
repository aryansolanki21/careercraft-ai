import axios from "axios";
import { useCallback, useEffect, useRef, useState } from "react";

import { getSubscription } from "../services/billing.service";
import type { SubscriptionDetails } from "../services/billing.service";
import { useAppData } from "../context/useAppData";

const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;

    if (typeof message === "string" && message.trim()) {
      return message;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Unable to load your subscription details.";
};

export const useSubscription = () => {
  const { isAuth, user } = useAppData();

  const [subscription, setSubscription] = useState<SubscriptionDetails | null>(
    null,
  );

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Prevent outdated requests from overwriting newer results.
  const requestIdRef = useRef(0);

  const loadSubscription = useCallback(async (): Promise<void> => {
    if (!isAuth) {
      setSubscription(null);
      setError(null);
      setLoading(false);
      return;
    }

    const requestId = ++requestIdRef.current;

    setLoading(true);
    setError(null);

    try {
      const data = await getSubscription();

      if (requestId !== requestIdRef.current) return;

      setSubscription(data);
      setError(null);
    } catch (error: unknown) {
      if (requestId !== requestIdRef.current) return;

      setSubscription(null);
      setError(getErrorMessage(error));
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, [isAuth]);

  useEffect(() => {
    if (!isAuth) {
      requestIdRef.current++;

      setSubscription(null);
      setError(null);
      setLoading(false);

      return;
    }

    void loadSubscription();

    return () => {
      requestIdRef.current++;
    };
  }, [isAuth, user?.subscription, loadSubscription]);

  const refetch = useCallback(async (): Promise<void> => {
    await loadSubscription();
  }, [loadSubscription]);

  return {
    subscription,
    loading: isAuth && loading,
    error,
    refetch,
  };
};
