import { test, expect } from '@playwright/test'
import { fillHomePageForm } from '../shared/procedures'
import { APP_URL } from '../shared/data/configuration'

test.use({
  extraHTTPHeaders: {
    'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET || '',
  },
})

test('QTC Form Step - Your Income', async ({ page }) => {
  const targetUrl = process.env.ENVIRONMENT_URL || APP_URL

  // Navigate to the target URL
  const response = await page.goto(targetUrl)

  // Verify the page loaded successfully
  expect(response?.status()).toBeLessThan(400)

  // Wait for the page to be fully loaded
  await page.waitForLoadState('networkidle')

  // Verify the page title
  await expect(page).toHaveTitle(/Quick Tax Claims Limited/, { timeout: 10000 })

  await fillHomePageForm({ page })

  // Verify the transition to the next screen with updated heading text
  await expect(page.locator('h1:has-text("Your income")')).toBeVisible({ timeout: 10000 })

  // Form test case..
  await expect(page.locator('label:has-text("What was your employment status?")')).toBeVisible({
    timeout: 10000,
  })

  // Radio div should have four children.
  const radioButtons = await page.locator('#employment-status-section .radio-wrapper')
  await expect(radioButtons).toHaveCount(4)

  // Childern should have relevant values..
  const expectedLabels = ['Employed', 'Self employed', 'Unemployed', 'Retired']

  for (let i = 0; i < expectedLabels.length; i++) {
    await expect(radioButtons.nth(i).locator('span.ml-4')).toHaveText(expectedLabels[i])
  }

  // Click on the first radio button
  await radioButtons.nth(0).click()

  // Earning Section..
  // Wait for the earnings section to become visible
  const earningsSection = await page.locator('#earnings-section')
  await expect(earningsSection).toBeVisible()

  // Validate the label of the earnings section
  const earningsLabel = await earningsSection.locator('label[for="employer"]')
  await expect(earningsLabel).toHaveText('How much did you earn?')

  // Locate the earnings radio buttons
  const earningsRadioButtons = await earningsSection.locator('.radio-wrapper')

  // Check that there are 3 earnings radio buttons
  await expect(earningsRadioButtons).toHaveCount(3)

  // Validate the names of the earnings radio buttons
  const expectedEarningsLabels = ['Less than £12,570', '£12,571 to £50,270', 'More than £50,271']
  for (let i = 0; i < expectedEarningsLabels.length; i++) {
    await expect(earningsRadioButtons.nth(i).locator('span.ml-4')).toHaveText(expectedEarningsLabels[i])
  }

  // ############################################################
  // Locate the button
  const button = await page.locator('#btnNext-0')

  // // Validate the button text
  await expect(button).toHaveText('Continue48 seconds remaining...')

  // // Validate the button attributes
  await expect(button).toHaveAttribute('type', 'submit')
  await expect(button).toHaveClass(/bg-\[#00A400\]/)

  // ############################################################

  // ############################## Secure Text ##############################

  // Validate the secure text below the button
  const secureText = await page.locator('[data-testid="ssl-secure"] p#helper-text-explanation span')
  await expect(secureText.first()).toHaveText('This form is encrypted to ensure your data is safe')

  // ############################################################

  // Footer Checks
  const footer = page.locator('footer')

  // // Check that the footer is visible
  await expect(footer).toBeVisible()

  // // Check that the footer contains the correct text
  await expect(footer.locator('span')).toHaveText('© 2023 Quick Tax Claims Limited. All Rights Reserved.')

  // // Check for the presence of links in the footer
  const termsLink = footer.locator('a:has-text("Terms of Engagement")')
  const privacyPolicyLink = footer.locator('a:has-text("Privacy Policy")')
  await expect(termsLink).toBeVisible()
  await expect(termsLink).toHaveText('Terms of Engagement')
  await expect(termsLink).toHaveAttribute('target', '__blank')

  await expect(privacyPolicyLink).toHaveText('Privacy Policy')
  await expect(privacyPolicyLink).toBeVisible({ timeout: 10000 })
  await expect(privacyPolicyLink).toHaveAttribute('target', '__blank')
})
