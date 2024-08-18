import { test, expect, Page } from '@playwright/test'
import {
  fillGreatNews,
  fillHomePageForm,
  fillYourIncomeForm,
  fillYourLenders,
  fillYourPPIRefunds,
} from '../shared/procedures'
import { APP_URL, FORM_DATA } from '../shared/data/configuration'
import { inputTestCase } from '../shared/generic/genericInput'
test.use({
  extraHTTPHeaders: {
    'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET || '',
  },
})

test('QTC Form Step - Insurance - Confirm your identity', async ({ page }) => {
  const targetUrl = process.env.ENVIRONMENT_URL || APP_URL

  // Navigate to the target URL
  const response = await page.goto(targetUrl)

  // Verify the page loaded successfully
  expect(response?.status()).toBeLessThan(400)

  // Wait for the page to be fully loaded
  await page.waitForLoadState('networkidle')

  await fillHomePageForm({ page })

  await fillYourIncomeForm({ page })

  await fillYourLenders({ page })

  await fillYourPPIRefunds({ page })

  await fillGreatNews({ page })

  // Page node
  const currentPage = page.getByTestId('claim_step_9')

  // Verify the transition to the next screen with updated heading text
  const heading = currentPage.locator('h1:has-text("Confirm your identity")')
  await expect(heading).toBeVisible()

  // Form test case..
  // Locate the mobile telephone input
  await inputTestCase({
    page: currentPage,
    sectionLocator: 'form > div',
    labelText: 'National Insurance number',
    inputValue: FORM_DATA.NINumber,
    placeholderText: 'e.g. AB123456C',
  })

  // // Locate the button
  const Button2 = await currentPage.locator('#btnNext-9')

  // // Validate the button text
  await expect(Button2).toHaveText('Continue8 seconds remaining...')

  // // Click the button again
  await Button2.click()
})
