import { useEffect } from "react";

export function useEscape(handler, active) {
  useEffect(() => {
    if (!active) return;

    function onKeyDown(event) {
      if (event.key === "Escape") {
        handler(event);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [handler, active]);
}
