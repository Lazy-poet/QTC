import { test, expect, Page } from '@playwright/test'
import { fillHomePageForm, fillYourIncomeForm, fillYourLenders } from '../shared/procedures'
import { APP_URL } from '../shared/data/configuration'
test.use({
  extraHTTPHeaders: {
    'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET || '',
  },
})

async function scrollToBottom(page: Page) {
  await page.evaluate(async () => {
    for (let i = 0; window.scrollY * i < window.document.documentElement.scrollHeight; i++) {
      const delay = (ms: any) => new Promise(resolve => setTimeout(resolve, ms))
      window.scrollTo(0, window.scrollY + window.document.documentElement.clientHeight)
      await delay(100)
    }
  })
}

test('QTC Form Step - Great News Muhammad !', async ({ page }) => {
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

  // Locate the "Select year" dropdown and open it
  const dropdownContainer = page.getByLabel('Abbey National-0-refund-year')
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

  // Locate the "Add another" button
  const addAnotherButton = page.locator('button:has-text("Add another")')

  const additionalRefundFields = page.locator('input[name="currency"]:nth-of-type(2)')

  // Check "I did not receive another refund" checkbox
  const noRefundCheckbox = page.getByRole('checkbox')
  await noRefundCheckbox.click()

  // Locate the button
  const Button1 = await page.locator('#btnNext-2')

  // Validate the button text
  await expect(Button1).toHaveText('Continue36 seconds remaining...')

  // Click the button again
  await Button1.click()

  //start GreatNews Test
  // Verify the transition to the next screen with updated heading text
  const heading = page.locator('h1.flash:has-text("Great News, Muhammad!")')

  // Form test case..
  // Locate the mobile telephone input
  const phoneInput = page.getByLabel('Mobile telephone number')
  await expect(phoneInput).toBeVisible()
  await expect(phoneInput).toBeEnabled()

  // Clear and fill the input field
  await phoneInput.fill('07123456789')
  await expect(phoneInput).toHaveValue('07123456789')

  // Locate the email input field
  const emailInput = page.getByLabel('Email address')
  await expect(emailInput).toBeVisible()
  await expect(emailInput).toBeEnabled()

  // Clear and fill the email input field
  await emailInput.fill('khatribilal5@gmail.com')
  await expect(emailInput).toHaveValue('khatribilal5@gmail.com')

  // Validate the placeholder text
  await expect(emailInput).toHaveAttribute('placeholder', 'e.g. john.doe@example.com')

  // Test case for Postcode input field

  // Locate the postcode input field and check its properties
  const postcodeInputs = page.locator('input[name="postCode"]')
  const postcodeCount = await postcodeInputs.count()

  expect(postcodeCount).toBeGreaterThan(0)
  const postcodeInput = postcodeInputs.nth(0)

  await expect(postcodeInput).toBeVisible()
  await expect(postcodeInput).toBeEnabled()

  // Fill in a postcode and verify
  await postcodeInput.fill('CH5 3UZ')
  await expect(postcodeInput).toHaveValue('CH5 3UZ')
  const addressSection = page.locator('#address-section')
  const addressSectionButton = addressSection.getByRole('button', { name: 'Search' }).nth(0)

  await addressSectionButton.click({ trial: false })
  await scrollToBottom(page)

  // // Test manual address entry
  const helperExplanationSection = await addressSection.locator('#helper-text-explanation')
  const manualAddressLink = await helperExplanationSection
    .getByRole('link', { name: 'enter your address manually instead' })
    .first()
  expect(manualAddressLink).toHaveText('enter your address manually instead')

  await manualAddressLink.click()

  const checkbox1 = page.locator('#radio-confirm-1')
  await expect(checkbox1).toBeVisible()
  await checkbox1.click()

  // // Locate the button
  const Button2 = await page.locator('#btnNext-3')

  // // Validate the button text
  await expect(Button2).toHaveText('Continue24 seconds remaining...')

  // // Click the button again
  await Button2.click()
})
