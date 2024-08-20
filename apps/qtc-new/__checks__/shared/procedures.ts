import { Locator, Page } from '@playwright/test'
import { FORM_DATA } from './data/configuration'
import { inputTestCase } from './generic/genericInput'
import { fillTheRefundLenderItem } from '../utilities/refund.util'
import { LENDERS_DATA } from './data/lenders.data'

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

export async function fillIncomeForm({ page }: { page: Page }) {
  const radioButtons = await page.locator('#employment-status-section .radio-wrapper')
  await radioButtons.nth(0).click()

  const earningsSection = await page.locator('#earnings-section')
  const earningsRadioButtons = await earningsSection.locator('.radio-wrapper')
  await earningsRadioButtons.nth(0).click()
}

export async function fillLenders({
  page,
  moreThanOneSelection = false,
}: {
  page: Page
  moreThanOneSelection?: boolean
}) {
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

  if (moreThanOneSelection) {
    // Open the dropdown
    await selectChips.click()

    const optionToSelect_Alliance = await options.locator('text=Alliance & Leicester')

    await optionToSelect_Alliance.click()

    const chipInput = await selectChips.locator('.custom-react-select__input')

    await chipInput.fill('Dominion Market')

    const optionToSelect_Custom = await options.locator('text=create new “Dominion Market”')

    await optionToSelect_Custom.click()
  }

  // Locate the button
  const Button = page.locator('#btnNext-1')

  // Click the button again
  await Button.click()
}

export async function fillRefunds({ page, moreThanOneLenders = false }: { page: Page; moreThanOneLenders?: boolean }) {
  const currentPage = page.getByTestId('claim_step_2')

  const lenderElements = await currentPage.locator('form > div:nth-child(1) > div')

  if (moreThanOneLenders) {
    await fillTheRefundLenderItem({ lenderItem: await lenderElements.nth(0), page: page, item: LENDERS_DATA[0] })

    await fillTheRefundLenderItem({ lenderItem: await lenderElements.nth(1), page: page, item: LENDERS_DATA[1] })

    await fillTheRefundLenderItem({ lenderItem: await lenderElements.nth(2), page: page, item: LENDERS_DATA[2] })
  } else {
    await fillTheRefundLenderItem({ lenderItem: await lenderElements.nth(0), page: page, item: LENDERS_DATA[0] })
  }

  // Locate the button
  const Button1 = await page.locator('#btnNext-2')

  // Click the button again
  await Button1.click()
}

export async function fillContact({ page }: { page: Page }) {
  const currentPage = page.getByTestId('claim_step_3')

  // Form test case..
  // Locate the mobile telephone input
  await inputTestCase({
    page: currentPage,
    sectionLocator: '#phone-section',
    labelText: 'Mobile telephone number',
    inputValue: FORM_DATA.phone,
    placeholderText: '07123 456789',
  })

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

  const helperExplanationSection = await addressSection.locator('#helper-text-explanation')
  const manualAddressLink = await helperExplanationSection
    .getByRole('link', { name: 'enter your address manually instead' })
    .first()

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

  const checkbox1 = currentPage.locator('#radio-confirm-1')
  await checkbox1.click()

  // // Locate the button
  const Button2 = await currentPage.locator('#btnNext-3')

  // // Click the button again
  await Button2.click()
}

export async function fillInsurance({ page }: { page: Page }) {
  const currentPage = page.getByTestId('claim_step_9')

  // Locate the mobile telephone input
  await inputTestCase({
    page: currentPage,
    sectionLocator: 'form > div',
    labelText: 'National Insurance number',
    inputValue: 'AB-12-34-56-C',
    placeholderText: 'e.g. AB123456C',
  })

  // // Locate the button
  const Button2 = await currentPage.locator('#btnNext-9')

  // // Click the button again
  await Button2.click()
}

export async function fillSummary({ page }: { page: Page }) {
  const currentPage = page.getByTestId('claim_step_10')
  const summary_confirm_section = await currentPage.locator('#summary-confirm-section')
  const radio_button = await summary_confirm_section.locator('#consent-radio-1')
  await radio_button.click()
  const continueButton = await currentPage.locator('#btnNext-10')
  await continueButton.click()
}

export async function testCanvasSignature({ currentPage, page }: { currentPage: Locator; page: Page }) {
  const canvas = currentPage.locator('canvas:is(.w-full)')
  // Get the bounding box of the canvas to calculate positions
  const box = await canvas.boundingBox()

  if (box) {
    const startX = box.x + box.width / 4
    const startY = box.y + box.height / 2
    const endX = box.x + (box.width * 3) / 4
    const endY = box.y + box.height / 2

    // Simulate drawing on the canvas
    await canvas.hover()
    await page.mouse.move(startX, startY)
    await page.mouse.down()
    await page.mouse.move(endX, endY)
    await page.mouse.up()
  }
}

export async function fillSignature({ page }: { page: Page }) {
  // Page node
  const currentPage = await page.getByTestId('claim_step_11')

  await testCanvasSignature({ currentPage, page })

  const submitButton = currentPage.locator('#btnNext-11')

  submitButton.click()
}
