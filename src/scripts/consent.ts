type Consent = "granted" | "denied";

const gaId: string = import.meta.env.VITE_GA_ID ?? "";
const baseURL = import.meta.env.BASE_URL;
const consentKey = "gaConsent";
const consentBox = document.querySelector<HTMLElement>(".js-consent");
const consentMain = document.querySelector<HTMLElement>(".js-consent-main");
const consentPanel = document.querySelector<HTMLElement>(".js-consent-panel");
const analyticsCheck = document.querySelector<HTMLInputElement>(".js-consent-analytics");

if (!consentBox || !consentMain || !consentPanel || !analyticsCheck)
    throw new Error("Can't find consent-related elements.");

const loadGA = (): void => {
    window.dataLayer = window.dataLayer || [];
    // gtag.js only accepts the real `arguments` object, so `...args` won't work here.
    window.gtag = function (): void {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", gaId, { cookie_path: baseURL });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.append(script);
};

const clearGACookies = (): void => {
    document.cookie
        .split("; ")
        .map((item) => item.split("=")[0] ?? "")
        .filter((item) => item.startsWith("_ga"))
        .forEach((item) => {
            document.cookie = `${item}=; max-age=0; path=${baseURL}; domain=${location.hostname}`;
        });
};

const setConsentBox = (isOpen: boolean): void => {
    consentBox.classList.toggle("d-none", !isOpen);
};

const setConsentPanel = (isOpen: boolean): void => {
    consentMain.classList.toggle("d-none", isOpen);
    consentPanel.classList.toggle("d-none", !isOpen);
};

const saveConsent = (value: Consent): void => {
    const prev = localStorage.getItem(consentKey);

    localStorage.setItem(consentKey, value);
    setConsentBox(false);

    if (value === "granted" && prev !== "granted") loadGA();
    else if (value === "denied" && prev === "granted") {
        clearGACookies();
        location.reload();
    }
};

if (import.meta.env.PROD && gaId) {
    const consent = localStorage.getItem(consentKey);

    if (consent === "granted") loadGA();
    else if (consent === null) setConsentBox(true);

    consentBox.addEventListener("click", (e) => {
        if (!(e.target instanceof Element)) return;
        const btn = e.target.closest<HTMLElement>("[data-consent]");
        if (!btn) return;

        const action = btn.dataset.consent;

        switch (action) {
            case "setting":
                setConsentPanel(true);
                break;

            case "save":
                saveConsent(analyticsCheck.checked ? "granted" : "denied");
                break;

            case "granted":
            case "denied":
                saveConsent(action);
                break;
        }
    });
}
