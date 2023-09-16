module.exports = {
  env: {
    "browser": true,
    "es2021": true,
  },
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:import/errors",
    "plugin:import/warnings",
    "plugin:import/typescript",
    "google",
    "plugin:@next/next/recommended",
    "plugin:storybook/recommended"
  ],
  overrides: [
    {
      "env": {
        "node": true,
      },
      "files": [
        ".eslintrc.{js,cjs}",
      ],
      "parserOptions": {
        "sourceType": "script",
      },
    },
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    "ecmaVersion": "latest",
    "sourceType": "module",
  },
  plugins: [
    "@typescript-eslint",
    "import",
    "es",
  ],
  settings: {
    "import/resolver": {
      typescript: {},
    },
  },
  rules: {
    "indent": ["off"],
    "linebreak-style": ["off"],
    "quotes": [
      "error",
      "double",
    ],
    "semi": [
      "error",
      "always",
    ],
    "@typescript-eslint/no-explicit-any": ["off"],
    "react/react-in-jsx-scope": ["off"],
    "max-len": ["off"],
    "require-jsdoc": ["off"],
    "camelcase": ["off"],
    "new-cap": ["off"],
    "es/no-arrow-functions": ["error"],
    "spaced-comment": ["off"],
    "no-restricted-imports": ["error", {
      "patterns": [".*"],
    }],
    "valid-jsdoc": ["off"],
  },
};
