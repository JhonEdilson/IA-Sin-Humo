"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "ia-sin-humo:subscriber-email";

function readEmail(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(STORAGE_KEY);
}

function writeEmail(email: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, email);
}

export function useSubscriber() {
  const [email, setEmail] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setEmail(readEmail());
    setIsLoaded(true);
  }, []);

  const setSubscriberEmail = useCallback((value: string) => {
    writeEmail(value);
    setEmail(value);
  }, []);

  return { email, isLoaded, setSubscriberEmail };
}
