export type TLenderItem = {
  name: string
  year: string
  payout: string
  tax: string
}

export const LENDERS_DATA: TLenderItem[] = [
  {
    name: 'Abbey National',
    year: '2020',
    payout: '5000',
    tax: '47,600.00',
  },
  {
    name: 'Alliance & Leicester',
    year: '2021',
    payout: '4000',
    tax: '38,080.00',
  },
  {
    name: 'Dominion Market',
    year: '2022',
    payout: '3000',
    tax: '28,560.00',
  },
]

export const LENDER_SECONDARY_RECORD = {
  name: 'Barclaycard',
  year: '2021',
  payout: '4000',
  tax: '38,080.00',
}
