import { useEffect, useState } from "react";

/* True once the first screen has loaded and the browser is idle. Pictures further down switch from
   lazy to eager at that point, so a jump to "See the work" never lands on empty frames. */
export function useIdle() {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => setIdle(true), 600);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, []);
  return idle;
}
