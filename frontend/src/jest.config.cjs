
module.exports = {
  testEnvironment: "jest-environment-jsdom",

  setupFiles: [
    "<rootDir>/jest.setup.cjs"
  ],

  setupFilesAfterEnv: [
    "<rootDir>/jest.setup.cjs"
  ],

  transform: {
    "^.+\\.(js|jsx)$": "babel-jest"
  },

  moduleFileExtensions: ["js", "jsx"],

  testMatch: [
    "**/tests/**/*.test.jsx"
  ],

  moduleNameMapper: {
    "\\.(css|less|scss)$": "identity-obj-proxy"
  }
};
