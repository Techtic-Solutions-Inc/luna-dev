import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { colors } from '../../theme/tokens';
import App from '../../App';
import { FontAwesomeIconDemo } from '../demo/FontAwesomeIconDemo';

describe('scaffold', () => {
  it('exposes Sofia accent token', () => {
    expect(colors.accent).toBe('#c8a47e');
  });

  it('renders App shell and FontAwesome demo without throw', () => {
    render(<App />);
    render(<FontAwesomeIconDemo />);
    expect(document.getElementById('root') ?? document.body).toBeTruthy();
    expect(screen.getByLabelText('Font Awesome demo')).toBeTruthy();
  });
});
