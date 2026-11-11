import { createGlobalStyle, ThemeProvider as StyledThemeProvider } from 'styled-components';
import type { ReactNode } from 'react';
import { breakpoints } from './breakpoints';
import { colors, gaps, padding, radius, shadows, typography } from './tokens';

function cssVarName(section: string, key: string): string {
  return `--${section}-${key}`;
}

export const GlobalStyle = createGlobalStyle`
  :root {
    ${Object.entries(colors)
      .map(([key, value]) => `${cssVarName('color', key)}: ${value};`)
      .join('\n    ')}
    ${Object.entries(padding)
      .map(([key, value]) => `${cssVarName('spacing', key)}: ${value};`)
      .join('\n    ')}
    ${Object.entries(gaps)
      .map(([key, value]) => `${cssVarName('spacing', key)}: ${value};`)
      .join('\n    ')}
    ${Object.entries(radius)
      .map(([key, value]) => `${cssVarName('radius', key)}: ${value};`)
      .join('\n    ')}
    ${Object.entries(shadows)
      .map(([key, value]) => `${cssVarName('effect', key)}: ${value};`)
      .join('\n    ')}
    ${Object.entries(breakpoints)
      .map(([key, value]) => `--token-breakpoint-${key}: ${value};`)
      .join('\n    ')}
    --accent-token: ${colors.accent};
    --home-background: ${colors['color-24']};
    --font-body: ${typography.body.family}, sans-serif;
    --font-heading: ${typography['heading-lg-19'].family}, serif;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body, #root {
    min-height: 100%;
  }

  body {
    margin: 0;
    font-family: var(--font-body);
    color: ${colors.secondary};
    background: ${colors['color-24']};
    background-image: var(--effect-gradient);
    background-attachment: fixed;
  }

  a {
    color: var(--accent-token);
  }

  :focus-visible {
    outline: 2px solid var(--accent-token);
    outline-offset: 2px;
  }
`;

const theme = {
  colors,
  padding,
  gaps,
  radius,
  shadows,
  typography,
  breakpoints,
};

export type AppTheme = typeof theme;

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <StyledThemeProvider theme={theme}>
      <GlobalStyle />
      {children}
    </StyledThemeProvider>
  );
}

export { theme };
