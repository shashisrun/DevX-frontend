import { test, expect } from '@playwright/test';

test('project list loads', async ({ page }) => {
  await page.goto('http://localhost:5173/projects');
  await expect(page.getByText('Projects')).toBeVisible();
});
