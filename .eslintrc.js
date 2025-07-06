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
    "plugin:@next/next/recommended",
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
    "semi": [
      "error",
      "always",
    ],
    "eqeqeq": [
      "error",
      "always",
    ],
    "@typescript-eslint/no-explicit-any": ["off"],
    "react/react-in-jsx-scope": ["off"],
    "max-len": ["off"],
    "require-jsdoc": ["off"],
    "camelcase": ["off"],
    "new-cap": ["off"],
    "spaced-comment": ["off"],
    "valid-jsdoc": ["off"],
    "guard-for-in": ["off"],
    "@typescript-eslint/ban-types": ["off"],
    "no-console": ["warn"],
    "@typescript-eslint/no-unused-vars": [
      "error",
      {
        "vars": "all",
        "args": "after-used",
        "argsIgnorePattern": "^_",
        "caughtErrors": "none",
      },
    ],
  },
};
