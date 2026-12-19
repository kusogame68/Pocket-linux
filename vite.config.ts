import { defineConfig, type Plugin } from "vite";
import { fileURLToPath, URL } from "node:url";

const moveOutputPlugin = (): Plugin => {
    return {
        name: "move-output",
        enforce: "post",
        apply: "build",
        generateBundle(_options, bundle): void {
            Object.values(bundle).forEach((output) => {
                if (output.fileName.startsWith("pages/"))
                    output.fileName = output.fileName.slice("pages/".length);
            });
        },
    };
};

export default defineConfig(({ mode }) => ({
    base: mode === "production" ? "/Pocket-linux/" : "/",
    plugins: [moveOutputPlugin()],
    server: {
        open: "pages/index.html",
    },
    build: {
        chunkSizeWarningLimit: 1000,
        rolldownOptions: {
            input: "pages/index.html",
        },
    },
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },
}));
