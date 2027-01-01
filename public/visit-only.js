/* global window */
// For the browser check: the visit counter calls this before each send (data-before-send in Base.astro). The page shows
// the screen size and the language and promises not to send them, so they are taken out of what is counted.
window.mirageVisitOnly = (_type, visit) => ({ ...visit, screen: undefined, language: undefined });
