
const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

/**
 * The standard AdSense loader, mounted only when NEXT_PUBLIC_ADSENSE_CLIENT is
 * set at build time (the site is a static export, so the variable is inlined
 * into the prerendered pages). Without it nothing renders and nothing loads —
 * no request, no console noise — so an unapproved publisher ID can be pasted
 * in later without touching this file again.
 *
 * This is the stock script, injected from Google's CDN; it does not read or
 * send anything typed into the tools, which stay in the browser.
 */
export function AdsenseScript() {
  // Guard the format so a typo'd or unrelated env value never gets injected
  // into a script URL.
  if (!ADSENSE_CLIENT || !/^ca-pub-\d{10,}$/.test(ADSENSE_CLIENT)) return null;

  // Plain tag (not next/script) so the exact AdSense snippet Google's
  // site-checker looks for is present in the prerendered HTML, not only
  // after hydration.
  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
      crossOrigin="anonymous"
    />
  );
}
