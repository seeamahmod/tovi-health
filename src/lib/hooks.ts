import { useEffect, useState } from "react";

/** Runs `read` in the browser only, after the first paint, so the server HTML and the first render match. */
export function useClientValue<T>(read: () => T): T | null {
  const [value, setValue] = useState<T | null>(null);
  useEffect(() => setValue(read()), []);
  return value;
}
