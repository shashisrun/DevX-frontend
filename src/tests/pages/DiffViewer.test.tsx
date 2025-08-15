import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import DiffViewer from '../../pages/DiffViewer';

describe('DiffViewer', () => {
  it('renders diff viewer', () => {
    render(<DiffViewer />);
    expect(screen.getByText(/Diff Viewer/i)).toBeDefined();
  });
});
