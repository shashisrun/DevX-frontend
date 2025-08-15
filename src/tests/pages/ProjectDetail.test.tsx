import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProjectDetail from '../../pages/ProjectDetail';

describe('ProjectDetail', () => {
  it('renders project detail', () => {
    render(<ProjectDetail />);
    expect(screen.getByText(/File tree and editor coming soon/i)).toBeDefined();
  });
});
