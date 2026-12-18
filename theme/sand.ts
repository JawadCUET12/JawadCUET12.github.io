import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// The site's own palette. After editing: npm run theme
export const sandTheme = defineTheme({
  name: 'sand',
  extends: neutralTheme,
  typography: {
    scale: {base: 16, ratio: 1.2},
    body: {family: 'Inter', fallbacks: 'system-ui, sans-serif'},
    heading: {family: 'Space Grotesk', fallbacks: 'Inter, sans-serif'},
  },
  tokens: {
    '--color-background-body': ['#f7f1e6', '#1a1612'],
    '--color-background-surface': ['#f7f1e6', '#1a1612'],
    '--color-background-card': ['#fffaf1', '#211c16'],
    '--color-background-popover': ['#fffaf1', '#2a241c'],
    '--color-background-muted': ['#ece1cd', '#25201a'],
    '--color-neutral': ['#e4d7bf', '#3a3228'],
    '--color-text-primary': ['#241d16', '#f1e9dc'],
    '--color-text-secondary': ['#62574a', '#b8ab98'],
    '--color-icon-primary': ['#241d16', '#f1e9dc'],
    '--color-icon-secondary': ['#62574a', '#b8ab98'],
    '--color-border': ['#ddd0b9', '#3a3228'],
    '--color-border-emphasized': ['#8a7c68', '#8a7c68'],
    '--color-accent': ['#c22a25', '#ff6b61'],
    '--color-on-accent': ['#ffffff', '#1a1612'],
    '--color-text-accent': ['#9c2a22', '#ff8f86'],
    '--size-element-sm': '36px',
    '--size-element-md': '44px',
    '--size-element-lg': '48px',
    '--color-icon-accent': ['#c22a25', '#ff6b61'],
  },
  components: {
    'progress-bar-track': {base: {backgroundColor: 'var(--color-neutral)'}},
    button: {
      base: {borderRadius: '9999px', paddingInline: '20px'},
      'variant:primary': {backgroundColor: 'var(--color-text-primary)', color: 'var(--color-background-body)'},
    },
  },
});
