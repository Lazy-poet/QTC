import { expect, Locator, Page } from '@playwright/test'
import { locatorTextToBeVisible } from '../shared/generic/common'
import { TLenderItem } from '../shared/data/lenders.data'

export async function refundLenderItemValidation({
  lenderItem,
  validateFieldValues = false,
}: {
  lenderItem: Locator
  validateFieldValues?: boolean
}) {
  await locatorTextToBeVisible({
    locator: lenderItem,
    text: 'Select year',
  })

  await locatorTextToBeVisible({
    locator: lenderItem,
    text: 'Total amount received',
  })

  await locatorTextToBeVisible({
    locator: lenderItem,
    text: 'Tax deduction',
  })

  await locatorTextToBeVisible({
    locator: lenderItem,
    text: 'We have estimated the amount of tax deducted based on average values. If this amount is incorrect, you can click to update and enter manually.',
  })

  if (validateFieldValues) {
    const dropdownContainer = lenderItem.getByRole('combobox')
    await expect(dropdownContainer).toContainText('2022')

    const input = await lenderItem.locator('input[name="currency"]')

    // Verify the values
    await expect(input.first()).toHaveValue('5000')
    await expect(input.nth(1)).toHaveValue('476')
  }
}

export async function fillTheRefundLenderItem({
  lenderItem,
  page,
  item,
}: {
  lenderItem: Locator
  page: Page
  item: TLenderItem
}) {
  const dropdownContainer = lenderItem.getByRole('combobox')
  await dropdownContainer.click()

  // Wait for and select the "2022" option
  const yearDropdown = page.getByRole('listbox')
  const yearOption = yearDropdown.locator(`li:has-text("${item.year}")`)
  await yearOption.click()

  // Verify the selected year
  await expect(dropdownContainer).toContainText(item.year)

  // Fill in the form values
  const input = await lenderItem.locator('input[name="currency"]')

  // Clear and fill the input fields
  await input.first().fill(item.payout)
  await input.nth(1).clear()
  await input.nth(1).fill(item.tax)

  // Verify the values
  await expect(input.first()).toHaveValue(item.payout)
  await expect(input.nth(1)).toHaveValue(item.tax)

  // Check "I did not receive another refund" checkbox
  const noRefundCheckbox = lenderItem.getByRole('checkbox')
  await noRefundCheckbox.click()
}
