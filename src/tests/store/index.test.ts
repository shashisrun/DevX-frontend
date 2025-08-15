import { describe, it, expect } from 'vitest';
import { useStore } from '../../store';

describe('useStore', () => {
  it('should be defined', () => {
    expect(useStore).toBeDefined();
  });
});
