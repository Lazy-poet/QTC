import { test, expect } from '@playwright/test'
import {
  fillContact,
  fillHomePageForm,
  fillInsurance,
  fillSummary,
  fillIncomeForm,
  fillLenders,
  fillRefunds,
  testCanvasSignature,
} from '../shared/procedures'
import { APP_URL, FORM_DATA } from '../shared/data/configuration'

test.use({
  extraHTTPHeaders: {
    'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET || '',
  },
})

test('QTC Form Step - Signature', async ({ page }) => {
  await page.context().clearCookies()

  const targetUrl = process.env.NEXT_PUBLIC_VERCEL_URL || APP_URL

  // Navigate to the target URL
  const response = await page.goto(targetUrl)

  // Verify the page loaded successfully
  expect(response?.status()).toBeLessThan(400)

  // Wait for the page to be fully loaded
  await page.waitForLoadState('networkidle')

  await fillHomePageForm({ page })

  await fillIncomeForm({ page })

  await fillLenders({ page })

  await fillRefunds({ page })

  await fillContact({ page })

  await fillInsurance({ page })

  await fillSummary({ page })

  // Page node
  const currentPage = page.getByTestId('claim_step_11')

  // Verify the transition to the next screen with updated heading text
  const heading = await currentPage.locator('h1:has-text("Your signature")')
  await expect(heading).toBeVisible()

  await testCanvasSignature({ currentPage, page })

  const canvasDiv = await currentPage.locator('form > div:nth-child(1)')

  const canvasNameSection = await canvasDiv.getByText(`Name: ${FORM_DATA.firstname} ${FORM_DATA.lastname}`)

  await expect(canvasNameSection).toBeVisible()

  const canvasClearButton = await canvasDiv.getByRole('button', { name: 'Clear' })
  await expect(canvasClearButton).toBeVisible()
  await canvasClearButton.click()

  await testCanvasSignature({ currentPage, page })

  const signatureEnsureText = await canvasDiv.getByText(
    'Please ensure your signature is accurate. You can start again by pressing "Clear"'
  )
  await expect(signatureEnsureText).toBeVisible()

  const signInformation = await currentPage.locator('form > div:nth-child(2)')
  await expect(signInformation.locator('h2', { hasText: 'What are you signing;' })).toBeVisible()

  await expect(
    signInformation.getByText(
      'Allows HMRC to discuss and disclose information with us relating to your claim and tax records'
    )
  ).toBeVisible()
  await expect(
    signInformation.getByText(
      'This is the claim form that will be submitted on your behalf and includes your appointment of nominee'
    )
  ).toBeVisible()

  const submitButton = await currentPage.locator('#btnNext-11')

  await expect(submitButton).toHaveText('Submit0 seconds remaining...')
  await submitButton.click()
})
