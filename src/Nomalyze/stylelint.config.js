module.exports = {
  extends: [
    "stylelint-config-standard",
    "stylelint-config-css-modules",
  ],
  rules: {
    indentation: 2,
    "string-quotes": "double",
    "max-empty-lines": 2,
    "no-duplicate-selectors": true,
  },
  ignoreFiles: ["node_modules/**", "dist/**"],
};
