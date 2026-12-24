/** @type {import('jest').Config} */
module.exports = {
  preset: "jest-expo",
  passWithNoTests: true,
  testMatch: ["**/__tests__/**/*.test.ts", "**/__tests__/**/*.test.tsx"],
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
};
