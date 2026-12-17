import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';

// Ivory paper, warm ink, and a yellow that marks what matters; at night the same idea on warm charcoal.
export const palettes = {
  light: {ivory: '#FAF6EC', paper: '#FFFDF7', line: '#E7DFCB', ink: '#1E1C17', ink2: '#5C5647', yellow: '#F5C83B', butter: '#FCEFC2', muted: '#F3EDDD', edge: '#CFC5AC'},
  dark: {ivory: '#15130F', paper: '#1E1B16', line: '#332F27', ink: '#F4EEE1', ink2: '#B3AA96', yellow: '#F5C83B', butter: '#262014', muted: '#221F19', edge: '#4A4438'},
};
export type Mode = keyof typeof palettes;
export const palette = palettes.light;
const L = palettes.light, D = palettes.dark;
const both = (k: keyof typeof L): [string, string] => [L[k], D[k]];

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
    '--color-background-body': both('ivory'),
    '--color-background-surface': both('ivory'),
    '--color-background-card': both('paper'),
    '--color-background-muted': both('muted'),
    '--color-background-yellow': ['#FCEFC2', '#3A3015'],
    '--color-text-yellow': ['#6B5208', '#F5D776'],
    '--color-border': both('line'),
    '--color-border-emphasized': both('edge'),
    '--color-text-primary': both('ink'),
    '--color-text-secondary': both('ink2'),
    '--color-icon-primary': both('ink'),
    '--color-icon-secondary': both('ink2'),
    '--color-accent': both('ink'),
    '--color-text-accent': both('ink'),
    '--color-on-accent': both('ivory'),
  },
});
