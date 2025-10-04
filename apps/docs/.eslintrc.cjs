/** @type {import("eslint").Linter.Config} */
module.exports = {
  extends: ["@design-system/eslint-config/storybook.js"],
  rules: {
    "import/no-extraneous-dependencies": false,
  },
};
