import { describe, it, expect } from 'vitest';
import { formatDate, formatStatus } from '../../utils/format';

describe('format utils', () => {
  it('formats date', () => {
    expect(formatDate('2025-08-15T12:00:00Z')).toMatch(/2025/);
  });
  it('formats status', () => {
    expect(formatStatus('idle')).toBe('Idle');
  });
});
