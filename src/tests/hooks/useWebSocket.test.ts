import { describe, it, expect } from 'vitest';
import { useWebSocket } from '../../hooks/useWebSocket';

describe('useWebSocket', () => {
  it('should initialize WebSocket', () => {
    // TODO: mock WebSocket and test connection
    expect(useWebSocket).toBeDefined();
  });
});
