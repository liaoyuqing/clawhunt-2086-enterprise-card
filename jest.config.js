module.exports = {
  testEnvironment: "jsdom",
  testMatch: ["**/tests/**/*.test.ts"],
  transform: { "^.+\\.tsx?$": "babel-jest" },
  moduleFileExtensions: ["ts", "tsx", "js", "json"],
};
