import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';

// Ivory paper, warm ink, and a yellow that marks what matters.
export const palette = {
  ivory: '#FAF6EC',
  paper: '#FFFDF7',
  line: '#E7DFCB',
  ink: '#1E1C17',
  ink2: '#5C5647',
  yellow: '#F5C83B',
  butter: '#FCEFC2',
};

export const ivoryTheme = defineTheme({
  name: 'ivory',
  extends: neutralTheme,
  typography: {
    heading: {family: 'Space Grotesk', fallbacks: 'system-ui, sans-serif'},
    body: {family: 'Figtree', fallbacks: 'system-ui, sans-serif'},
    code: {family: 'IBM Plex Mono', fallbacks: 'ui-monospace, monospace'},
  },
  radius: {base: 6, multiplier: 1},
  tokens: {
    '--color-background-body': palette.ivory,
    '--color-background-surface': palette.ivory,
    '--color-background-card': palette.paper,
    '--color-background-muted': '#F3EDDD',
    '--color-background-yellow': palette.butter,
    '--color-border': palette.line,
    '--color-border-emphasized': '#CFC5AC',
    '--color-text-primary': palette.ink,
    '--color-text-secondary': palette.ink2,
    '--color-icon-primary': palette.ink,
    '--color-icon-secondary': palette.ink2,
    '--color-accent': palette.ink,
    '--color-text-accent': palette.ink,
    '--color-on-accent': palette.ivory,
  },
});
