/* global document, window */
// For the browser check. The page shows the screen size and the language and promises not to send them, so the visit
// counter calls mirageVisitOnly before each send. This file loads the counter itself: if it does not arrive, nothing is
// counted, instead of everything being sent.
window.mirageVisitOnly = (_type, visit) => ({ ...visit, screen: undefined, language: undefined });
const { counter, websiteId } = document.currentScript.dataset;
const script = document.createElement("script");
Object.assign(script.dataset, { websiteId, doNotTrack: "true", beforeSend: "mirageVisitOnly" });
script.src = counter;
document.head.append(script);
