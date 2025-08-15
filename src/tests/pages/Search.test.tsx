import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Search from '../../pages/Search';

describe('Search', () => {
  it('renders search results', () => {
    render(<Search />);
    expect(screen.getByText(/Search Results/i)).toBeDefined();
  });
});
