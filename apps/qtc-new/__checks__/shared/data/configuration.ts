const url = process.env.NEXT_PUBLIC_VERCEL_URL

export const APP_URL = url ? `https://${url.replace('https://', '')}` : 'https://quicktaxclaims.co.uk'

export const FORM_DATA = {
  firstname: 'Muhammad',
  lastname: 'Bilal',
  dobDay: '15',
  dobMonth: '06',
  dobYear: '1990',
  NINumber: 'AB-12-34-56-C',
  phone: '07123456789',
  email: 'khatribilal5@gmail.com',
  addressLine1: '123 Example St',
  addressLine2: 'Apt 4B',
  cityOrTown: 'Example City',
  postCode: 'CH5 3UZ',
}
