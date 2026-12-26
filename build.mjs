import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { SITE_CONFIG } from "./src/config.mjs";
import { renderLayout, renderAdSlot, buildFaqSchema, escapeHtml } from "./src/layout.mjs";
import { CALCULATORS_PART1 } from "./src/data/calculators-part1.mjs";
import { CALCULATORS_PART2 } from "./src/data/calculators-part2.mjs";
import { CALCULATORS_PART3 } from "./src/data/calculators-part3.mjs";
import { CALCULATORS_PART4 } from "./src/data/calculators-part4.mjs";
import { GUIDES_PART1 } from "./src/data/guides-part1.mjs";
import { GUIDES_PART2 } from "./src/data/guides-part2.mjs";
import { GUIDES_PART3 } from "./src/data/guides-part3.mjs";
import { GUIDES_PART4 } from "./src/data/guides-part4.mjs";
import { LEGAL_PAGES } from "./src/data/legal-pages.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, "dist");
const ASSETS_SRC = path.join(__dirname, "src", "assets");
const ASSETS_DEST = path.join(DIST_DIR, "assets");

const ALL_CALCULATORS = [...CALCULATORS_PART1, ...CALCULATORS_PART2, ...CALCULATORS_PART3, ...CALCULATORS_PART4];
const ALL_GUIDES = [...GUIDES_PART1, ...GUIDES_PART2, ...GUIDES_PART3, ...GUIDES_PART4];

const CALC_MAP = new Map(ALL_CALCULATORS.map((c) => [c.slug, c]));
const GUIDE_MAP = new Map(ALL_GUIDES.map((g) => [g.slug, g]));

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function writePage(routePath, htmlContent) {
  let targetFile;
  if (routePath === "/") {
    targetFile = path.join(DIST_DIR, "index.html");
  } else if (routePath.endsWith(".html")) {
    targetFile = path.join(DIST_DIR, routePath.replace(/^\//, ""));
  } else {
    const clean = routePath.replace(/^\/|\/$/g, "");
    targetFile = path.join(DIST_DIR, clean, "index.html");
  }
  ensureDir(path.dirname(targetFile));
  fs.writeFileSync(targetFile, htmlContent, "utf8");
  return targetFile;
}

function copyDirRecursive(src, dest) {
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDirRecursive(s, d);
    else fs.copyFileSync(s, d);
  }
}

function slugifyAnchor(text) {
  return String(text)
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z0-9#]+;/gi, " ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 56);
}

function injectHeadingIdsAndToc(rawHtml = "", hasFaqs = false) {
  const tocItems = [];
  const used = new Set();
  const updatedHtml = rawHtml.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner) => {
    const cleanLabel = inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').trim();
    let id = slugifyAnchor(cleanLabel) || "section";
    if (used.has(id)) id = `${id}-${used.size + 1}`;
    used.add(id);
    tocItems.push({ id, label: cleanLabel });
    return `<h2 id="${id}">${inner}</h2>`;
  });

  if (hasFaqs) {
    tocItems.push({ id: "frequently-asked-questions", label: "Frequently Asked Questions" });
  }

  if (tocItems.length < 2) return updatedHtml;

  const tocNav = `
    <nav class="toc-box no-print" aria-label="On This Page">
      <span class="toc-box__title">On This Page (Quick Jump)</span>
      <ul class="toc-box__links">
        ${tocItems.map((t) => `<li><a href="#${t.id}">${escapeHtml(t.label)}</a></li>`).join("")}
      </ul>
    </nav>`;

  return tocNav + updatedHtml;
}

function renderQuickSearchBar(placeholder = "Filter tools & charts (e.g., 108 wideback, Queen, HST, SF101, Jelly Roll)...") {
  return `
    <div class="quick-search no-print">
      <input type="search" id="qmh-quick-search" class="quick-search__input" placeholder="${escapeHtml(placeholder)}" aria-label="Search calculators and charts">
      <span id="qmh-search-count" style="font-size:0.84rem;font-weight:600;color:var(--accent-terracotta);"></span>
    </div>`;
}

function renderFaqsHtml(faqs = []) {
  if (!faqs.length) return "";
  return `
    <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
    <div class="faq-list">
      ${faqs
        .map(
          (f) => `
        <div class="faq-item">
          <h3 class="faq-item__q">${escapeHtml(f.q)}</h3>
          <p class="faq-item__a">${escapeHtml(f.a)}</p>
        </div>`
        )
        .join("")}
    </div>`;
}

/* --------------------------------------------------------------------------
   1. Build Homepage (/)
   -------------------------------------------------------------------------- */
function buildHomePage() {
  const toolCards = ALL_CALCULATORS.map(
    (c) => `
      <a class="tool-card" href="/${c.slug}/">
        <div>
          <div class="tool-card__top">
            <span class="tool-card__tag">${escapeHtml(c.badge)}</span>
          </div>
          <h3 class="tool-card__title">${escapeHtml(c.shortTitle)}</h3>
          <p class="tool-card__desc">${escapeHtml(c.metaDescription)}</p>
        </div>
        <span class="tool-card__cta">Open Calculator &rarr;</span>
      </a>`
  ).join("");

  const guideCards = ALL_GUIDES.map(
    (g) => `
      <a class="tool-card" href="/guides/${g.slug}/">
        <div>
          <div class="tool-card__top">
            <span class="tool-card__tag">${escapeHtml(g.category)}</span>
            <span style="font-size:0.76rem;color:var(--ink-muted);">${escapeHtml(g.readTime)}</span>
          </div>
          <h3 class="tool-card__title">${escapeHtml(g.shortTitle)}</h3>
          <p class="tool-card__desc">${escapeHtml(g.metaDescription)}</p>
        </div>
        <span class="tool-card__cta">Read Chart &amp; Guide &rarr;</span>
      </a>`
  ).join("");

  const bodyHtml = `
    <section class="hero">
      <div class="container hero__grid">
        <div>
          <span class="hero__kicker">US Imperial Quilting Standards &bull; Fractions &amp; 1/8-Yard Steps</span>
          <h1>Precision Quilt Math Calculators, Cutting Diagrams &amp; Yardage Charts</h1>
          <p class="hero__lead">
            Stop second-guessing fabric requirements at the cutting counter. Compare vertical vs. horizontal backing seams, batch-cut 2, 4, and Magic 8-at-a-time Half-Square Triangles, convert Fat Quarters, and print clean tableside cutting plans.
          </p>
          <div class="hero__actions">
            <a class="btn btn--primary" href="/quilt-backing-calculator/">Calculate Quilt Backing</a>
            <a class="btn btn--chambray" href="/quilt-block-palette-planner/">Open Block &amp; Color Studio</a>
            <a class="btn btn--secondary" href="/guides/standard-quilt-sizes-chart/">US Bed Size Chart</a>
          </div>
          <div class="hero__standards">
            <span><strong>Fractional Inches:</strong> Type <code>80 1/2</code> or <code>3/8</code> directly</span>
            <span><strong>Wideback Ready:</strong> 40″, 42″ &amp; 108″ bolts</span>
            <span><strong>100% Free:</strong> Instant US Letter Print Sheets</span>
          </div>
        </div>
        <div class="hero__media">
          <img src="/assets/quilt-studio-hero.jpg" width="1280" height="720" alt="American quilting studio cutting table with terracotta and chambray cotton fat quarters, Sawtooth Star quilt block, acrylic inch ruler, and rotary cutter">
          <div class="hero__caption">
            <span>Standard 1/4″ Patchwork &amp; +4″/Side Longarm Margins</span>
            <span>Verified US Guild Formulas</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="calculators">
      <div class="container">
        <div class="section__head">
          <div>
            <h2>20 Free Interactive US Quilting Calculators &amp; Bed Planners</h2>
            <p class="section__sub">Every tool computes live as you type, draws an SVG cutting layout diagram, and lets you save yardage to your browser's Cutting List.</p>
          </div>
          <a class="btn btn--secondary btn--sm" href="/calculators/">View Full Directory</a>
        </div>
        ${renderQuickSearchBar("Instant search across all 44 calculators & charts (try: Queen, 108, Magic 8, SF101, Rag, Charm)...")}
        <div class="tool-grid">
          ${toolCards}
        </div>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container">
        <div class="section__head">
          <div>
            <h2>At-a-Glance US Quilt Yardage Master Cheat Sheet</h2>
            <p class="section__sub">Quick shop reference for 42-inch quilting cotton, seamless 108-inch wide backing (+4″ longarm margin per side), and 2.5-inch double-fold binding.</p>
          </div>
          <a class="btn btn--primary btn--sm" href="/guides/standard-quilt-sizes-chart/">Full Mattress &amp; Batting Chart &rarr;</a>
        </div>
        <div class="table-wrap" style="margin-bottom:0;">
          <table class="cheat-table">
            <thead>
              <tr>
                <th>US Quilt Size</th>
                <th>Typical Finished Top</th>
                <th>Min. Backing &amp; Batting (+8″)</th>
                <th>42″ WOF Backing</th>
                <th>108″ Wideback</th>
                <th>2.5″ Binding (42″ WOF)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><a href="/baby-crib-quilt-yardage-calculator/"><strong>Baby / Crib</strong></a></td><td>36″ × 52″</td><td>44″ × 60″</td><td>2 1/2 yd</td><td>1 3/8 yd</td><td>3/8 yd (5 strips)</td></tr>
              <tr><td><a href="/throw-quilt-yardage-calculator/"><strong>Couch Throw</strong></a></td><td>60″ × 72″</td><td>68″ × 80″</td><td>3 7/8 yd</td><td>2 yd</td><td>1/2 yd (7 strips)</td></tr>
              <tr><td><a href="/twin-quilt-yardage-calculator/"><strong>Twin</strong></a></td><td>68″ × 86″</td><td>76″ × 94″</td><td>5 1/4 yd</td><td>2 1/4 yd</td><td>5/8 yd (9 strips)</td></tr>
              <tr><td><a href="/quilt-backing-calculator/"><strong>Full / Double</strong></a></td><td>84″ × 90″</td><td>92″ × 98″</td><td>7 3/4 yd</td><td>2 5/8 yd</td><td>3/4 yd (10 strips)</td></tr>
              <tr><td><a href="/queen-quilt-yardage-calculator/"><strong>Queen</strong></a></td><td>90″ × 95″</td><td>98″ × 103″</td><td>8 1/4 yd</td><td>2 7/8 yd</td><td>3/4 yd (10 strips)</td></tr>
              <tr><td><a href="/king-quilt-yardage-calculator/"><strong>Eastern King</strong></a></td><td>108″ × 96″</td><td>116″ × 104″</td><td>8 3/4 yd</td><td>3 1/4 yd</td><td>7/8 yd (11 strips)</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section__head">
          <div>
            <h2>24 Printable Cutting Charts &amp; Step-by-Step Quilt Math Guides</h2>
            <p class="section__sub">Deep-dive reference tables for batch-cutting triangles, on-point setting triangles, T-shirt quilts, pre-cut bundles, and pricing custom quilts.</p>
          </div>
          <a class="btn btn--secondary btn--sm" href="/guides/">Browse All 24 Guides</a>
        </div>
        <div class="tool-grid">
          ${guideCards}
        </div>
      </div>
    </section>
  `;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": SITE_CONFIG.brandName,
      "url": `${SITE_CONFIG.siteUrl}/`,
      "description": SITE_CONFIG.tagline,
      "inLanguage": "en-US"
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": SITE_CONFIG.brandName,
      "url": `${SITE_CONFIG.siteUrl}/`,
      "email": SITE_CONFIG.contactEmail,
      "logo": `${SITE_CONFIG.siteUrl}/assets/favicon.svg`
    }
  ];

  writePage(
    "/",
    renderLayout({
      title: "Quilt Math Hub – 20 Free US Quilting Calculators & Printable Yardage Charts",
      description:
        "20 free US quilting calculators with live SVG cutting diagrams. Calculate Queen, King & Throw yardage, 42\" & 108\" backing, binding, HSTs, On-Point & T-shirt quilts.",
      canonicalPath: "/",
      schemas,
      bodyHtml
    })
  );
}

/* --------------------------------------------------------------------------
   2. Build Calculators Hub (/calculators/) & All 20 Calculator Pages
   -------------------------------------------------------------------------- */
function buildCalculatorPages() {
  const cards = ALL_CALCULATORS.map(
    (c) => `
      <a class="tool-card" href="/${c.slug}/">
        <div>
          <div class="tool-card__top"><span class="tool-card__tag">${escapeHtml(c.badge)}</span></div>
          <h2 class="tool-card__title">${escapeHtml(c.shortTitle)}</h2>
          <p class="tool-card__desc">${escapeHtml(c.metaDescription)}</p>
        </div>
        <span class="tool-card__cta">Launch Tool &rarr;</span>
      </a>`
  ).join("");

  writePage(
    "/calculators/",
    renderLayout({
      title: "All 20 Free Quilting Calculators & Bed Yardage Planners | Quilt Math Hub",
      description:
        "Browse all 20 free US imperial quilting calculators: Queen/King/Twin/Baby shopping lists, backing, binding, 2/4/8-at-a-time HSTs, On-Point triangles, T-Shirt & Rag quilts.",
      canonicalPath: "/calculators/",
      activeNav: "calculators",
      breadcrumbs: [
        { label: "Home", path: "/" },
        { label: "Quilting Calculators", path: "/calculators/" }
      ],
      bodyHtml: `
        <section class="section" style="padding-top:1rem;">
          <div class="container">
            <h1>All 20 US Quilting Calculators &amp; Bed Planners</h1>
            <p class="hero__lead">Select any calculator below to compute shop-ready 1/8-yard cuts, view live SVG seam and cutting layouts, and print clean tableside worksheets.</p>
            ${renderQuickSearchBar("Filter calculators (e.g., Queen, Backing, Bias, HST, Flying Geese, T-Shirt, Rag)...")}
            <div class="tool-grid">${cards}</div>
          </div>
        </section>`
    })
  );

  for (const calc of ALL_CALCULATORS) {
    const relCalcs = (calc.relatedCalculators || [])
      .map((slug) => CALC_MAP.get(slug))
      .filter(Boolean)
      .map((c) => `<li><a href="/${c.slug}/">${escapeHtml(c.shortTitle)}</a></li>`)
      .join("");

    const relGuides = (calc.relatedGuides || [])
      .map((slug) => GUIDE_MAP.get(slug))
      .filter(Boolean)
      .map((g) => `<li><a href="/guides/${g.slug}/">${escapeHtml(g.shortTitle)}</a></li>`)
      .join("");

    const pinUrl = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(`${SITE_CONFIG.siteUrl}/${calc.slug}/`)}&media=${encodeURIComponent(`${SITE_CONFIG.siteUrl}/assets/pins/${calc.slug}.png`)}&description=${encodeURIComponent(`${calc.seoTitle} — ${calc.metaDescription}`)}`;
    const enrichedArticle = injectHeadingIdsAndToc(calc.articleHtml, Boolean(calc.faqs && calc.faqs.length));

    const bodyHtml = `
      <div class="container">
        <div class="page-intro">
          <h1>${escapeHtml(calc.h1)}</h1>
          <p class="hero__lead" style="margin-bottom:0.5rem;">${escapeHtml(calc.lead)}</p>
          <div class="page-intro__meta">
            <span>Units: <strong>US Imperial (Inches &amp; 1/8-Yard Steps)</strong></span>
            <span>Formula Standard: <a href="/editorial-policy/">Verified 1/4″ Seam &amp; WOF Math</a></span>
          </div>
        </div>

        <section class="workbench" data-calc-engine="${escapeHtml(calc.engine)}" aria-label="${escapeHtml(calc.shortTitle)} Interactive Workbench">
          <div class="panel">
            <div class="panel__head">
              <h2 class="panel__title">1. Enter Your Measurements</h2>
              <span style="font-size:0.78rem;color:var(--ink-muted);">Updates automatically</span>
            </div>
            <div class="${calc.engine === "planner" ? "palette-swatches" : "preset-bar"} no-print" aria-label="Quick Size Presets">
              ${calc.presetsHtml}
            </div>
            <div class="form-grid">
              ${calc.inputsHtml}
            </div>
          </div>

          <div class="panel">
            <div class="panel__head">
              <h2 class="panel__title">2. Yardage &amp; Cutting Plan</h2>
              <span style="font-family:var(--font-mono);font-size:0.76rem;color:var(--accent-sage);font-weight:700;">1/8 YD SHOP ROUNDING</span>
            </div>

            <div class="result-hero" aria-live="polite">
              <div>
                <span class="result-hero__label" id="res-hero-label">Recommended Fabric to Buy</span>
                <div class="result-hero__value" id="res-hero-value">—</div>
                <div class="result-hero__sub" id="res-hero-sub">Calculating...</div>
              </div>
            </div>

            <div class="metrics-list" id="res-metrics"></div>

            <div class="diagram-stage">
              <div class="diagram-stage__title">
                <span id="res-diagram-title">Cutting &amp; Seam Blueprint</span>
                <span>SVG Scale Preview</span>
              </div>
              <div id="res-diagram-svg"></div>
            </div>

            <div class="cutting-steps">
              <div class="cutting-steps__title">Step-by-Step Rotary Cutting Plan</div>
              <ol id="res-steps"></ol>
            </div>

            <div class="result-actions no-print">
              <button type="button" class="btn btn--primary btn--sm" id="btn-save-project">Save to Cutting List</button>
              <button type="button" class="btn btn--secondary btn--sm" id="btn-print-sheet">Print / PDF Worksheet</button>
              <button type="button" class="btn btn--secondary btn--sm" id="btn-copy-summary">Copy Summary</button>
              <a class="btn btn--chambray btn--sm" href="${pinUrl}" target="_blank" rel="noopener noreferrer">Pin Cheat Sheet</a>
            </div>
            <div class="chain-links no-print" id="res-chains"></div>
          </div>
        </section>

        ${renderAdSlot("belowResultBanner")}

        <div class="content-layout">
          <article class="prose">
            ${enrichedArticle}
            ${renderAdSlot("inArticleMid")}
            ${renderFaqsHtml(calc.faqs)}
          </article>

          <aside class="sidebar no-print">
            <div class="sidebar-box">
              <h2 class="sidebar-box__title">Next Step Calculators</h2>
              <ul class="sidebar-links">${relCalcs}</ul>
            </div>
            <div class="sidebar-box">
              <h2 class="sidebar-box__title">Printable Cheat Sheets</h2>
              <ul class="sidebar-links">${relGuides}</ul>
            </div>
            ${renderAdSlot("stickySidebar")}
          </aside>
        </div>
      </div>`;

    const schemas = [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": calc.h1,
        "url": `${SITE_CONFIG.siteUrl}/${calc.slug}/`,
        "description": calc.metaDescription,
        "applicationCategory": "DesignApplication",
        "operatingSystem": "Any",
        "inLanguage": "en-US",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        }
      },
      buildFaqSchema(calc.faqs)
    ];

    writePage(
      `/${calc.slug}/`,
      renderLayout({
        title: calc.seoTitle,
        description: calc.metaDescription,
        canonicalPath: `/${calc.slug}/`,
        activeNav: calc.slug === "quilt-block-palette-planner" ? "planner" : "calculators",
        breadcrumbs: [
          { label: "Home", path: "/" },
          { label: "Calculators", path: "/calculators/" },
          { label: calc.shortTitle, path: `/${calc.slug}/` }
        ],
        schemas,
        bodyHtml
      })
    );
  }
}

/* --------------------------------------------------------------------------
   3. Build Guides Hub (/guides/) & All 24 Printable Guide Pages
   -------------------------------------------------------------------------- */
function buildGuidePages() {
  const cards = ALL_GUIDES.map(
    (g) => `
      <a class="tool-card" href="/guides/${g.slug}/">
        <div>
          <div class="tool-card__top">
            <span class="tool-card__tag">${escapeHtml(g.category)}</span>
            <span style="font-size:0.78rem;color:var(--ink-muted);">${escapeHtml(g.readTime)}</span>
          </div>
          <h2 class="tool-card__title">${escapeHtml(g.shortTitle)}</h2>
          <p class="tool-card__desc">${escapeHtml(g.metaDescription)}</p>
        </div>
        <span class="tool-card__cta">Open Printable Chart &rarr;</span>
      </a>`
  ).join("");

  writePage(
    "/guides/",
    renderLayout({
      title: "24 Printable Quilting Charts, Cheat Sheets & Quilt Math Guides | Quilt Math Hub",
      description:
        "24 free printable US quilting reference charts and step-by-step guides: Queen/King/Baby quilt sizes, 42\" vs 108\" backing, HST 2/4/8-at-a-time, Charm Packs & Layer Cakes.",
      canonicalPath: "/guides/",
      activeNav: "guides",
      breadcrumbs: [
        { label: "Home", path: "/" },
        { label: "Charts & Guides", path: "/guides/" }
      ],
      bodyHtml: `
        <section class="section" style="padding-top:1rem;">
          <div class="container">
            <h1>24 Printable US Quilting Charts &amp; Quilt Math Guides</h1>
            <p class="hero__lead">Every reference guide includes verified American cutting tables formatted for 1-click US Letter printing right from your browser.</p>
            ${renderQuickSearchBar("Filter charts & guides (e.g., Charm Pack, Layer Cake, Batting, Longarm, Scant 1/4)...")}
            <div class="tool-grid">${cards}</div>
          </div>
        </section>`
    })
  );

  for (const guide of ALL_GUIDES) {
    const relCalcs = (guide.relatedCalculators || [])
      .map((slug) => CALC_MAP.get(slug))
      .filter(Boolean)
      .map((c) => `<li><a href="/${c.slug}/">${escapeHtml(c.shortTitle)}</a></li>`)
      .join("");

    const otherGuides = ALL_GUIDES.filter((g) => g.slug !== guide.slug)
      .slice(0, 6)
      .map((g) => `<li><a href="/guides/${g.slug}/">${escapeHtml(g.shortTitle)}</a></li>`)
      .join("");

    const enrichedGuideHtml = injectHeadingIdsAndToc(guide.contentHtml, Boolean(guide.faqs && guide.faqs.length));

    const bodyHtml = `
      <div class="container">
        <div class="page-intro">
          <h1>${escapeHtml(guide.h1)}</h1>
          <p class="hero__lead" style="margin-bottom:0.65rem;">${escapeHtml(guide.lead)}</p>
          <div class="page-intro__meta">
            <span>Category: <strong>${escapeHtml(guide.category)}</strong></span>
            <span>Reading Time: <strong>${escapeHtml(guide.readTime)}</strong></span>
            <span>Verified: <strong>${SITE_CONFIG.lastUpdatedDate}</strong></span>
          </div>
        </div>

        <div class="content-layout">
          <article class="prose">
            <div class="result-hero no-print" style="margin-bottom:1.6rem;">
              <div>
                <span class="result-hero__label">Need Custom Dimensions Calculated Instantly?</span>
                <div style="font-weight:700;color:var(--ink-primary);margin-top:0.2rem;">${escapeHtml(guide.primaryCalcLabel)}</div>
              </div>
              <a class="btn btn--primary btn--sm" href="/${guide.primaryCalcSlug}/">Open Calculator &rarr;</a>
            </div>

            ${enrichedGuideHtml}
            ${renderAdSlot("inArticleMid")}
            ${renderFaqsHtml(guide.faqs)}

            <div class="panel no-print" style="margin-top:2rem;background:var(--bg-paper);">
              <h3>Print This Chart or Run Your Exact Measurements</h3>
              <p style="margin-bottom:0.9rem;">Press <strong>Ctrl+P</strong> (or <strong>Cmd+P</strong> on Mac/iPad) to print a clean ad-free reference copy for your sewing room binder, or jump straight into the matching calculator:</p>
              <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
                <a class="btn btn--primary btn--sm" href="/${guide.primaryCalcSlug}/">${escapeHtml(guide.primaryCalcLabel)}</a>
                <button class="btn btn--secondary btn--sm" type="button" onclick="window.print()">Print Reference Sheet</button>
              </div>
            </div>
          </article>

          <aside class="sidebar no-print">
            <div class="sidebar-box">
              <h2 class="sidebar-box__title">Matching Calculators</h2>
              <ul class="sidebar-links">${relCalcs}</ul>
            </div>
            <div class="sidebar-box">
              <h2 class="sidebar-box__title">More Printable Charts</h2>
              <ul class="sidebar-links">${otherGuides}</ul>
            </div>
            ${renderAdSlot("stickySidebar")}
          </aside>
        </div>
      </div>`;

    const schemas = [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": guide.h1,
        "description": guide.metaDescription,
        "url": `${SITE_CONFIG.siteUrl}/guides/${guide.slug}/`,
        "datePublished": SITE_CONFIG.lastUpdatedDate,
        "dateModified": SITE_CONFIG.lastUpdatedDate,
        "inLanguage": "en-US",
        "author": {
          "@type": "Organization",
          "name": SITE_CONFIG.brandName,
          "url": `${SITE_CONFIG.siteUrl}/`
        },
        "publisher": {
          "@type": "Organization",
          "name": SITE_CONFIG.brandName,
          "logo": {
            "@type": "ImageObject",
            "url": `${SITE_CONFIG.siteUrl}/assets/favicon.svg`
          }
        }
      },
      buildFaqSchema(guide.faqs)
    ];

    writePage(
      `/guides/${guide.slug}/`,
      renderLayout({
        title: guide.seoTitle,
        description: guide.metaDescription,
        canonicalPath: `/guides/${guide.slug}/`,
        ogType: "article",
        activeNav: "guides",
        breadcrumbs: [
          { label: "Home", path: "/" },
          { label: "Charts & Guides", path: "/guides/" },
          { label: guide.shortTitle, path: `/guides/${guide.slug}/` }
        ],
        schemas,
        bodyHtml
      })
    );
  }
}

/* --------------------------------------------------------------------------
   4. Build Saved Cutting List, 5 Legal Pages & 404.html
   -------------------------------------------------------------------------- */
function buildUtilityAndLegalPages() {
  // Saved Cutting List (noindex so personal utility page doesn't dilute SEO crawl budget)
  writePage(
    "/saved-projects/",
    renderLayout({
      title: "My Saved Cutting & Yardage Shopping List | Quilt Math Hub",
      description: "View and print your saved quilt yardage and rotary cutting list stored privately in your browser.",
      canonicalPath: "/saved-projects/",
      noindex: true,
      activeNav: "saved",
      breadcrumbs: [
        { label: "Home", path: "/" },
        { label: "My Cutting List", path: "/saved-projects/" }
      ],
      bodyHtml: `
        <section class="section" style="padding-top:0.8rem;">
          <div class="container">
            <h1>My Saved Cutting &amp; Shopping List</h1>
            <p class="hero__lead">Your saved calculations stay stored privately in this browser—ready to print or pull up on your phone at the fabric counter.</p>
            <div id="saved-list-container"></div>
          </div>
        </section>`
    })
  );

  for (const page of LEGAL_PAGES) {
    writePage(
      `/${page.slug}/`,
      renderLayout({
        title: page.seoTitle,
        description: page.metaDescription,
        canonicalPath: `/${page.slug}/`,
        activeNav: page.activeNav || "",
        breadcrumbs: [
          { label: "Home", path: "/" },
          { label: page.h1, path: `/${page.slug}/` }
        ],
        bodyHtml: `
          <div class="container" style="padding-top:1rem;padding-bottom:3rem;">
            <article class="prose" style="max-width:860px;">
              <h1>${escapeHtml(page.h1)}</h1>
              ${page.contentHtml}
            </article>
          </div>`
      })
    );
  }

  writePage(
    "/404.html",
    renderLayout({
      title: "Page Not Found (404) | Quilt Math Hub",
      description: "We couldn't find that quilting calculator or chart. Jump directly to our most popular US yardage tools below.",
      canonicalPath: "/404.html",
      noindex: true,
      bodyHtml: `
        <section class="section">
          <div class="container">
            <div class="panel" style="max-width:720px;margin:0 auto;text-align:center;padding:2.5rem 1.75rem;">
              <h1>That Seam Came Undone (404)</h1>
              <p>We could not find the page you requested. Pick one of our core US quilting calculators below to get right back to your cutting table:</p>
              <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem;margin-top:1.25rem;">
                <a class="btn btn--primary" href="/quilt-backing-calculator/">Quilt Backing Calculator</a>
                <a class="btn btn--chambray" href="/hst-calculator/">HST Triangle Calculator</a>
                <a class="btn btn--secondary" href="/guides/standard-quilt-sizes-chart/">US Quilt Sizes Chart</a>
              </div>
            </div>
          </div>
        </section>`
    })
  );

  // Complete A-Z HTML Index Hub (1-click Googlebot crawl discovery to all 44 tools & charts)
  const sortedCalcs = [...ALL_CALCULATORS].sort((a, b) => a.shortTitle.localeCompare(b.shortTitle));
  const sortedGuides = [...ALL_GUIDES].sort((a, b) => a.shortTitle.localeCompare(b.shortTitle));
  writePage(
    "/quilt-math-index/",
    renderLayout({
      title: "Complete A–Z Index of US Quilting Calculators & Printable Charts | Quilt Math Hub",
      description:
        "One-page master directory of all 20 US imperial quilting calculators, whole-quilt bed shopping lists, and 24 printable cutting & yardage reference charts.",
      canonicalPath: "/quilt-math-index/",
      breadcrumbs: [
        { label: "Home", path: "/" },
        { label: "Complete A–Z Index", path: "/quilt-math-index/" }
      ],
      bodyHtml: `
        <div class="container" style="padding-top:1rem;padding-bottom:3.5rem;">
          <article class="prose">
            <h1>Complete A–Z Index of Quilting Calculators &amp; Reference Charts</h1>
            <p>Bookmark this one-glance sewing room directory to jump straight to any of our 20 interactive US yardage calculators or 24 printable reference tables.</p>
            <h2>20 Interactive US Quilting Calculators &amp; Bed Planners</h2>
            <ul>
              ${sortedCalcs.map((c) => `<li><a href="/${c.slug}/"><strong>${escapeHtml(c.shortTitle)}</strong></a> — ${escapeHtml(c.metaDescription)}</li>`).join("")}
            </ul>
            <h2>24 Printable Cutting Charts &amp; Quilt Math Guides</h2>
            <ul>
              ${sortedGuides.map((g) => `<li><a href="/guides/${g.slug}/"><strong>${escapeHtml(g.shortTitle)}</strong></a> — ${escapeHtml(g.metaDescription)}</li>`).join("")}
            </ul>
          </article>
        </div>`
    })
  );
}

/* --------------------------------------------------------------------------
   5. Build sitemap.xml, feed.xml (RSS 2.0), robots.txt & ads.txt
   -------------------------------------------------------------------------- */
function buildTechnicalFiles() {
  const indexablePaths = [
    { path: "/", priority: "1.0", changefreq: "weekly" },
    { path: "/calculators/", priority: "0.9", changefreq: "weekly" },
    ...ALL_CALCULATORS.map((c) => ({ path: `/${c.slug}/`, priority: "0.9", changefreq: "weekly" })),
    { path: "/guides/", priority: "0.8", changefreq: "weekly" },
    ...ALL_GUIDES.map((g) => ({ path: `/guides/${g.slug}/`, priority: "0.8", changefreq: "monthly" })),
    { path: "/quilt-math-index/", priority: "0.7", changefreq: "weekly" },
    ...LEGAL_PAGES.map((p) => ({ path: `/${p.slug}/`, priority: "0.5", changefreq: "yearly" }))
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexablePaths
  .map(
    (u) => `  <url>
    <loc>${SITE_CONFIG.siteUrl}${u.path}</loc>
    <lastmod>${SITE_CONFIG.lastUpdatedDate}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), sitemapXml, "utf8");

  // RSS 2.0 Feed (/feed.xml) with 1000x1500 PNG enclosures for Search Engine & Pinterest Auto-Publish
  const rssItems = [
    ...ALL_CALCULATORS.map((c) => ({
      title: c.seoTitle,
      link: `${SITE_CONFIG.siteUrl}/${c.slug}/`,
      desc: c.metaDescription,
      pinFile: `${c.slug}.png`
    })),
    ...ALL_GUIDES.map((g) => ({
      title: g.seoTitle,
      link: `${SITE_CONFIG.siteUrl}/guides/${g.slug}/`,
      desc: g.metaDescription,
      pinFile: `${g.slug}.png`
    }))
  ];

  const pubRfc822 = "Sat, 26 Dec 2026 12:00:00 GMT";
  const feedXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeHtml(SITE_CONFIG.brandName)} – US Quilting Calculators &amp; Yardage Charts</title>
    <link>${SITE_CONFIG.siteUrl}/</link>
    <description>${escapeHtml(SITE_CONFIG.tagline)}</description>
    <language>en-us</language>
    <lastBuildDate>${pubRfc822}</lastBuildDate>
    <atom:link href="${SITE_CONFIG.siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>
${rssItems
  .map((item) => {
    const pinDisk = path.join(DIST_DIR, "assets", "pins", item.pinFile);
    const mediaUrl = fs.existsSync(pinDisk)
      ? `${SITE_CONFIG.siteUrl}/assets/pins/${item.pinFile}`
      : `${SITE_CONFIG.siteUrl}/assets/quilt-studio-hero.jpg`;
    const mimeType = mediaUrl.endsWith(".png") ? "image/png" : "image/jpeg";
    return `    <item>
      <title>${escapeHtml(item.title)}</title>
      <link>${escapeHtml(item.link)}</link>
      <guid isPermaLink="true">${escapeHtml(item.link)}</guid>
      <pubDate>${pubRfc822}</pubDate>
      <description>${escapeHtml(item.desc)}</description>
      <enclosure url="${escapeHtml(mediaUrl)}" length="120000" type="${mimeType}"/>
    </item>`;
  })
  .join("\n")}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(DIST_DIR, "feed.xml"), feedXml, "utf8");

  const robotsTxt = `User-agent: *
Allow: /
Disallow: /saved-projects/

Sitemap: ${SITE_CONFIG.siteUrl}/sitemap.xml
`;
  fs.writeFileSync(path.join(DIST_DIR, "robots.txt"), robotsTxt, "utf8");

  // ads.txt: Official Google AdSense Authorized Digital Sellers record
  const pubDigits = SITE_CONFIG.adsensePublisherId.replace(/^ca-/, "");
  const adsTxt = SITE_CONFIG.adsensePublisherId.endsWith("0000000000")
    ? `# Quilt Math Hub (quiltmathhub.com) Authorized Digital Sellers (ads.txt)\n# Replace pub-0000000000000000 in src/config.mjs with your live Google AdSense Publisher ID:\ngoogle.com, ${pubDigits}, DIRECT, f08c47fec0942fa0\n`
    : `google.com, ${pubDigits}, DIRECT, f08c47fec0942fa0\n`;
  fs.writeFileSync(path.join(DIST_DIR, "ads.txt"), adsTxt, "utf8");

  // CNAME & .nojekyll for custom domain static hosting (GitHub Pages / Fastly CDN)
  const domainHost = SITE_CONFIG.siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  fs.writeFileSync(path.join(DIST_DIR, "CNAME"), `${domainHost}\n`, "utf8");
  fs.writeFileSync(path.join(DIST_DIR, ".nojekyll"), "", "utf8");

  return indexablePaths.length;
}

/* --------------------------------------------------------------------------
   6. Automated SEO & Link Integrity Validator
   -------------------------------------------------------------------------- */
function validateBuild() {
  const htmlFiles = [];
  function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else if (e.name.endsWith(".html")) htmlFiles.push(full);
    }
  }
  walk(DIST_DIR);

  const titles = new Set();
  const descriptions = new Set();
  let totalWords = 0;
  const errors = [];

  for (const file of htmlFiles) {
    const rel = path.relative(DIST_DIR, file);
    const html = fs.readFileSync(file, "utf8");

    const titleMatch = html.match(/<title>([^<]+)<\/title>/);
    const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
    const h1Matches = html.match(/<h1[\s>]/g) || [];
    const emptyH2 = html.match(/<h2[^>]*>\s*<\/h2>/g) || [];

    if (!titleMatch) errors.push(`${rel}: Missing <title>`);
    else if (titles.has(titleMatch[1])) errors.push(`${rel}: Duplicate <title> "${titleMatch[1]}"`);
    else titles.add(titleMatch[1]);

    if (!descMatch) errors.push(`${rel}: Missing <meta description>`);
    else if (descriptions.has(descMatch[1])) errors.push(`${rel}: Duplicate <meta description>`);
    else descriptions.add(descMatch[1]);

    if (h1Matches.length !== 1) errors.push(`${rel}: Expected exactly 1 <h1>, found ${h1Matches.length}`);
    if (emptyH2.length > 0) errors.push(`${rel}: Found ${emptyH2.length} empty <h2> tag(s)!`);

    // Check internal href="/..." links
    const linkRe = /href="(\/[^"#?]*)/g;
    let m;
    while ((m = linkRe.exec(html)) !== null) {
      const href = m[1];
      if (href === "/") continue;
      const clean = href.replace(/^\//, "");
      const asFile = path.join(DIST_DIR, clean);
      const asDirIndex = path.join(DIST_DIR, clean, "index.html");
      if (!fs.existsSync(asFile) && !fs.existsSync(asDirIndex)) {
        errors.push(`${rel}: Broken internal link -> ${href}`);
      }
    }

    // Count visible text words inside <main>
    const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
    if (mainMatch) {
      const stripped = mainMatch[1]
        .replace(/<script[\s\S]*?<\/script>/g, " ")
        .replace(/<svg[\s\S]*?<\/svg>/g, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      const wc = stripped ? stripped.split(" ").length : 0;
      totalWords += wc;
    }
  }

  if (errors.length) {
    console.error("SEO Build Validation Errors:\n - " + errors.join("\n - "));
    process.exit(1);
  }

  return { pageCount: htmlFiles.length, totalWords };
}

/* --------------------------------------------------------------------------
   Execute Build
   -------------------------------------------------------------------------- */
fs.rmSync(DIST_DIR, { recursive: true, force: true });
ensureDir(DIST_DIR);
copyDirRecursive(ASSETS_SRC, ASSETS_DEST);

buildHomePage();
buildCalculatorPages();
buildGuidePages();
buildUtilityAndLegalPages();
const sitemapCount = buildTechnicalFiles();
const stats = validateBuild();

const DOCS_DIR = path.join(__dirname, "docs");
fs.rmSync(DOCS_DIR, { recursive: true, force: true });
copyDirRecursive(DIST_DIR, DOCS_DIR);

console.log(`✅ Built Quilt Math Hub (${SITE_CONFIG.siteUrl})`);
console.log(`   • Static HTML Pages : ${stats.pageCount}`);
console.log(`   • Sitemap.xml URLs  : ${sitemapCount}`);
console.log(`   • Total Indexed Copy: ~${stats.totalWords.toLocaleString("en-US")} words`);
console.log(`   • SEO Quality Gate  : 0 broken links, 0 duplicate titles, 0 empty headings`);
