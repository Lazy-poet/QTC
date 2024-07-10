// @ts-ignore
import { test, expect } from '@playwright/test'

// You can override the default Playwright test timeout of 30s
// test.setTimeout(60_000);

test.use({
  extraHTTPHeaders: {
    'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET,
  },
})

test('QTC HOMEPAGE', async ({ page }) => {
  const targetUrl = process.env.ENVIRONMENT_URL || 'https://quicktaxclaims.co.uk/'
  const response = await page.goto(targetUrl)
  expect(response?.status()).toBeLessThan(400)
  await expect(page).toHaveTitle(/Quick Tax Claims Limited/)
  await page.screenshot({ path: 'homepage.jpg' })
})
