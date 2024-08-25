const url = process.env.NEXT_PUBLIC_VERCEL_URL

export const APP_URL = url ? `https://${url.replace('https://', '')}` : 'https://quicktaxclaims.co.uk'

export const FORM_DATA = {
  firstname: 'John',
  lastname: 'Doe',
  dobDay: '15',
  dobMonth: '06',
  dobYear: '1990',
  NINumber: 'AB-12-34-56-C',
  phone: '07123456789',
  email: 'john.doe@gmail.com',
  addressLine1: '123 Example St',
  addressLine2: 'Apt 4B',
  cityOrTown: 'Example City',
  postCode: 'CH5 3UZ',
}

/**
 * According to the basic email validation..
 * /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,3}$/i.test(e)
 */
export const WRONG_EMAIL_ADDRESS = ['john.doe@gmail.', 'john.doe@gmail.c', 'john.doegmail.c', '@gmail.com']
