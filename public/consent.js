/* global document, window, navigator, localStorage, location */
// Google Analytics only with consent (consent mode "basic"): until the visitor presses Allow, the Google
// tag is not loaded and nothing goes to Google. Global Privacy Control counts as a refusal. Kept in an
// external file so pages do not add an inline CSP hash.
(() => {
  const KEY = "mirage-consent";
  const box = document.getElementById("consent");
  if (!box) return;
  const gtmId = box.dataset.gtm;

  const read = () => {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null;
    }
  };
  const save = (value) => {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      // Private mode: the choice holds for this page only.
    }
  };

  let loaded = false;
  const load = () => {
    if (loaded || !gtmId) return;
    loaded = true;
    const layer = (window.dataLayer = window.dataLayer || []);
    function gtag() {
      layer.push(arguments);
    }
    // Statistics only: advertising storage and signals stay denied whatever the container holds.
    gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    layer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(script);
  };

  // Withdrawing consent removes the Analytics cookies on this host and on the parent domain.
  const forget = () => {
    const host = location.hostname;
    const domains = ["", host, `.${host.split(".").slice(-2).join(".")}`];
    for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
      if (!name.startsWith("_ga")) continue;
      for (const domain of domains) {
        document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
      }
    }
  };

  const decide = (value) => {
    save(value);
    box.hidden = true;
    if (value === "granted") load();
    else {
      forget();
      // A tag already running keeps its cookies until the page goes; reload so it is gone.
      if (loaded) location.reload();
    }
  };

  // On a phone the banner would cover the main button of the first screen, so it waits until the visitor has
  // scrolled half a screen. Until then nothing is stored and nothing goes to Google, as before any choice.
  const ask = () => {
    const page = document.documentElement;
    const distance = Math.min(window.innerHeight / 2, page.scrollHeight - window.innerHeight);
    if (!window.matchMedia("(max-width: 640px)").matches || window.scrollY >= distance) {
      box.hidden = false;
      return;
    }
    const onScroll = () => {
      if (window.scrollY < distance) return;
      window.removeEventListener("scroll", onScroll);
      if (read() === null) box.hidden = false;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
  };

  for (const button of box.querySelectorAll("[data-consent]")) {
    button.addEventListener("click", () => decide(button.dataset.consent));
  }
  for (const link of document.querySelectorAll("[data-consent-open]")) {
    link.hidden = false;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      box.hidden = false;
      box.querySelector("button")?.focus();
    });
  }

  if (navigator.globalPrivacyControl === true) {
    forget();
    for (const link of document.querySelectorAll("[data-consent-open]")) link.hidden = true;
    return;
  }
  const choice = read();
  if (choice === "granted") load();
  else if (choice !== "denied") ask();
})();
