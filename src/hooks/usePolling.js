"use client";

import {
  useEffect,
  useRef,
} from "react";

export default function usePolling(
  callback,
  delay = 10000
) {
  const savedCallback = useRef();

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!delay) return;

    const interval = setInterval(() => {
      savedCallback.current();
    }, delay);

    return () =>
      clearInterval(interval);
  }, [delay]);
}