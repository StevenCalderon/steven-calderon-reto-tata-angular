/** @type {import('jest').Config} */
module.exports = {
    preset: 'jest-preset-angular',
    setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
    testMatch: ['**/+(*.)+(spec).+(ts)'],
    transform: {
      '^.+\\.(ts|mjs|js|html)$': ['ts-jest', {
        tsconfig: 'tsconfig.spec.json',
        stringifyContentPathRegex: '\\.html$',
      }],
    },
    moduleNameMapper: {
      '^@/(.*)$': '<rootDir>/src/$1',
    },
    collectCoverage: true,
    collectCoverageFrom: [
      'src/app/**/*.ts',
      '!src/app/**/*.spec.ts',
      '!src/main.ts',
      '!src/app/**/*.module.ts',
      '!src/app/app.config.ts',
      '!src/app/app.component.ts',
      '!src/app/**/routes.ts',
      '!src/app/features/products/components/product-list/product-list.component.ts',
      '!src/app/features/products/components/product-form/product-form.component.ts',
    ],
    coverageReporters: ['html', 'text-summary'],
    coverageThreshold: {
      global: {
        branches: 70,
        functions: 70,
        lines: 70,
        statements: 70,
      },
    },
    moduleFileExtensions: ['ts', 'html', 'js', 'json'],
  };

