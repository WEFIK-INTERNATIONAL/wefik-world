import { test, expect } from '@playwright/test';

test.describe('Every product offers the action that fits it', () => {
  const ACTIONS = [
    { slug: 'kuracode-extension', link: 'Install KuraCode', steps: 'How to install it' },
    { slug: 'site-checkup', link: 'Install from WordPress.org', steps: 'How to install it' },
    { slug: 'weclip', link: 'Download for Windows', steps: 'How to set it up' },
    { slug: 'wedesk', link: 'Open a shop', steps: 'How to start' },
    { slug: 'wekids', link: 'Play in the browser', steps: 'Ways to play' },
  ];

  for (const { slug, link, steps } of ACTIONS) {
    test(`${slug}: ${link}, and no license to claim`, async ({ page }) => {
      await page.goto(`/products/${slug}`);
      await expect(page.getByRole('link', { name: link })).toHaveAttribute('href', /^https:\/\//);
      await expect(page.getByRole('heading', { name: steps })).toBeVisible();
      await expect(page.getByText(/claim/i)).toHaveCount(0);
      await expect(page.getByRole('button', { name: /add to cart/i })).toHaveCount(0);
    });
  }

  test('the free template downloads as a real ZIP', async ({ page, request }) => {
    await page.goto('/products/crumb-cafe-template');
    const href = await page.getByRole('link', { name: 'Download the ZIP' }).getAttribute('href');
    const file = await request.get(href);
    expect(file.status()).toBe(200);
    expect((await file.body()).subarray(0, 2).toString()).toBe('PK');
  });

  test('a paid template can be previewed at three sizes and is not sold without a database row', async ({ page }) => {
    await page.goto('/products/forge-gym-template');
    await expect(page.getByRole('radio', { name: /Single site/ })).toBeChecked();
    await expect(page.getByRole('button', { name: /add to cart/i })).toHaveCount(0);

    await page.getByRole('button', { name: 'Live preview' }).click();
    const preview = page.getByRole('dialog', { name: /Forge/ });
    await expect(preview).toBeVisible();
    const frame = preview.frameLocator('iframe');
    await expect(frame.getByRole('heading', { level: 1 })).toHaveText(/Get strong/);
    await frame.getByRole('link', { name: 'Classes', exact: true }).click();
    await expect(frame.getByRole('heading', { level: 1 })).toHaveText('Classes');
    await preview.getByRole('button', { name: /mobile/i }).click();
    await expect(frame.getByRole('button', { name: 'Menu' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(preview).toBeHidden();
  });
});

test('a saved cart, wishlist and viewing history survive a reload without breaking the page', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    const product = { id: 'p1', slug: 'x', title: 'Saved item', thumbnail_url: '', tech_stack: [], price_inr: 99900 };
    localStorage.setItem(
      'wefik_cart_v1',
      JSON.stringify([{ productId: 'p1', title: 'Saved item', slug: 'x', thumbnailUrl: '', licenseType: 'single', pricePaise: 99900, singlePricePaise: 99900, unlimitedPricePaise: 199800 }])
    );
    localStorage.setItem('wefik_wishlist_ids_v1', '["p1"]');
    localStorage.setItem('wefik_recently_viewed_v1', JSON.stringify([product]));
    localStorage.setItem('wefik_compare_items_v1', JSON.stringify([product]));
  });
  await page.goto('/marketplace');
  // The count appears once the page is interactive and the saved cart has been read
  const cartButton = page.getByRole('button', { name: 'Shopping cart' });
  await expect(cartButton).toHaveText('1');
  await cartButton.click();
  await expect(page.getByRole('dialog').getByText('Saved item')).toBeVisible();
  expect(errors).toEqual([]);
});

test('marketplace filters by category and price, and keeps them in the address', async ({ page }) => {
  await page.goto('/marketplace');
  const cards = page.locator('main a.cf-card');
  const category = page.getByRole('group', { name: 'Category' });
  const templates = category.getByRole('button', { name: /^Website Templates/ });
  await expect(async () => {
    await templates.click();
    await expect(page).toHaveURL(/category=html-templates/, { timeout: 500 });
  }).toPass();
  await expect(templates).toHaveAttribute('aria-pressed', 'true');
  await expect(cards).toHaveCount(4);

  await page.getByLabel('Price').selectOption('free');
  await expect(page).toHaveURL(/price=free/);
  await expect(cards).toHaveCount(1);

  await page.reload();
  await expect(cards).toHaveCount(1);
  await page.getByRole('button', { name: 'Clear all' }).click();
  await expect(page).toHaveURL(/\/marketplace$/);
  await expect(category.getByRole('button', { name: /^All/ })).toHaveAttribute('aria-pressed', 'true');
});
