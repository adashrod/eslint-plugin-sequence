import path from "node:path";
import { fileURLToPath as fileUrlToPath } from "node:url";

import { FlatCompat } from "@eslint/eslintrc";
import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import typescriptEslint from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import noRelativeImportPaths from "eslint-plugin-no-relative-import-paths";
import sequence from "eslint-plugin-sequence";

const __filename = fileUrlToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all,
});

export default [
    ...compat.extends("eslint:recommended", "plugin:@typescript-eslint/recommended"),
    js.configs.recommended,
    {
        plugins: {
            "@stylistic": stylistic,
            "@typescript-eslint": typescriptEslint,
            "no-relative-import-paths": noRelativeImportPaths,
            sequence,
        },

        languageOptions: {
            parser: tsParser,
            ecmaVersion: 5,
            sourceType: "script",

            parserOptions: {
                project: ["./tsconfig.json"],
            },
        },

        rules: {
            "eqeqeq": "error",
            "no-eval": "error",
            "no-implied-eval": "error",
            "no-sequences": "error",
            "no-shadow": ["warn", {
                builtinGlobals: true,
                hoist: "all",
            }],
            "no-unneeded-ternary": ["error", {
                defaultAssignment: false,
            }],
            "no-unused-vars": "off", // very broken for TS features
            "no-void": ["error", {
                allowAsStatement: true,
            }],
            "radix": "error",

            "no-relative-import-paths/no-relative-import-paths": ["error", {
                rootDir: "src",
                prefix: "@adashrodEps",
            }],

            "sequence/logical-expression-complexity": ["warn", {
                maxHeight: 3,
            }],
            "sequence/ordered-import-members": "error",
            "sequence/ordered-imports-by-path": ["error", {
                groups: [
                    "node:.*",
                    "THE_REST",
                    "@adashrodEps/.*",
                ],
            }],
            "sequence/strict-camel-case": ["error", {
                allowOneCharWords: "last",
                ignoreSingleWordsIn: ["enum_member"],
            }],
            "sequence/ordered-destructuring": [
                "error", {
                    natural: true,
                },
            ],

            "@stylistic/brace-style": ["error", "1tbs", {
                allowSingleLine: true,
            }],
            "@stylistic/comma-dangle": ["error", "always-multiline"],
            "@stylistic/comma-spacing": "error",
            "@stylistic/function-call-spacing": "error",
            "@stylistic/indent": ["error", 4],
            "@stylistic/key-spacing": "error",
            "@stylistic/keyword-spacing": "error",
            "@stylistic/quotes": ["error", "double", {
                allowTemplateLiterals: "always",
            }],
            "@stylistic/semi": "error",
            "@stylistic/space-before-blocks": "error",
            "@stylistic/space-before-function-paren": ["error", {
                anonymous: "never",
                named: "never",
                asyncArrow: "always",
            }],
            "@stylistic/space-infix-ops": "error",
            "@stylistic/type-annotation-spacing": "error",

            "@typescript-eslint/explicit-function-return-type": "error",
            "@typescript-eslint/explicit-member-accessibility": "error",
            "@typescript-eslint/explicit-module-boundary-types": "error",
            "@typescript-eslint/no-base-to-string": "error",
            "@typescript-eslint/no-confusing-void-expression": "error",
            "@typescript-eslint/no-extraneous-class": "error",
            "@typescript-eslint/no-floating-promises": "error",
            "@typescript-eslint/no-unused-vars": "error",
            "@typescript-eslint/strict-boolean-expressions": ["warn", {
                allowString: false,
                allowNumber: false,
            }],
        },
    },
];
