import { SITE_CONFIG } from "./config.mjs";

export function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderAdSlot(position = "belowResultBanner", label = "Advertisement") {
  if (!SITE_CONFIG.enableLiveAdSlots) {
    return "";
  }
  const slotId = SITE_CONFIG.adsenseSlots[position] || SITE_CONFIG.adsenseSlots.belowResultBanner;
  const sizeClass = position === "stickySidebar" ? "ad-slot--sidebar" : "ad-slot--banner";
  return `
  <aside class="ad-slot ${sizeClass} no-print" aria-label="${escapeHtml(label)}">
    <span class="ad-slot__label">${escapeHtml(label)}</span>
    <div class="ad-slot__frame">
      <ins class="adsbygoogle"
           style="display:block"
           data-ad-client="${escapeHtml(SITE_CONFIG.adsensePublisherId)}"
           data-ad-slot="${escapeHtml(slotId)}"
           data-ad-format="auto"
           data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </aside>`;
}

export function renderBreadcrumbs(crumbs = []) {
  if (!crumbs.length) return "";
  const itemsHtml = crumbs
    .map((c, idx) => {
      const isLast = idx === crumbs.length - 1;
      if (isLast || !c.path) {
        return `<li class="breadcrumbs__item" aria-current="page">${escapeHtml(c.label)}</li>`;
      }
      return `<li class="breadcrumbs__item"><a href="${c.path}">${escapeHtml(c.label)}</a></li>`;
    })
    .join("");
  return `
  <nav class="breadcrumbs no-print" aria-label="Breadcrumb">
    <ol class="breadcrumbs__list">${itemsHtml}</ol>
  </nav>`;
}

export function buildBreadcrumbSchema(crumbs = []) {
  if (!crumbs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": crumbs.map((c, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": c.label,
      "item": `${SITE_CONFIG.siteUrl}${c.path || "/"}`
    }))
  };
}

export function buildFaqSchema(faqs = []) {
  if (!faqs || !faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.aText || f.a.replace(/<[^>]+>/g, "")
      }
    }))
  };
}

export function renderLayout({
  title,
  description,
  canonicalPath = "/",
  ogType = "website",
  ogImage = "/assets/quilt-studio-hero.jpg",
  noindex = false,
  schemas = [],
  breadcrumbs = [],
  activeNav = "",
  bodyHtml = ""
}) {
  const fullCanonical = `${SITE_CONFIG.siteUrl}${canonicalPath}`;
  const fullOgImage = ogImage.startsWith("http") ? ogImage : `${SITE_CONFIG.siteUrl}${ogImage}`;

  const allSchemas = [...schemas];
  const crumbSchema = buildBreadcrumbSchema(breadcrumbs);
  if (crumbSchema) allSchemas.push(crumbSchema);

  const schemaTags = allSchemas
    .filter(Boolean)
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join("\n  ");

  const adsenseHeadTag =
    (SITE_CONFIG.enableAdsenseVerificationScript || SITE_CONFIG.enableLiveAdSlots) &&
    SITE_CONFIG.adsensePublisherId &&
    !SITE_CONFIG.adsensePublisherId.endsWith("0000000000")
      ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${escapeHtml(SITE_CONFIG.adsensePublisherId)}" crossorigin="anonymous"></script>`
      : "";

  const ga4HeadTag = SITE_CONFIG.ga4MeasurementId
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${escapeHtml(SITE_CONFIG.ga4MeasurementId)}"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${escapeHtml(SITE_CONFIG.ga4MeasurementId)}');</script>`
    : "";

  const calcMenuLinks = SITE_CONFIG.navCalculators
    .map(
      (item) => `
      <a class="nav-dropdown__link" href="/${item.slug}/">
        <span class="nav-dropdown__title">${escapeHtml(item.shortTitle)}</span>
        <span class="nav-dropdown__meta">${escapeHtml(item.badge)}</span>
      </a>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en-US">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  ${SITE_CONFIG.googleSiteVerification ? `<meta name="google-site-verification" content="${escapeHtml(SITE_CONFIG.googleSiteVerification)}" />` : ""}
  ${SITE_CONFIG.pinterestDomainVerify ? `<meta name="p:domain_verify" content="${escapeHtml(SITE_CONFIG.pinterestDomainVerify)}"/>` : ""}
  ${noindex ? '<meta name="robots" content="noindex, nofollow">' : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">'}
  <link rel="canonical" href="${escapeHtml(fullCanonical)}">

  <meta property="og:locale" content="en_US">
  <meta property="og:type" content="${escapeHtml(ogType)}">
  <meta property="og:site_name" content="${escapeHtml(SITE_CONFIG.brandName)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(fullCanonical)}">
  <meta property="og:image" content="${escapeHtml(fullOgImage)}">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${escapeHtml(fullOgImage)}">

  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
  <link rel="alternate" type="application/rss+xml" title="${escapeHtml(SITE_CONFIG.brandName)} RSS Feed" href="${SITE_CONFIG.siteUrl}/feed.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&family=Newsreader:opsz,wght@6..72,500;6..72,600;6..72,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/styles.css">
  ${adsenseHeadTag}
  ${ga4HeadTag}
  ${schemaTags}
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to calculator or main content</a>

  <div class="print-only print-header">
    <strong>${escapeHtml(SITE_CONFIG.brandName)} — Printable Cutting &amp; Yardage Worksheet</strong>
    <span>${escapeHtml(fullCanonical)}</span>
  </div>

  <header class="site-header no-print">
    <div class="container site-header__inner">
      <a class="brand" href="/" aria-label="${escapeHtml(SITE_CONFIG.brandName)} Home">
        <span class="brand__mark" aria-hidden="true">
          <svg width="34" height="34" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="32" height="32" rx="6" fill="#FAF7F2" stroke="#1B2537" stroke-width="2"/>
            <path d="M18 2L26 10L18 18L10 10L18 2Z" fill="#B64B2B"/>
            <path d="M34 18L26 26L18 18L26 10L34 18Z" fill="#2C4C7E"/>
            <path d="M18 34L10 26L18 18L26 26L18 34Z" fill="#B64B2B"/>
            <path d="M2 18L10 10L18 18L10 26L2 18Z" fill="#2C4C7E"/>
            <rect x="13" y="13" width="10" height="10" fill="#FAF7F2" stroke="#1B2537" stroke-width="1.5"/>
          </svg>
        </span>
        <span class="brand__text">
          <span class="brand__name">Quilt Math Hub</span>
          <span class="brand__sub">US Yardage &amp; Cutting Tools</span>
        </span>
      </a>

      <button class="mobile-menu-btn" id="mobile-menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation">
        <span class="mobile-menu-btn__label">Menu</span>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <nav class="site-nav" id="primary-navigation" aria-label="Primary Navigation">
        <div class="nav-dropdown" id="calc-dropdown-wrap">
          <button class="site-nav__link nav-dropdown__trigger ${activeNav === "calculators" ? "is-active" : ""}" id="calc-dropdown-btn" type="button" aria-expanded="false">
            Calculators
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 7.5L10 12.5L15 7.5"/></svg>
          </button>
          <div class="nav-dropdown__panel" id="calc-dropdown-panel">
            <div class="nav-dropdown__grid">
              ${calcMenuLinks}
            </div>
            <div class="nav-dropdown__footer">
              <a href="/calculators/">Browse all 20 US quilting calculators &amp; bed planners &rarr;</a>
            </div>
          </div>
        </div>
        <a class="site-nav__link ${activeNav === "planner" ? "is-active" : ""}" href="/quilt-block-palette-planner/">Block Studio</a>
        <a class="site-nav__link ${activeNav === "guides" ? "is-active" : ""}" href="/guides/">Charts &amp; Guides</a>
        <a class="site-nav__link ${activeNav === "about" ? "is-active" : ""}" href="/about/">How We Verify</a>
        <a class="site-nav__saved ${activeNav === "saved" ? "is-active" : ""}" href="/saved-projects/" id="nav-saved-link">
          <span>Cutting List</span>
          <span class="saved-count-badge" id="saved-count-badge">0</span>
        </a>
      </nav>
    </div>
  </header>

  <main id="main-content">
    ${breadcrumbs.length ? `<div class="container">${renderBreadcrumbs(breadcrumbs)}</div>` : ""}
    ${bodyHtml}
  </main>

  <footer class="site-footer no-print">
    <div class="container site-footer__grid">
      <div class="site-footer__brand">
        <a class="brand" href="/">
          <span class="brand__name">Quilt Math Hub</span>
        </a>
        <p class="site-footer__desc">
          Built for American quilters, longarm studios, and guild workshops. Every formula uses standard US 1/4-inch seam allowances, fractional inch inputs, and 1/8-yard fabric shop rounding.
        </p>
        <p class="site-footer__note">
          Questions or pattern check requests? Email <a href="mailto:${escapeHtml(SITE_CONFIG.contactEmail)}">${escapeHtml(SITE_CONFIG.contactEmail)}</a>
        </p>
      </div>

      <div>
        <h2 class="site-footer__heading">Core Calculators</h2>
        <ul class="site-footer__links">
          <li><a href="/quilt-backing-calculator/">Quilt Backing &amp; 108&quot; Wideback</a></li>
          <li><a href="/quilt-binding-calculator/">Straight &amp; Continuous Bias Binding</a></li>
          <li><a href="/hst-calculator/">HST (2, 4 &amp; 8-at-a-Time) &amp; QST</a></li>
          <li><a href="/on-point-quilt-calculator/">On-Point &amp; Setting Triangles</a></li>
          <li><a href="/queen-quilt-yardage-calculator/">Queen Quilt Complete Yardage</a></li>
          <li><a href="/king-quilt-yardage-calculator/">King &amp; Cal King Quilt Yardage</a></li>
        </ul>
      </div>

      <div>
        <h2 class="site-footer__heading">Specialty &amp; Pre-Cut Tools</h2>
        <ul class="site-footer__links">
          <li><a href="/t-shirt-quilt-calculator/">T-Shirt Quilt &amp; SF101 Interfacing</a></li>
          <li><a href="/rag-quilt-calculator/">Flannel Rag Quilt &amp; Fringe</a></li>
          <li><a href="/precut-yardage-converter/">Fat Quarter &amp; Pre-Cut Converter</a></li>
          <li><a href="/flying-geese-calculator/">No-Waste 4-at-a-Time Flying Geese</a></li>
          <li><a href="/log-cabin-quilt-calculator/">Log Cabin Block Strip Lengths</a></li>
          <li><a href="/quilt-math-index/">Complete A–Z Tools &amp; Charts Index</a></li>
        </ul>
      </div>

      <div>
        <h2 class="site-footer__heading">Standards &amp; Policies</h2>
        <ul class="site-footer__links">
          <li><a href="/about/">About Quilt Math Hub</a></li>
          <li><a href="/editorial-policy/">Formula Verification Policy</a></li>
          <li><a href="/contact/">Contact Us</a></li>
          <li><a href="/privacy-policy/">Privacy Policy (US CCPA &amp; Cookies)</a></li>
          <li><a href="/terms-of-service/">Terms of Service</a></li>
          <li><a href="/feed.xml">RSS Feed</a> &bull; <a href="/sitemap.xml">XML Sitemap</a></li>
        </ul>
      </div>
    </div>
    <div class="container site-footer__bottom">
      <p>&copy; ${SITE_CONFIG.foundedYear} ${escapeHtml(SITE_CONFIG.brandName)} (${escapeHtml(SITE_CONFIG.siteUrl.replace("https://", ""))}). All calculations use US Imperial units (inches &amp; yards). Always verify usable Width of Fabric (WOF) after pre-washing.</p>
    </div>
  </footer>

  <script src="/assets/calculators.js" defer></script>
</body>
</html>`;
}
