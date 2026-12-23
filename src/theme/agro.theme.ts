import { defineTheme } from '@astryxdesign/core/theme'
import { neutralTheme } from '@astryxdesign/theme-neutral'

export const colorModes = ['light']

/** Astryx controls in Agro's colours. The hex values mirror the tokens in styles/tokens.css. */
export const agroTheme = defineTheme({
  name: 'agro',
  extends: neutralTheme,
  typography: {
    body: { family: 'Anek Latin Variable', fallbacks: 'ui-sans-serif, system-ui, sans-serif' },
    heading: { family: 'Anek Latin Variable', fallbacks: 'ui-sans-serif, system-ui, sans-serif' },
  },
  tokens: {
    '--color-accent': '#0b2a1a',
    '--color-on-accent': '#f8fcf8',
    '--color-text-primary': '#0b2a1a',
    '--color-text-secondary': '#3f5a4a',
    '--color-text-accent': '#0b2a1a',
    '--color-background-body': '#f8fcf8',
    '--color-background-surface': '#f8fcf8',
    '--color-background-card': '#f8fcf8',
    '--color-background-popover': '#f8fcf8',
    '--color-border-control': '#5c7466',
  },
  components: {
    button: {
      base: { borderRadius: '9999px', fontWeight: '650' },
    },
  },
})
