import js from "@eslint/js";
import tseslint from "typescript-eslint";
import stylistic from "@stylistic/eslint-plugin";
import globals from "globals";
import {defineConfig, globalIgnores} from "eslint/config";

export default defineConfig(
    globalIgnores(["dist/"]),
    js.configs.recommended,
    tseslint.configs.recommendedTypeChecked,
    stylistic.configs.customize({indent: 4, quotes: "double", semi: true, commaDangle: "only-multiline", blockSpacing: false}),
    {
        languageOptions: {
            globals: globals.browser,
            parserOptions: {projectService: true, tsconfigRootDir: import.meta.dirname},
        },
        rules: {
            "@typescript-eslint/explicit-function-return-type": ["error", {allowTypedFunctionExpressions: true}],
            "@stylistic/indent": ["error", 4, {MemberExpression: 0}],
            "@stylistic/quotes": ["error", "double", {avoidEscape: true}],
            "@stylistic/semi": ["error", "always", {omitLastInOneLineBlock: true}],
            "@stylistic/arrow-parens": ["error", "as-needed"],
            "@stylistic/list-style": ["error", {overrides: {"{}": {singleLine: {spacing: "never"}}}}],
            "@stylistic/space-before-blocks": ["error", "never"],
            "@stylistic/space-before-function-paren": ["error", "never"],
            "@stylistic/keyword-spacing": ["error", {overrides: {else: {after: false}, try: {after: false}, finally: {after: false}}}],
            "@stylistic/space-infix-ops": "off",
            "@stylistic/max-statements-per-line": "off",
        },
    }
);
