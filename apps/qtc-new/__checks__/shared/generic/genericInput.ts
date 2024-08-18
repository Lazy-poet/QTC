import { expect, Locator } from '@playwright/test'

export async function inputTestCase({
  page,
  sectionLocator,
  labelText,
  placeholderText = '',
  inputValue,
}: {
  page: Locator
  sectionLocator: string
  labelText: string
  placeholderText?: string
  inputValue: string
}) {
  const section = await page.locator(sectionLocator)
  const label = await section.locator('label').first()
  await expect(label).toHaveText(labelText)

  const input = section.getByRole('textbox').first()
  await expect(input).toBeVisible()
  await expect(input).toBeEnabled()

  if (placeholderText) {
    await expect(input).toHaveAttribute('placeholder', placeholderText)
  }

  // Clear and fill the input field
  await input.fill(inputValue)
  await expect(input).toHaveValue(inputValue)

  return { section }
}
