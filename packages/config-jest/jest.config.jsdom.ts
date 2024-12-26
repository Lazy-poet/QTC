import { Config } from 'jest'

export const jestConfigJsdom: Config = {
  testEnvironment: 'jsdom',
  preset: 'ts-jest',
  roots: ['<rootDir>/components/'],
  modulePaths: ['<rootDir>/components/'],
  moduleDirectories: ['node_modules'],
  setupFilesAfterEnv: ['<rootDir>/setupTest.ts'],
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.json', jsx: 'react-jsx' }],
    '^.+\\.svg$': 'jest-transformer-svg',
  },
  moduleNameMapper: {
    '\\.(css|less|jp*g|png|svg)$': '<rootDir>/__mocks__/styleMock.js',
  },
}