import { Page } from '@playwright/test'
import { FORM_DATA } from './data/configuration'

export async function fillHomePageForm({ page }: { page: Page }) {
  // Locate and verify the form fields and button
  const firstNameField = page.locator('input#first-name')
  const lastNameField = page.locator('input#last-name')
  const dobDayField = page.locator('input[name="day"]')
  const dobMonthField = page.locator('input[name="month"]')
  const dobYearField = page.locator('input[name="year"]')
  const startButton = page.locator('#btnNext')

  // // Fill in the form fields
  await firstNameField.fill(FORM_DATA.firstname)
  await lastNameField.fill(FORM_DATA.lastname)
  await dobDayField.fill(FORM_DATA.dobDay)
  await dobMonthField.fill(FORM_DATA.dobMonth)
  await dobYearField.fill(FORM_DATA.dobYear)

  // // Click the button again
  await startButton.click()
}

export async function fillYourIncomeForm({ page }: { page: Page }) {
  const radioButtons = await page.locator('#employment-status-section .radio-wrapper')
  await radioButtons.nth(0).click()

  const earningsSection = await page.locator('#earnings-section')
  const earningsRadioButtons = await earningsSection.locator('.radio-wrapper')
  await earningsRadioButtons.nth(0).click()
}

export async function fillYourLenders({ page }: { page: Page }) {
  // Locate the multi-select component
  const selectChips = page.locator('.custom-react-select__control')

  // Open the dropdown
  await selectChips.click()

  // Locate all options in the dropdown
  const options = page.locator('.custom-react-select__option')

  // Select the option with the text "Abbey National"
  const optionToSelect = options.locator('text=Abbey National')
  if ((await optionToSelect.count()) > 0) {
    await optionToSelect.click()
  }

  // Locate the button
  const Button = page.locator('#btnNext-1')

  // Click the button again
  await Button.click()
}
export async function fillppirefund({ page }: { page: Page }) {
  // Locate the "Select year" dropdown and open it
  const selectYear = page.locator('label:has-text("Select year") + .custom-react-select__control')
  await selectYear.click()

  // Wait for and select the "2022" option
  const yearDropdown = page.locator('.custom-react-select__menu')
  const yearOption = yearDropdown.locator('.custom-react-select__option:has-text("2022")')
  await yearOption.click()

  // Verify the selected year
  const selectedYear = page.locator('.custom-react-select__value-container')

  // Fill in the form values
  const totalAmountInput = page.locator('#National-0-amount')
  const taxDeductionInput = page.locator('#National-0-tax')

  // Clear and fill the input fields
  await totalAmountInput.fill('5000.00')
  await taxDeductionInput.fill('500.00')

  // Verify the values
  await expect(totalAmountInput).toHaveValue('5000.00')
  await expect(taxDeductionInput).toHaveValue('500.00')

  // Locate the button
  const Button1 = await page.locator('#btnNext-2')

  // Click the button again
  await Button1.click()
}
