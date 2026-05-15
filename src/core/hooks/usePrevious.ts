import { useEffect, useRef } from "react";

/** Returns the previous render value of `value` (handy for comparisons). */
export function usePrevious<T>(value: T) {
  const ref = useRef<T | undefined>(undefined);
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}
