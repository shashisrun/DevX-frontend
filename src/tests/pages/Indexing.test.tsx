import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Indexing from '../../pages/Indexing';

describe('Indexing', () => {
  it('renders progress bars', () => {
    render(<Indexing />);
    expect(screen.getByText(/Indexing Progress/i)).toBeDefined();
  });
});
