import { describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { colors } from '../../theme/tokens';
import { FontAwesomeIconDemo } from '../demo/FontAwesomeIconDemo';
import { ThemeProvider } from '../../theme';

describe('scaffold', () => {
  it('exposes Sofia accent token', () => {
    expect(colors.accent).toBe('#c8a47e');
  });

  it('renders ThemeProvider shell and FontAwesome demo without throw', () => {
    render(
      <ThemeProvider>
        <FontAwesomeIconDemo />
      </ThemeProvider>,
    );
    expect(screen.getByLabelText('Font Awesome demo')).toBeTruthy();
    cleanup();
  });
});
