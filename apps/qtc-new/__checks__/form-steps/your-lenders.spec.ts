import { test, expect } from '@playwright/test'
import { fillHomePageForm, fillYourIncomeForm } from '../shared/procedures'
import { APP_URL } from '../shared/data/configuration'

test.use({
  extraHTTPHeaders: {
    'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET || '',
  },
})

test('QTC Form Step - Your Lenders', async ({ page }) => {
  const targetUrl = process.env.ENVIRONMENT_URL || APP_URL

  // Navigate to the target URL
  const response = await page.goto(targetUrl)

  // Verify the page loaded successfully
  expect(response?.status()).toBeLessThan(400)

  // Wait for the page to be fully loaded
  await page.waitForLoadState('networkidle')

  await fillHomePageForm({ page })

  await fillYourIncomeForm({ page })

  // Verify the transition to the next screen with updated heading text
  await expect(page.locator('h1:has-text("Your lenders")')).toBeVisible({ timeout: 10000 })

  // Form test case..
  await expect(page.locator('form p:has-text("Select lenders")')).toBeVisible({
    timeout: 10000,
  })

  // // Locate the multi-select component
  const selectChips = page.locator('.custom-react-select__control')

  // Wait for the dropdown options to appear
  const dropdownOptions = page.locator('.custom-react-select__menu')

  // Locate all options in the dropdown
  const options = page.locator('.custom-react-select__option')

  // Select the option with the text "Abbey National"
  const optionToSelect = options.locator('text=Abbey National')
  if ((await optionToSelect.count()) > 0) {
    await optionToSelect.click()
  }

  // Wait for the selected option to appear in the value container
  const selectedChips = page.locator('.custom-react-select__value-container span')

  // Debugging: Print out the text content
  const selectedText = await selectChips.textContent()
  console.log('Selected text content:', selectedText)

  // Locate the button
  const Button = await page.locator('#btnNext-1')

  // // Validate the button text
  await expect(Button).toHaveText('Continue40 seconds remaining...')

  // // Validate the button attributes
  await expect(Button).toHaveAttribute('type', 'submit')
  await expect(Button).toHaveClass(/bg-\[#00A400\]/)

  // ############################## Secure Text ##############################

  // Validate the secure text below the button
  const secureText = await page.locator('[data-testid="ssl-secure"] p#helper-text-explanation span')
  await expect(secureText.first()).toHaveText('This form is encrypted to ensure your data is safe')

  // Click the button again
  await Button.click()

  // Verify the transition to the next screen with updated heading text
  // await expect(page.locator('h1:has-text("Your PPI refund(s)")')).toBeVisible()

  // ############################################################
})
