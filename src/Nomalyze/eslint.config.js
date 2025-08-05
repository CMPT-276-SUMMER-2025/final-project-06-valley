import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";

export default defineConfig([
    {
        ignores: ["**/dist/**", "**/node_modules/**"],
    },

    // JS + JSX
    {
        files: ["**/*.js", "**/*.jsx"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                ...globals.browser,
                ...globals.node,
                React: true,
            },
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },
        },
        plugins: {
            react: pluginReact,
            "react-hooks": reactHooks,
        },
        rules: {

            // General style
            indent: ["warn", 4],
            semi: ["error", "always"],
            quotes: ["warn", "double"],
            "brace-style": ["warn", "allman"],
            "object-curly-spacing": ["warn", "always"],
            "no-multiple-empty-lines": ["warn", { max: 2 }],
            "no-undef": "off",
            "no-unused-vars": "off",
            "no-redeclare": ["error"],
            "no-console": "warn",

            // React-specific
            "react/react-in-jsx-scope": "off",
            "react/prop-types": "off",
            "react/self-closing-comp": "error",
            "react/jsx-uses-react": "off",
            "react-hooks/rules-of-hooks": "error",
            "react-hooks/exhaustive-deps": "warn",
        },
        settings: {
            react: {
                version: "detect",
            },
        },
    },
]);
