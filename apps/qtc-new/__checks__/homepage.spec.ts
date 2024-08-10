import { test, expect } from '@playwright/test'
import { faqData } from './shared/data/faq'
import { APP_URL, FORM_DATA } from './shared/data/configuration'

test.use({
  extraHTTPHeaders: {
    'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET || '',
  },
})

test('QTC Homepage', async ({ page }) => {
  const targetUrl = process.env.ENVIRONMENT_URL || APP_URL
  const response = await page.goto(targetUrl)

  // Test that the response did not fail
  expect(response?.status()).toBeLessThan(400)

  // Should have title..
  await expect(page).toHaveTitle(/Quick Tax Claims Limited/)

  /**
   * Test for Hero Section..
   * It should have heading..
   * It should match with text..
   * */
  await expect.soft(page.getByRole('heading', { name: 'Claim Your PPI Tax Refund Today!' })).toBeVisible()
  await expect.soft(page.getByText('Now you can claim a tax refund in 60 seconds…')).toBeVisible()
  await expect.soft(page.getByText('– simply enter your details below to get started!')).toBeVisible()

  /**
   * Header..
   * It should contain logo on left side and flag on right side.
   */
  const header = page.locator('header')

  // Check for logo
  const logo = header.locator('img[alt="Logo"]')
  await expect(logo).toBeVisible()

  // Updated selector for flag image
  const flagImage = header.locator('img[alt="uk logo"]')
  try {
    await flagImage.waitFor({ state: 'visible', timeout: 15000 })
  } catch (error) {
    console.error('Flag image not visible within the timeout period.')
    throw error
  }

  // Ensure the image is indeed visible
  await expect(flagImage).toBeVisible()

  /**
   * Test for "PPI tax refunds has featured on" section..
   * Text should be visible
   * It should have four logos
   */
  const featuredSection = page.locator('section:has-text("PPI tax refunds has featured on")')
  await expect(featuredSection).toBeVisible()
  await expect(featuredSection.locator('img')).toHaveCount(4)

  /**
   * Test for "Frequently asked questions"
   * Text should be visible
   * It should have six questions and six answers.
   * Questions and answer should match with the given text.
   * The questions should be expandable and collapsible.
   */
  const faqSection = page.locator('text=Frequently asked questions')
  await expect(faqSection).toBeVisible()

  for (const { id, question, answer } of faqData) {
    // Ensure each question is visible
    const questionLocator = page.locator(`text=${question}`)
    await questionLocator.waitFor({ state: 'visible' })

    // Ensure each question can be expanded
    await questionLocator.click()
    const answerLocator = page.locator(`text=${answer}`)
    await answerLocator.waitFor({ state: id === 1 ? 'hidden' : 'visible' })
  }

  /**
   * Footer..
   * It should have logo..
   * It should contain the text.. Quick Tax Claims Limited | Company Number: 14377745 | Address: International House, 61 Mosley Street, Manchester, M2 3HZ | info@quicktaxclaims.co.uk
   * It should contain all the text of footer..
   */
  const footer = page.locator('footer')
  await expect(footer.locator('img[alt="Logo"]')).toBeVisible()
  await expect(
    footer.locator(
      'text=Quick Tax Claims Limited | Company Number: 14377745 | Address: International House, 61 Mosley Street, Manchester, M2 3HZ | info@quicktaxclaims.co.uk'
    )
  ).toBeVisible()

  await page.screenshot({ path: 'homepage.jpg' })
})

test('QTC Homepage - Form Stepper', async ({ page }) => {
  const targetUrl = process.env.ENVIRONMENT_URL || APP_URL
  await page.goto(targetUrl)

  // Locate and verify the form fields and button
  const firstNameField = page.locator('input#first-name')
  const lastNameField = page.locator('input#last-name')
  const dobDayField = page.locator('input[name="day"]')
  const dobMonthField = page.locator('input[name="month"]')
  const dobYearField = page.locator('input[name="year"]')
  const startButton = page.locator('#btnNext')

  await expect(firstNameField).toBeVisible()
  await expect(lastNameField).toBeVisible()
  await expect(dobDayField).toBeVisible()
  await expect(dobMonthField).toBeVisible()
  await expect(dobYearField).toBeVisible()
  await expect(startButton).toBeVisible()

  // // Click button and verify error messages (update if error messages are implemented)
  await startButton.click()
  await expect(page.locator('text="Please let us know your first name"')).toBeVisible()
  await expect(page.locator('text="Please let us know your last name"')).toBeVisible()
  await expect(page.locator('text="Select day"')).toBeVisible()
  await expect(page.locator('text="Select month"')).toBeVisible()
  await expect(page.locator('text="Select year"')).toBeVisible()

  // // Fill in the form fields
  await firstNameField.fill(FORM_DATA.firstname)
  await lastNameField.fill(FORM_DATA.lastname)
  await dobDayField.fill(FORM_DATA.dobDay)
  await dobMonthField.fill(FORM_DATA.dobMonth)
  await dobYearField.fill(FORM_DATA.dobYear)

  // // Click the button again
  await startButton.click()

  // Verify the transition to the next screen with updated heading text
  await expect(page.locator('h1:has-text("Your income")')).toBeVisible({ timeout: 10000 })
})
