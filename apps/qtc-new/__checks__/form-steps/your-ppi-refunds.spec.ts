import { test, expect } from '@playwright/test'
import { fillHomePageForm, fillYourIncomeForm, fillYourLenders } from '../shared/procedures'
import { APP_URL } from '../shared/data/configuration'
test.use({
  extraHTTPHeaders: {
    'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET || '',
  },
})
test('QTC Form Step - Your PPI Refund(s)', async ({ page }) => {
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

  // Starting PPI refund test cases..
  // Verify the transition to the next screen with updated heading text
  await expect(page.locator('h1:has-text("Your PPI refund(s)")')).toBeVisible({ timeout: 10000 })

  // Locate the "Select year" dropdown and open it

  const dropdownContainer = page.getByRole('combobox')
  // const selectYearInput = dropdownContainer.locator('input')
  await dropdownContainer.click()

  // Wait for and select the "2022" option
  const yearDropdown = page.getByRole('listbox')
  const yearOption = yearDropdown.locator('li:has-text("2022")')
  await yearOption.click()

  // Verify the selected year
  await expect(dropdownContainer).toContainText('2022')

  // Fill in the form values
  const input = await page.locator('input[name="currency"]')

  // Clear and fill the input fields
  await input.first().fill('5000')
  await input.nth(1).clear()
  await input.nth(1).fill('500')

  // Verify the values
  await expect(input.first()).toHaveValue('5000')
  await expect(input.nth(1)).toHaveValue('500')

  // Check "I did not receive another refund" checkbox
  const noRefundCheckbox = page.getByRole('checkbox')
  await noRefundCheckbox.click()

  // Locate the button
  const Button1 = await page.locator('#btnNext-2')

  // Validate the button text
  await expect(Button1).toHaveText('Continue36 seconds remaining...')

  // Validate the button attributes
  await expect(Button1).toHaveAttribute('type', 'submit')
  await expect(Button1).toHaveClass(/bg-\[#00A400\]/)

  // ############################## Secure Text ##############################

  // Validate the secure text below the button
  const secureText = await page.locator('[data-testid="ssl-secure"] p#helper-text-explanation span')
  await expect(secureText.first()).toHaveText('This form is encrypted to ensure your data is safe')

  // Click the button again
  await Button1.click()
  // ############################################################
})
