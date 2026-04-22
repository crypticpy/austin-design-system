import type { AustinColorSlug } from './colors';

export const AUSTIN_SEMANTIC_COLORS = {
  brand: {
    primary: 'logo-blue',
    secondary: 'logo-green',
    secondaryAccessible: 'compliant-green',
  },
  surface: {
    page: 'faded-white',
    info: 'light-blue',
    success: 'light-green',
  },
  text: {
    primary: 'dark-blue',
    secondary: 'dark-gray',
  },
  status: {
    error: 'red',
    warning: 'yellow',
    info: 'cyan',
    success: 'compliant-green',
  },
  border: {
    subtle: 'light-gray',
    strong: 'dark-blue',
  },
} as const satisfies Record<string, Record<string, AustinColorSlug>>;

export const AUSTIN_COMPONENT_DEFAULTS = {
  button: {
    primary: {
      background: 'logo-blue',
      foreground: '#FFFFFF',
    },
    secondary: {
      background: 'compliant-green',
      foreground: '#FFFFFF',
    },
  },
  page: {
    background: 'faded-white',
    foreground: 'dark-blue',
  },
  card: {
    background: '#FFFFFF',
    foreground: 'dark-blue',
    border: 'light-gray',
  },
} as const;
