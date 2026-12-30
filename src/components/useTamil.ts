import { useEffect, useState } from "react";
export function useTamil() {
  const [ta, set] = useState(false);
  useEffect(() => {
    function read() {
      try {
        set(localStorage.getItem("story-language") === "ta");
      } catch {}
    }
    read();
    window.addEventListener("language-choice", read);
    return () => window.removeEventListener("language-choice", read);
  }, []);
  function toggle() {
    set(!ta);
    try {
      localStorage.setItem("story-language", ta ? "en" : "ta");
      window.dispatchEvent(new Event("language-choice"));
    } catch {}
  }
  return [ta, toggle] as const;
}
