import { test, expect } from '@playwright/test'
import { faqData } from './shared/data/faq'
import { APP_URL } from './shared/data/configuration'

test.use({
  extraHTTPHeaders: {
    'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET || '',
  },
})
const targetUrl = APP_URL

test('QTC Homepage - Title Check', async ({ page }) => {
  const response = await page.goto(targetUrl)

  // Check the page title
  const title = await page.title()
  console.log('Page title:', title)
  expect(title).toBe('Quick Tax Claims Limited™')
})

test('QTC Homepage - Hero Section', async ({ page }) => {
  const response = await page.goto(targetUrl)

  // Hero section tests
  await expect.soft(page.getByRole('heading', { name: 'Claim Your PPI Tax Refund Today!' })).toBeVisible()
  await expect.soft(page.getByText('Now you can claim a tax refund in 60 seconds…')).toBeVisible()
  await expect.soft(page.getByText('Guaranteed!')).toBeVisible()
  await expect.soft(page.getByText('simply click the button below to get started!')).toBeVisible()
})

test('QTC Homepage - Header/Footer Section', async ({ page }) => {
  const response = await page.goto(targetUrl)

  const header = page.locator('header')

  // Check for logo
  const logo = header.locator('a img[alt="Logo"]')
  await expect(logo).toBeVisible()

  // Check for flag image
  const ukFlag = header.locator('img[alt="uk logo"]')
  await expect(ukFlag).toBeVisible()
})

test('QTC Homepage - Start Now Button', async ({ page }) => {
  await page.goto(targetUrl)

  const startNowButton = page.locator('button#btnNext')

  await expect(startNowButton).toBeVisible()

  const buttonText = await startNowButton.locator('span').first().textContent()
  expect(buttonText).toBe('Start now')

  await expect(startNowButton).toBeEnabled()

  await startNowButton.click()

  await expect(page).toHaveURL(targetUrl + 'claim')
})

test('Secure Image', async ({ page }) => {
  await page.goto(targetUrl)

  const secureImage = page.locator('img[alt="Secure"]')

  await expect(secureImage).toBeVisible()

  const altText = await secureImage.getAttribute('alt')
  expect(altText).toBe('Secure')

  const width = await secureImage.getAttribute('width')
  const height = await secureImage.getAttribute('height')
  expect(width).toBe('1661')
  expect(height).toBe('391')

  const className = await secureImage.getAttribute('class')
  expect(className).toContain('mt-5')
  expect(className).toContain('w-28')
  expect(className).toContain('sm:mx-0')
  expect(className).toContain('md:w-32')

  await secureImage.screenshot({ path: 'secure-image.jpg' })
})

test('QTC Homepage - "PPI tax refunds has featured on" Section', async ({ page }) => {
  const response = await page.goto(targetUrl)
  const featuredSection = page.locator('section:has-text("PPI tax refunds has featured on")')
  await expect(featuredSection).toBeVisible()
  await expect(featuredSection.locator('img')).toHaveCount(4)
})

test('QTC Homepage - FAQ Section', async ({ page }) => {
  const response = await page.goto(targetUrl)

  const faqSection = page.locator('text=Frequently asked questions')
  await expect(faqSection).toBeVisible()
})

test('QTC Homepage - Footer Section', async ({ page }) => {
  const response = await page.goto(targetUrl)

  const footer = page.locator('footer')
  await expect(footer.locator('img[alt="Logo"]')).toBeVisible()
  await expect(
    footer.locator(
      'text=Quick Tax Claims Limited | Company Number: 14377745 | Address: International House, 61 Mosley Street, Manchester, M2 3HZ | info@quicktaxclaims.co.uk'
    )
  ).toBeVisible()
})

test('QTC Homepage - Screenshot', async ({ page }) => {
  await page.goto(targetUrl)
  await page.screenshot({ path: 'homepage.jpg' })
})

// Faq Q/A Section
test.describe('FAQ Section Tests', () => {
  test('FAQ - Toggle behavior and visibility', async ({ page }) => {
    const response = await page.goto(targetUrl) // Use APP_URL if applicable

    for (const faq of faqData) {
      const { question, answer } = faq

      const faqQuestionButton = page.locator(`button:has-text("${question}")`)
      await expect(faqQuestionButton).toBeVisible()

      await faqQuestionButton.click()

      const faqAnswer = page.locator(`div[data-state="open"] >> text=${answer}`)
      await expect(faqAnswer).toBeVisible()

      const accordionIcon = faqQuestionButton.locator('svg[data-accordion-icon]')
      await expect(accordionIcon).toHaveClass(/rotate-180/) // Check that the icon is rotated (expanded state)

      await faqQuestionButton.click()

      await expect(faqAnswer).not.toBeVisible()

      await expect(accordionIcon).not.toHaveClass(/rotate-180/)
    }
  })
})
