import {StrictMode, createContext, useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@astryxdesign/theme-neutral/theme.css';
import '@astryxdesign/theme-neutral/fonts.css';
import {Theme} from '@astryxdesign/core/theme';
import {ivoryTheme, type Mode} from './theme';
import './site.css';
import App from './App.tsx';

export const ModeContext = createContext<{mode: Mode; toggle: () => void}>({mode: 'light', toggle: () => {}});

function firstMode(): Mode {
  try {
    const saved = localStorage.getItem('mode');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* storage can be unavailable */
  }
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function Root() {
  const [mode, setMode] = useState<Mode>(firstMode);
  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    document.documentElement.style.colorScheme = mode;
    try {
      localStorage.setItem('mode', mode);
    } catch {
      /* fine without it */
    }
  }, [mode]);
  return (
    <ModeContext.Provider value={{mode, toggle: () => setMode(mode === 'light' ? 'dark' : 'light')}}>
      <Theme theme={ivoryTheme} mode={mode}>
        <App />
      </Theme>
    </ModeContext.Provider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
