import { test, expect } from '@playwright/test'
import { fillHomePageForm, fillIncomeForm, fillLenders } from '../shared/procedures'
import { APP_URL } from '../shared/data/configuration'
import { fillTheRefundLenderItem, refundLenderItemValidation } from '../utilities/refund.util'
import { LENDERS_DATA } from '../shared/data/lenders.data'
test.use({
  extraHTTPHeaders: {
    'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET || '',
  },
})
test('QTC Form Step - Your PPI Refund(s)', async ({ page }) => {
  const targetUrl = process.env.NEXT_PUBLIC_VERCEL_URL || APP_URL

  // Navigate to the target URL
  const response = await page.goto(targetUrl)

  // Verify the page loaded successfully
  expect(response?.status()).toBeLessThan(400)

  // Wait for the page to be fully loaded
  await page.waitForLoadState('networkidle')

  await fillHomePageForm({ page })

  await fillIncomeForm({ page })

  await fillLenders({ page, moreThanOneSelection: true })

  const currentPage = page.getByTestId('claim_step_2')

  // Starting PPI refund test cases..
  // Verify the transition to the next screen with updated heading text
  await expect(currentPage.locator('h1:has-text("Your PPI refund(s)")')).toBeVisible({ timeout: 10000 })

  const lenderElements = await currentPage.locator('form > div:nth-child(1) > div')

  await expect(lenderElements).toHaveCount(3)

  await refundLenderItemValidation({ lenderItem: await lenderElements.nth(0) })

  await refundLenderItemValidation({ lenderItem: await lenderElements.nth(1) })

  await refundLenderItemValidation({ lenderItem: await lenderElements.nth(2) })

  /**
   * Remove first lender..
   */
  const chipButton = await lenderElements.nth(0).locator('span[label="Abbey National"]')
  await expect(chipButton).toBeVisible()
  chipButton.click()

  /**
   * Count should be updated..
   */
  await expect(lenderElements).toHaveCount(2)

  const lenderItems = LENDERS_DATA.filter(e => e.name !== 'Abbey National')

  await fillTheRefundLenderItem({ lenderItem: await lenderElements.nth(0), page: page, item: lenderItems[0] })

  await fillTheRefundLenderItem({ lenderItem: await lenderElements.nth(1), page: page, item: lenderItems[1] })

  // Locate the button
  const Button1 = await currentPage.locator('#btnNext-2')

  // Validate the button text
  await expect(Button1).toHaveText('Continue36 seconds remaining...')

  // Validate the button attributes
  await expect(Button1).toHaveAttribute('type', 'submit')
  await expect(Button1).toHaveClass(/bg-\[#00A400\]/)

  // ############################## Secure Text ##############################

  // Validate the secure text below the button
  const secureText = await currentPage.locator('[data-testid="ssl-secure"] p#helper-text-explanation span')
  await expect(secureText.first()).toHaveText('This form is encrypted to ensure your data is safe')

  // Click the button again
  await Button1.click()
  // ############################################################
})
