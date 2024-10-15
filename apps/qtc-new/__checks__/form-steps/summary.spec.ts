import { test, expect } from '@playwright/test'
import {
  fillContact,
  fillHomePageForm,
  fillInsurance,
  fillIncomeForm,
  fillLenders,
  fillRefunds,
} from '../shared/procedures'
import { APP_URL, FORM_DATA } from '../shared/data/configuration'
import { LENDER_SECONDARY_RECORD, LENDERS_DATA } from '../shared/data/lenders.data'
import { fillTheRefundLenderItem } from '../utilities/refund.util'

test.use({
  extraHTTPHeaders: {
    'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET || '',
  },
})

test('QTC Form Step - Summary', async ({ page }) => {
  const targetUrl = process.env.NEXT_PUBLIC_VERCEL_URL || APP_URL

  // Navigate to the target URL
  const response = await page.goto(targetUrl)

  // Verify the page loaded successfully
  expect(response?.status()).toBeLessThan(400)

  // Wait for the page to be fully loaded
  await page.waitForLoadState('networkidle')

  await fillHomePageForm({ page })

  await fillIncomeForm({ page })

  await fillLenders({ page, moreThanOneSelection: true })

  await fillRefunds({ page, moreThanOneLenders: true })

  await fillContact({ page })

  await fillInsurance({ page })

  // Page node
  const currentPage = page.getByTestId('claim_step_10')

  // Verify the transition to the next screen with updated heading text
  const heading = await currentPage.locator('h1:has-text("Summary")')
  await expect(heading).toBeVisible()

  const detailTable = await currentPage.locator('form > div:nth-child(1) > div:nth-child(1)')

  const detailTableHeading = await detailTable.locator('h3:has-text("Your details")')
  await expect(detailTableHeading).toBeVisible()

  const tableTr = (await detailTable.locator('table').nth(0)).locator('tr')
  expect(tableTr).toHaveCount(6)

  const rowData = [
    {
      heading: 'Full name',
      value: FORM_DATA.firstname + ' ' + FORM_DATA.lastname,
    },
    {
      heading: 'Date of birth',
      value: `${FORM_DATA.dobDay}/${FORM_DATA.dobMonth}/${FORM_DATA.dobYear}`,
    },
    {
      heading: 'NI number',
      value: `${FORM_DATA.NINumber}`,
    },
    {
      heading: 'Phone',
      value: FORM_DATA.phone,
    },
    {
      heading: 'Email',
      value: FORM_DATA.email,
    },
    {
      heading: 'Address',
      value: `${FORM_DATA.addressLine1}, ${FORM_DATA.postCode}`,
    },
  ]

  const allRows = await tableTr.all()
  allRows.forEach((row, index) => {
    if (rowData?.[index]) {
      const rowHeading = row.locator('th')
      expect(rowHeading).toHaveText(rowData[index].heading)

      const rowValue = row.locator('td').nth(0)
      expect(rowValue).toHaveText(rowData[index].value)
    }
  })

  /**
   * Your Claim Table test..
   */
  const yourClaimTable = await currentPage.locator('form > div:nth-child(1) > div:nth-child(2)')
  const yourClaimTableHeading = await yourClaimTable.locator('h3:has-text("Your claim(s)")')
  await expect(yourClaimTableHeading).toBeVisible()

  const yourClaimTableHeadTh = (await yourClaimTable.locator('table').nth(0)).locator('thead th')
  await yourClaimTableHeadTh.nth(0).scrollIntoViewIfNeeded()
  expect(yourClaimTableHeadTh.nth(0)).toHaveText('Lender')
  expect(yourClaimTableHeadTh.nth(1)).toHaveText('Year')
  expect(yourClaimTableHeadTh.nth(2)).toHaveText('Payout')
  expect(yourClaimTableHeadTh.nth(3)).toHaveText('Tax')

  /**
   * Expecting to have 3 claims..
   */
  const yourClaimTableBodyTr = (await yourClaimTable.locator('table').nth(0)).locator('tbody tr')
  expect(yourClaimTableBodyTr).toHaveCount(3)

  /**
   * Validate the claims..
   */
  LENDERS_DATA.forEach(async (item, index) => {
    const yourClaimTableBodyTdClaim1 = (
      await yourClaimTable.locator('table').nth(0).locator('tbody tr').nth(index)
    ).locator('td')
    expect(yourClaimTableBodyTdClaim1.nth(0)).toHaveText(item.name)
    expect(yourClaimTableBodyTdClaim1.nth(1)).toHaveText(item.year)
    expect(yourClaimTableBodyTdClaim1.nth(2)).toHaveText(`£${item.payout}`)
    expect(yourClaimTableBodyTdClaim1.nth(3)).toHaveText(`£${item.tax}`)
  })

  const claimTableAddAnotherButton = currentPage.getByRole('button', { name: 'Add another' })

  await claimTableAddAnotherButton.click()

  /**
   * Lender Page Section..
   */

  const lenderPage = page.getByTestId('claim_step_1')

  // Verify the transition to the next screen with updated heading text
  await expect(lenderPage.locator('h1:has-text("Your lenders")')).toBeVisible({ timeout: 10000 })

  // // Locate the multi-select component
  const selectChips = lenderPage.locator('.custom-react-select__control')

  // Open the dropdown
  await selectChips.click()

  // Locate all options in the dropdown
  const options = lenderPage.locator('.custom-react-select__option')

  // Select the option with the text "Abbey National"
  const optionToSelect = await options.locator('text=Barclaycard')

  await optionToSelect.click()

  const LenderPageButton = await lenderPage.locator('#btnNext-1')

  await LenderPageButton.click()

  /**
   * PPI Refund Page Section..
   */
  const refundPage = page.getByTestId('claim_step_2')

  await expect(refundPage.locator('h1:has-text("Your PPI refund(s)")')).toBeVisible({ timeout: 10000 })

  const lenderElements = await refundPage.locator('form > div:nth-child(1) > div')

  await expect(lenderElements).toHaveCount(4)

  await fillTheRefundLenderItem({ lenderItem: await lenderElements.nth(3), page: page, item: LENDER_SECONDARY_RECORD })

  const refundButton = await refundPage.locator('#btnNext-2')

  await refundButton.click()

  /**
   * Revalidaiton for summary..
   */

  expect(yourClaimTableBodyTr).toHaveCount(4)

  const yourClaimTableBodyTdClaim1 = (await yourClaimTable.locator('table').nth(0).locator('tbody tr').nth(3)).locator(
    'td'
  )
  expect(yourClaimTableBodyTdClaim1.nth(0)).toHaveText(LENDER_SECONDARY_RECORD.name)
  expect(yourClaimTableBodyTdClaim1.nth(1)).toHaveText(LENDER_SECONDARY_RECORD.year)
  expect(yourClaimTableBodyTdClaim1.nth(2)).toHaveText(`£${LENDER_SECONDARY_RECORD.payout}`)
  expect(yourClaimTableBodyTdClaim1.nth(3)).toHaveText(`£${LENDER_SECONDARY_RECORD.tax}`)

  /**
   * Rest of the validations..
   */
  const summary_confirm_section = await currentPage.locator('#summary-confirm-section')
  expect(await summary_confirm_section.locator('p')).toContainText(
    "The information I've provided is true and complete to the best of my knowledge. I understand I can submit my claim directly to HMRC for free, but I choose to authorise Quick Tax Claims Limited or its"
  )
  expect(await summary_confirm_section.locator('p')).toContainText(
    ' as my nominee to request a recalculation of the entire tax year(s) and claim any outstanding rebates. If my claim is successful, a commission of 48% will be charged on all rebates. I have read and agree to the'
  )

  const radio_button = await summary_confirm_section.locator('#consent-radio-1')
  await radio_button.click()

  const continueButton = await currentPage.locator('#btnNext-10')

  await expect(continueButton).toHaveText('Continue4 seconds remaining...')

  await continueButton.click()
})
