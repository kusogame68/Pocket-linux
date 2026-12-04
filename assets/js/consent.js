const gaId = import.meta.env.VITE_GA_ID;
const consentKey = "gaConsent";
const consentBox = document.querySelector(".js-consent");
const consentMain = document.querySelector(".js-consent-main");
const consentPanel = document.querySelector(".js-consent-panel");
const analyticsCheck = document.querySelector(".js-consent-analytics");

const loadGA = () => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){dataLayer.push(arguments);};
    gtag("js", new Date());
    gtag("config", gaId, {cookie_path: import.meta.env.BASE_URL});

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.append(script);
}

const clearGACookies = () => {
    document.cookie.split("; ").map(item => item.split("=")[0]).filter(item => item.startsWith("_ga")).forEach(item => {
        document.cookie = `${item}=; max-age=0; path=${import.meta.env.BASE_URL}; domain=${location.hostname}`;
    });
}

const setConsentBox = isOpen => consentBox.classList.toggle("d-none", !isOpen);

const setConsentPanel = isOpen => {
    consentMain.classList.toggle("d-none", isOpen);
    consentPanel.classList.toggle("d-none", !isOpen);
}

const saveConsent = value => {
    const prev = localStorage.getItem(consentKey);

    localStorage.setItem(consentKey, value);
    setConsentBox(false);

    if (value === "granted" && prev !== "granted") loadGA();
    if (value === "denied" && prev === "granted"){
        clearGACookies();
        location.reload();
    }
}

if (import.meta.env.PROD && gaId){
    const consent = localStorage.getItem(consentKey);

    if (consent === "granted") loadGA();
    if (consent === null) setConsentBox(true);

    consentBox.addEventListener("click", e => {
        const btn = e.target.closest("[data-consent]");
        if (!btn) return;

        const action = btn.dataset.consent;

        if (action === "setting") setConsentPanel(true);
        else if (action === "save") saveConsent(analyticsCheck.checked? "granted": "denied");
        else saveConsent(action);
    });
}
