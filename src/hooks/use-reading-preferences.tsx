import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type ReadingTheme = "light" | "dark";
export type ReadingFont = "serif" | "sans";

interface ReadingPreferences {
  theme: ReadingTheme;
  fontSize: number;
  fontFamily: ReadingFont;
  lineHeight: number;
  setTheme: (theme: ReadingTheme) => void;
  setFontSize: (size: number) => void;
  setFontFamily: (family: ReadingFont) => void;
  setLineHeight: (height: number) => void;
}

const ReadingPreferencesContext = createContext<ReadingPreferences | null>(null);
const STORAGE_KEY = "selah-reading-preferences";

export function ReadingPreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ReadingTheme>("light");
  const [fontSize, setFontSizeState] = useState(22);
  const [fontFamily, setFontFamily] = useState<ReadingFont>("serif");
  const [lineHeight, setLineHeight] = useState(1.9);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) return;
      const value = JSON.parse(stored) as Record<string, unknown>;
      if (value["theme"] === "dark" || value["theme"] === "light") setTheme(value["theme"]);
      if (typeof value["fontSize"] === "number") setFontSizeState(value["fontSize"]);
      if (value["fontFamily"] === "serif" || value["fontFamily"] === "sans") {
        setFontFamily(value["fontFamily"]);
      }
      if (typeof value["lineHeight"] === "number") setLineHeight(value["lineHeight"]);
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const value = useMemo<ReadingPreferences>(
    () => ({
      theme,
      fontSize,
      fontFamily,
      lineHeight,
      setTheme: (nextTheme) => {
        setTheme(nextTheme);
        try {
          const current = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}") as Record<
            string,
            unknown
          >;
          window.localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ ...current, theme: nextTheme }),
          );
        } catch {
          // The visual preference still applies when storage is unavailable.
        }
      },
      setFontSize: (size) => {
        const safeSize = Math.max(17, Math.min(32, size));
        setFontSizeState(safeSize);
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ theme, fontSize: safeSize, fontFamily, lineHeight }),
        );
      },
      setFontFamily: (family) => {
        setFontFamily(family);
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ theme, fontSize, fontFamily: family, lineHeight }),
        );
      },
      setLineHeight: (height) => {
        const safeHeight = height < 1.7 ? 1.6 : 1.9;
        setLineHeight(safeHeight);
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ theme, fontSize, fontFamily, lineHeight: safeHeight }),
        );
      },
    }),
    [theme, fontSize, fontFamily, lineHeight],
  );

  return (
    <ReadingPreferencesContext.Provider value={value}>
      {children}
    </ReadingPreferencesContext.Provider>
  );
}

export function useReadingPreferences() {
  const context = useContext(ReadingPreferencesContext);
  if (!context) throw new Error("useReadingPreferences precisa estar dentro do provedor.");
  return context;
}
