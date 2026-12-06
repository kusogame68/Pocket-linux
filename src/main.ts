import "@xterm/xterm/css/xterm.css";
import "./styles/all.scss";

import "./scripts/console.ts";
import "./scripts/consent.ts";

declare global{
    interface Window{
        dataLayer: IArguments[];
    }

    // Disallow loosely typed fallback for undeclared environment variables.
    // type ImportMetaEnvFallbackKey = 'strictImportMetaEnv' extends keyof ViteTypeOptions ? never : string
    interface ViteTypeOptions{
        // Only the key matters; `unknown` is the convention from Vite docs.
        strictImportMetaEnv: unknown;
    }

    interface ImportMetaEnv{
        readonly VITE_GA_ID?: string;
    }
}
