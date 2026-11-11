import { describe, expect, it } from 'vitest';
import { colors } from '../../theme/tokens';

describe('scaffold', () => {
  it('exposes Sofia accent token', () => {
    expect(colors.accent).toBe('#c8a47e');
  });
});
