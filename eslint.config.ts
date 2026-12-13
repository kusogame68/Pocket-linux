import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginOxlint from "eslint-plugin-oxlint";
import skipFormatting from "eslint-config-prettier/flat";

export default defineConfig(
    {
        name: "app/files-to-lint",
        files: ["**/*.{ts,mts,tsx}"],
    },

    globalIgnores(["**/dist/**", "**/dist-ssr/**", "**/coverage/**"]),

    js.configs.recommended,
    tseslint.configs.recommended,

    {
        rules: {
            "@typescript-eslint/explicit-function-return-type": [
                "error",
                {
                    allowTypedFunctionExpressions: true,
                },
            ],
        },
    },

    ...pluginOxlint.buildFromOxlintConfigFile(".oxlintrc.json"),

    skipFormatting,
);
