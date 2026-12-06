// Umami custom events. Umami loads only when MIRAGE_UMAMI_SRC is set and the page allows analytics,
// so every call is a no-op without it. Event data never carries an email or free text.
// Clicks on links are tagged in markup instead: data-umami-event="cta" data-umami-event-place="hero".
type Umami = { track: (name: string, data?: Record<string, string>) => void };

export function track(name: string, data?: Record<string, string>): void {
  (window as { umami?: Umami }).umami?.track(name, data);
}
