import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProjectList from '../../pages/ProjectList';

describe('ProjectList', () => {
  it('renders loading state', () => {
    render(<ProjectList />);
    expect(screen.getByText(/Loading projects/i)).toBeDefined();
  });
});
