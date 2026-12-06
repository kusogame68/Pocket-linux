import {defineConfig, type Plugin} from "vite";

const moveOutputPlugin = (): Plugin => {
    return {
        name: "move-output",
        enforce: "post",
        apply: "build",
        generateBundle(_options, bundle): void{
            Object.keys(bundle).forEach(fileName => {
                const output = bundle[fileName];
                if (output && fileName.startsWith("pages/"))
                    output.fileName = fileName.slice("pages/".length);
            });
        },
    };
};

export default defineConfig({
    base: "/Pocket-linux/",
    plugins: [
        moveOutputPlugin()
    ],
    server: {
        open: "pages/index.html",
    },
    build: {
        chunkSizeWarningLimit: 1000,
        rolldownOptions: {
            input: "pages/index.html",
            output: {
                entryFileNames: "assets/all.js",
                assetFileNames: asset =>
                    asset.names[0]?.endsWith(".css")? "assets/all.css": "assets/[name]-[hash][extname]",
            },
        },
    },
});
