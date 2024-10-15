import { test, expect } from '@playwright/test'
import { fillHomePageForm, fillIncomeForm } from '../shared/procedures'
import { APP_URL } from '../shared/data/configuration'

test.use({
  extraHTTPHeaders: {
    'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET || '',
  },
})

test('QTC Form Step - Your Lenders', async ({ page }) => {
  const targetUrl = process.env.NEXT_PUBLIC_VERCEL_URL || APP_URL

  // Navigate to the target URL
  const response = await page.goto(targetUrl)

  // Verify the page loaded successfully
  expect(response?.status()).toBeLessThan(400)

  // Wait for the page to be fully loaded
  await page.waitForLoadState('networkidle')

  await fillHomePageForm({ page })

  await fillIncomeForm({ page })

  const currentPage = page.getByTestId('claim_step_1')

  // Verify the transition to the next screen with updated heading text
  await expect(currentPage.locator('h1:has-text("Your lenders")')).toBeVisible({ timeout: 10000 })

  // Form test case..
  await expect(currentPage.locator('form p:has-text("Select lenders")')).toBeVisible({
    timeout: 10000,
  })

  // // Locate the multi-select component
  const selectChips = currentPage.locator('.custom-react-select__control')

  // Open the dropdown
  await selectChips.click()

  // Locate all options in the dropdown
  const options = currentPage.locator('.custom-react-select__option')

  // Select the option with the text "Abbey National"
  const optionToSelect = await options.locator('text=Abbey National')

  await optionToSelect.click()

  // Open the dropdown
  await selectChips.click()

  const optionToSelect_Alliance = await options.locator('text=Alliance & Leicester')

  await optionToSelect_Alliance.click()

  const chipInput = await selectChips.locator('.custom-react-select__input')

  await chipInput.fill('Dominion Market')

  const optionToSelect_Custom = await options.locator('text=create new “Dominion Market”')

  optionToSelect_Custom.click()

  // Wait for the selected option to appear in the value container
  const selectedChips = await currentPage.locator('.custom-react-select__value-container .mr-1')

  await expect(selectedChips).toHaveCount(3)

  expect(
    await currentPage
      .locator('#helper-text-explanation')
      .getByText(
        "Select an option from the dropdown or type to search. You can also create a new option by typing and selecting 'Create new'"
      )
  ).toBeVisible()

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
  // ############################################################
})
