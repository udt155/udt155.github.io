import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@astryxdesign/theme-neutral/theme.css';
import '@astryxdesign/theme-neutral/fonts.css';
import {Theme} from '@astryxdesign/core/theme';
import {ivoryTheme} from './theme';
import './site.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Theme theme={ivoryTheme} mode="light">
      <App />
    </Theme>
  </StrictMode>,
);
