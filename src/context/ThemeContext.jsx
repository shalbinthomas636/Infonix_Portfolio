import { createContext, useContext, useEffect, useState } from 'react';

export const PALETTES = [
  { id: 'lime', name: 'Neon Lime', swatch: ['#cdf23b', '#35b5ff'] },
  { id: 'cyan', name: 'Cyber Cyan', swatch: ['#22d3ee', '#818cf8'] },
  { id: 'violet', name: 'Violet Pulse', swatch: ['#c084fc', '#f472b6'] },
  { id: 'amber', name: 'Amber Signal', swatch: ['#fbbf24', '#fb7185'] },
  { id: 'matrix', name: 'Matrix Green', swatch: ['#39ff14', '#00e5a8'] },
];

const ThemeCtx = createContext(null);

const read = (key, fallback) => {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
};
const write = (key, value) => {
  try { localStorage.setItem(key, value); } catch { /* storage unavailable */ }
};

// Stores light/dark mode and the colour palette, and applies them to <html>
export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => read('pf-mode', 'dark'));
  const [palette, setPalette] = useState(() => read('pf-palette', 'lime'));

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = mode;
    root.dataset.palette = palette;
    write('pf-mode', mode);
    write('pf-palette', palette);
  }, [mode, palette]);

  return (
    <ThemeCtx.Provider value={{ mode, setMode, palette, setPalette }}>
      {children}
    </ThemeCtx.Provider>
  );
}

export const useTheme = () => useContext(ThemeCtx);
