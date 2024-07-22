import '@testing-library/jest-dom'

jest.mock('next/font/google', () => ({
  Inter: () => ({
    style: {
      fontFamily: 'sans',
    },
  }),
}))
