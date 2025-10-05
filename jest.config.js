module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.tsx?$': 'ts-jest',
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
   globals: {
    'ts-jest': {
      tsconfig: 'tsconfig.spec.json'
    }
  },
   setupFilesAfterEnv: ['<rootDir>/setupTests.ts'],
    moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@components/(.*)$': '<rootDir>/src/components/$1',
    '^@styles/(.*)$': '<rootDir>/src/styles/$1',

    // ✅ Mock CSS/SCSS modules
    '\\.(css|scss|sass)$': 'identity-obj-proxy',
  },
};