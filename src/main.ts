import "@xterm/xterm/css/xterm.css";
import "./styles/all.scss";

import "./modules/console.ts";
import "./modules/consent.ts";

declare global {
    interface Window {
        dataLayer: IArguments[];
    }

    interface ViteTypeOptions {
        strictImportMetaEnv: unknown;
    }

    interface ImportMetaEnv {
        readonly VITE_GA_ID?: string;
    }
}
