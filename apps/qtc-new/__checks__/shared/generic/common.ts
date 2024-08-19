import { expect, Locator, Page } from '@playwright/test'

export async function locatorTextToBeVisible({ locator, text }: { locator: Locator | Page; text: string }) {
  await expect(await locator.getByText(text)).toBeVisible()
}
