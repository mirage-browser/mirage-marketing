export function checkoutPaymentUrl(href: string): URL | undefined {
  const url = new URL(href);
  const [id, ...rest] = url.searchParams.getAll("_ptxn");
  if (!id || rest.length > 0 || !/^txn_[a-z\d]{26}$/.test(id)) return undefined;
  // Paddle.js also reads environment and action overrides from the URL.
  url.search = new URLSearchParams({ _ptxn: id }).toString();
  url.hash = "";
  return url;
}
