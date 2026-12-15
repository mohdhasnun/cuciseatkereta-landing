# CSK v2 development

Baseline: 5235d70289e072b03bb7568ca97c87ca6df9233f (verified main and latest successful Pages deployment, 15 December 2026).
Branch: dev/csk-v2-20261215. Development only; no production release is authorised.

The two existing pages now use the csk Jekyll layout, shared HTML includes and assets/csk.css. Native FAQ disclosures, static evidence cards and controls on the existing deferred video do not need a carousel library. No extra service or location routes are added.

Metadata (title, description, canonical, Open Graph, Twitter, verification) and JSON-LD are preserved from the baseline. Image preload is removed because the responsive image is directly discoverable and has fetchpriority=high. The async Ads loader and its initialisation remain; csk-tracking.js is the existing helper extracted without logic changes. Navigation and UI scripts are deferred.

Google Fonts are replaced with system sans-serif to remove blocking third-party font styles and font-swap geometry changes. Existing font assets remain unused for these two pages. Legacy CSS/JS files remain for route compatibility but are no longer requested by these pages. Real photos, prices and review quotations are retained. Case problem/action details are preserved; see the v2.1 evidence qualification below. The map uses the existing direct Google Maps directions link instead of an embedded third-party frame. No operating days or new promises are invented.

Build with GitHub Pages/Jekyll. No runtime framework or Node build required. Existing redirects, policies, robots.txt and sitemap.xml are unchanged. All test and screenshot outputs are kept outside the publish source.

## v2.1 refinement — 15 December 2026

Approved design retained; no new pages, redirects, dependencies or scripts. Reduced section and card spacing, introduced mobile horizontal service cards with consistent desktop CTA alignment, compact editorial case cards (three columns desktop, two plus a wide video card on tablets), lightweight inline problem SVGs, and scannable pricing. Carpet explanations retain their unique facts while the repeated seat-removal price warning is consolidated into the hero/FAQ and linked from the scope note. FAQs remain native and crawlable.

The vomit case no longer asserts complete odour elimination: no independent outcome verification was supplied. Its result is limited to visible carpet condition and explicitly requires odour-result confirmation. The urine case stays unconfirmed; the rain case proves extraction only. Existing metadata, H1s, canonical URLs, JSON-LD, business identity, service prices, tracking code, redirects and images are unchanged.

No commit, push, merge or deployment. Review results and screenshots are stored outside the source in the chat outputs/v2.1 folder. Status: READY FOR REVIEW, not approval to release.
