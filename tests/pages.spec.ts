import { test, expect } from '@playwright/test';

test('TapCard page shows the product and links to the app', async ({ page }) => {
  await page.goto('/tapcard');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('TapCard');
  await expect(page.getByRole('link', { name: /Make my card, free/ }).first()).toHaveAttribute(
    'href',
    'https://tap.zeye.app/login?next=/dashboard',
  );
  await expect(page.getByText('Replies to negative reviews always wait for your approval.')).toBeVisible();
});

test('TapCard is linked from the home page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'See TapCard' }).click();
  await expect(page).toHaveURL(/\/tapcard$/);
});

test('TapCard WhatsApp goes to the TapCard number', async ({ page }) => {
  await page.goto('/tapcard');
  await expect(page.getByRole('link', { name: /Order cards on WhatsApp/ })).toHaveAttribute('href', /wa\.me\/917877150691/);
  await expect(page.getByRole('link', { name: 'Chat with Rapid Corp on WhatsApp' })).toHaveAttribute('href', /wa\.me\/917877150691/);
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Chat with Rapid Corp on WhatsApp' })).toHaveAttribute('href', /wa\.me\/919828519299/);
});

test('Return policy page is linked from product pages and says no returns', async ({ page }) => {
  await page.goto('/products/networking/network-switch/tp-link-omada-poe-switch-28-port-l2-plus-managed-24-ge-plus-4-sg2428p');
  const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(ld.join('')).toContain('MerchantReturnNotPermitted');
  await page.getByRole('link', { name: 'Return policy' }).click();
  await expect(page).toHaveURL(/\/return-policy$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Return & Refund Policy');
  await expect(page.getByText('all sales are final', { exact: false }).first()).toBeVisible();
});
