import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import {plugincss, css} from "@eslint/css";
import { defineConfig } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";

export default defineConfig([
  // JS + JSX

  {
    files: ['**/*.js', '**/*.jsx'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
        React: true,
      },
    },
    plugins: {
      react: pluginReact,
      'react-hooks': reactHooks,
    },
    rules: {
      // General rules
      'indent': ['error', 2],
      'semi': ['error', 'always'],
      'quotes': ['error', 'double'],
      'brace-style': ['error', 'allman'],
      'object-curly-spacing': ['error', 'always'],
      'no-multiple-empty-lines': ['error', { max: 2 }],
      'no-undef': ['error'],
      'no-unused-vars': ['warn'],
      'no-redeclare': ['error'],

      // React-specific
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'react/self-closing-comp': 'error',
      'react/jsx-uses-react': 'off',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },

  // CSS
  {
    files: ['**/*.css'],
    languageOptions: {
      language: 'css',
    },
    plugins: {
      css: plugincss,
    },
    rules: {
      ...plugincss.configs.recommended.rules,
    },
  },
]);