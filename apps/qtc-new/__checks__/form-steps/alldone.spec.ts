import { test, expect } from '@playwright/test'
import {
  fillGreatNews,
  fillHomePageForm,
  fillInsurance,
  fillSignature,
  fillSummary,
  fillYourIncomeForm,
  fillYourLenders,
  fillYourPPIRefunds,
} from '../shared/procedures'
import { APP_URL, FORM_DATA } from '../shared/data/configuration'

test.use({
  extraHTTPHeaders: {
    'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET || '',
  },
})

test('QTC Form Step - All Done', async ({ page }) => {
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

  await fillInsurance({ page })

  await fillSummary({ page })

  await page.waitForTimeout(3000)

  await fillSignature({ page })

  await page.waitForTimeout(3000)

  // Page node
  const currentPage = page.getByTestId('claim_step_12')

  // Verify the transition to the next screen with updated heading text
  const heading = await currentPage.locator(`h1:has-text("Thank you, ${FORM_DATA.firstname}!")`)
  await expect(heading).toBeVisible()

  await expect(
    currentPage.getByText('We have received your claim information and will start processing it soon.')
  ).toBeVisible()

  await expect(currentPage.getByText('Your refund could be')).toBeVisible()
  await expect(currentPage.getByText('£24,752')).toBeVisible()

  await expect(currentPage.getByText('What happens next?')).toBeVisible()

  await expect(
    currentPage.getByText(
      'You will receive further updates about your claim through the contact details you have shared with us. All you have to do is sit back, relax, and wait until then.'
    )
  ).toBeVisible()

  await expect(currentPage.getByText('Terms of Engagement')).toBeVisible()
})
