import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('axe: no serious or critical WCAG 2.x A/AA violations on the homepage', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(500);
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
});

test('axe: cart dialog and search panel', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('combobox').fill('گوشی');
  await expect(page.getByRole('option').first()).toBeVisible();
  const search = await new AxeBuilder({ page }).include('[role=search]').analyze();
  expect(search.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: /^سبد خرید،/ }).click();
  const dialog = await new AxeBuilder({ page }).include('[role=dialog]').analyze();
  expect(dialog.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
});
