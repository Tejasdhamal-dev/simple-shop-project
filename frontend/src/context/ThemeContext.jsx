import { createContext, useContext, useEffect, useState } from "react";
import { getStorageItem, setStorageItem } from "../utils/storage";

const ThemeContext = createContext();
const THEME_KEY = "simpleshop_dark_mode";

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() =>
    getStorageItem(THEME_KEY, false)
  );

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    setStorageItem(THEME_KEY, darkMode);
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
