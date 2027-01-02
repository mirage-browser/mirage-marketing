export function checkoutPaymentUrl(href: string): URL | undefined {
  const url = new URL(href);
  const [id, ...rest] = url.searchParams.getAll("_ptxn");
  if (!id || rest.length > 0 || !/^txn_[a-z\d]{26}$/.test(id)) return undefined;
  // Paddle.js also reads environment and action overrides from the URL.
  url.search = new URLSearchParams({ _ptxn: id }).toString();
  url.hash = "";
  return url;
}

interface PaddleWindow extends Window {
  Paddle?: {
    Environment: { set(environment: "sandbox"): void };
    Initialize(options: { token: string }): void;
  };
}

/** Loads Paddle.js only when the page has a client token and its address is a payment link. */
export function startCheckout(
  data: { paddleToken?: string | undefined; paddleEnvironment?: string | undefined },
  win: PaddleWindow,
): void {
  const token = data.paddleToken;
  const paymentUrl = checkoutPaymentUrl(win.location.href);
  if (!token || !paymentUrl) return;
  win.history.replaceState(win.history.state, "", paymentUrl);
  const script = win.document.createElement("script");
  script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
  script.addEventListener(
    "load",
    () => {
      const paddle = win.Paddle;
      if (!paddle) return;
      if (data.paddleEnvironment === "sandbox") paddle.Environment.set("sandbox");
      // Paddle opens the payment link's transaction itself when initialized.
      paddle.Initialize({ token });
    },
    { once: true },
  );
  win.document.head.append(script);
}
