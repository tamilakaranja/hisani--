import { useState, useEffect } from "react";

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("hisaniTheme") || "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("hisaniTheme", theme);
    } catch {
     
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  return { theme, toggleTheme };
}

export default useTheme;