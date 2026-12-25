import { test, expect } from '@playwright/test';
import { resetDB } from '../helpers.js';

test.beforeAll(async ({ browser }) => {
  await resetDB(browser);
});

async function openBuilder(page) {
  const { data } = await (await page.request.get('/api/templates')).json();
  await page.goto(`/admin/templates/${data.find((t) => t.type === 'campaign_visual').id}`);
  const frame = page.frameLocator('iframe#visual-editor');
  await expect(frame.getByRole('tab', { name: 'Styles' })).toBeVisible();
  return frame;
}

// The tooltip box is as large as the element it describes, so any background hides that element.
test('a tooltip does not cover the element it describes', async ({ page }) => {
  await page.goto('/admin/campaigns');
  await page.locator('main tbody a[title]:visible').first().hover();
  await expect(page.locator('.ot-tooltip')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
});

test('on a phone the side panel opens below the email', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const frame = await openBuilder(page);
  const toolbar = await frame.getByRole('tablist').last().boundingBox();
  const email = await frame.getByText('Hello').first().boundingBox();
  const panel = await frame.getByRole('tab', { name: 'Styles' }).boundingBox();
  expect(panel.y).toBeGreaterThan(toolbar.y + toolbar.height);
  expect(panel.y).toBeGreaterThan(email.y + email.height);

  // Close the panel, then tap a block further down: the panel reopens and the block stays in view.
  await frame.locator('button:has([data-testid=LastPageOutlinedIcon])').click();
  await expect(frame.getByRole('tab', { name: 'Styles' })).toBeHidden();
  await frame.getByText('This is a button').click();
  await expect(frame.getByRole('tab', { name: 'Inspect' })).toHaveAttribute('aria-selected', 'true');
  await expect(frame.getByText('This is a button')).toBeInViewport();

  // The same when the panel is closed and opened again with its button.
  await frame.locator('button:has([data-testid=LastPageOutlinedIcon])').click();
  await expect(frame.getByRole('tab', { name: 'Inspect' })).toBeHidden();
  await frame.getByRole('heading').first().scrollIntoViewIfNeeded();
  await frame.locator('button:has([data-testid=AppRegistrationOutlinedIcon])').click();
  await expect(frame.getByText('This is a button')).toBeInViewport({ ratio: 1 });
});

// Static files are cached for a year, so an unversioned address would keep serving the old builder.
test('the email builder script address changes with each release', async ({ page }) => {
  const frame = await openBuilder(page);
  const src = await frame.locator('script[src]').getAttribute('src');
  const version = await page.locator('link[href*="courier.css"]').evaluate((el) => new URL(el.href).search);
  expect(version).toMatch(/^\?v=.+/);
  expect(new URL(src).search).toBe(version);
});
