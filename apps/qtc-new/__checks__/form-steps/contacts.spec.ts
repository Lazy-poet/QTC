import { test, expect, Page } from '@playwright/test'
import { fillHomePageForm, fillIncomeForm, fillLenders, fillRefunds } from '../shared/procedures'
import { APP_URL, FORM_DATA, WRONG_EMAIL_ADDRESS } from '../shared/data/configuration'
import { inputTestCase } from '../shared/generic/genericInput'
import { locatorTextToBeVisible } from '../shared/generic/common'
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

test('QTC Form Step - Great News!', async ({ page }) => {
  const targetUrl = process.env.ENVIRONMENT_URL || APP_URL
  // Navigate to the target URL
  const response = await page.goto(targetUrl)

  // Verify the page loaded successfully
  expect(response?.status()).toBeLessThan(400)

  // Wait for the page to be fully loaded
  await page.waitForLoadState('networkidle')

  await fillHomePageForm({ page })

  await fillIncomeForm({ page })

  await fillLenders({ page })

  await fillRefunds({ page })

  // Great news page node..
  const currentPage = page.getByTestId('claim_step_3')
  //start GreatNews Test
  // Verify the transition to the next screen with updated heading text
  const heading = currentPage.locator(`h1.flash:has-text("Great News, ${FORM_DATA.firstname}!")`)

  await expect(heading).toBeVisible()

  // Form test case..
  // Locate the mobile telephone input
  await inputTestCase({
    page: currentPage,
    sectionLocator: '#phone-section',
    labelText: 'Mobile telephone number',
    inputValue: FORM_DATA.phone,
    placeholderText: '07123 456789',
  })

  for (const wrongEmailAddress of WRONG_EMAIL_ADDRESS) {
    await inputTestCase({
      page: currentPage,
      sectionLocator: '#email-section',
      labelText: 'Email address',
      inputValue: wrongEmailAddress,
      placeholderText: 'e.g. john.doe@example.com',
      helperText: 'Please enter a valid email address.',
      isError: true,
    })
  }

  await inputTestCase({
    page: currentPage,
    sectionLocator: '#email-section',
    labelText: 'Email address',
    inputValue: FORM_DATA.email,
    placeholderText: 'e.g. john.doe@example.com',
  })

  const { section: addressSection } = await inputTestCase({
    page: currentPage,
    sectionLocator: '#address-section',
    labelText: 'Postcode',
    inputValue: FORM_DATA.postCode,
    placeholderText: 'e.g. CH5 3UZ',
  })

  // // Test manual address entry
  const helperExplanationSection = await addressSection.locator('#helper-text-explanation')
  const manualAddressLink = await helperExplanationSection
    .getByRole('link', { name: 'enter your address manually instead' })
    .first()
  expect(manualAddressLink).toHaveText('enter your address manually instead')

  await manualAddressLink.click()

  await inputTestCase({
    page: currentPage,
    sectionLocator: '#address-section > div > div > div:nth-child(1)',
    labelText: 'Address line 1',
    inputValue: FORM_DATA.addressLine1,
  })

  await inputTestCase({
    page: currentPage,
    sectionLocator: '#address-section > div > div > div:nth-child(2)',
    labelText: 'Address line 2',
    inputValue: FORM_DATA.addressLine2,
  })

  await inputTestCase({
    page: currentPage,
    sectionLocator: '#address-section > div > div > div:nth-child(3)',
    labelText: 'Town or city',
    inputValue: FORM_DATA.cityOrTown,
  })

  await inputTestCase({
    page: currentPage,
    sectionLocator: '#address-section > div > div > div:nth-child(4)',
    labelText: 'Postcode',
    inputValue: FORM_DATA.postCode,
  })

  const contact_confirm = await currentPage.locator('#contact-confirm-section')
  const contact_confirm_label = await contact_confirm.locator('label')
  expect(contact_confirm_label).toContainText('By clicking continue, you confirm that you have read and agree to the')

  const continueButton = await currentPage.locator('#btnNext-3')
  await expect(continueButton).toHaveText('Continue24 seconds remaining...')

  /**
   * Ensure that the page doesnt navigate forward if checkbox is unchecked
   */
  await continueButton.click()

  await locatorTextToBeVisible({
    locator: page,
    text: 'Please confirm that you have read and understood the Privacy Policy',
  })

  /**
   * Click on Privacy policy checkbox..
   */
  const privacyPolicyCheckbox = currentPage.locator('#radio-confirm-1')
  await expect(privacyPolicyCheckbox).toBeVisible()
  await privacyPolicyCheckbox.click()

  await continueButton.click()
})
