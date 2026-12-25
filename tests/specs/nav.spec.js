import { test, expect } from '@playwright/test';
import { resetDB } from '../helpers.js';

const paths = (page) => page.locator('#main-nav a').evaluateAll((els) => els.map((el) => new URL(el.href).pathname));

const ALWAYS = ['/admin', '/admin/lists', '/admin/lists', '/admin/lists/forms', '/admin/lists/analytics'];
const RESTRICTED = [
  '/admin/campaigns', '/admin/templates', '/admin/campaigns/media', '/admin/campaigns/analytics',
  '/admin/subscribers', '/admin/subscribers/import', '/admin/subscribers/bounces',
  '/admin/settings', '/admin/users', '/admin/users/roles', '/admin/users/roles/lists',
  '/admin/settings/logs', '/admin/settings/maintenance',
];

test.beforeAll(async ({ browser }) => {
  await resetDB(browser);
});

test('the menu shows everything to an admin and only permitted pages to others', async ({ page, browser }) => {
  await page.goto('/admin');
  expect((await paths(page)).sort()).toEqual([...ALWAYS, ...RESTRICTED].sort());

  const role = await page.request.post('/api/roles/users', { data: { name: 'Bounces only', permissions: ['bounces:get'] } });
  expect(role.ok()).toBeTruthy();
  const user = await page.request.post('/api/users', { data: {
    username: 'limited', name: 'Limited', email: 'limited@example.com', type: 'user', status: 'enabled',
    password_login: true, password: 'limited000', user_role_id: (await role.json()).data.id,
  } });
  expect(user.ok()).toBeTruthy();

  const context = await browser.newContext({ storageState: { cookies: [], origins: [] } });
  const limited = await context.newPage();
  await limited.goto('/admin/login?next=/admin/lists');
  await limited.locator('input[name=username]').fill('limited');
  await limited.locator('input[name=password]').fill('limited000');
  await limited.locator('form[action="/admin/login"] button[type=submit]').click();
  await limited.waitForURL('**/admin/lists');
  expect((await paths(limited)).sort()).toEqual([...ALWAYS, '/admin/subscribers/bounces'].sort());
  await context.close();
});

test('the narrow menu works from the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 900 });
  await page.goto('/admin');
  const toggle = page.getByRole('button', { name: 'Menu', exact: true });
  const nav = page.locator('#main-nav');
  await expect(nav).toBeHidden();

  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(nav.getByRole('menuitem', { name: 'Bounces' })).toBeVisible();

  // Group titles are labels here, so Tab goes from link to link.
  await nav.getByRole('link', { name: 'Media' }).focus();
  await page.keyboard.press('Tab');
  await expect(nav.getByRole('menuitem', { name: 'All subscribers' })).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await expect(toggle).toBeFocused();
});
