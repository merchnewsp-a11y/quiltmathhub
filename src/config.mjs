/**
 * Central Configuration for Quilt Math Hub (https://quiltmathhub.com)
 * Change `siteUrl`, `adsensePublisherId`, or `enableLiveAdSlots` here and run `npm run build`
 * to regenerate every canonical tag, JSON-LD schema, sitemap.xml, robots.txt, and ads.txt.
 */
export const SITE_CONFIG = {
  brandName: "Quilt Math Hub",
  tagline: "Precision US Quilting Calculators, SVG Cutting Diagrams & Printable Yardage Charts",
  siteUrl: "https://quiltmathhub.com",
  contactEmail: "hello@quiltmathhub.com",
  editorialLocation: "United States Imperial Quilting Standard (Inches & Yards)",
  lastUpdatedDate: "2026-12-25",
  foundedYear: 2026,

  // Google AdSense & Analytics Configuration
  // Keep enableLiveAdSlots = false while submitting domain for AdSense "Add Site" review,
  // then switch to true once Google marks quiltmathhub.com as "Ready".
  adsensePublisherId: "ca-pub-1094716319421235",
  enableAdsenseVerificationScript: true,
  enableLiveAdSlots: false,
  adsenseSlots: {
    belowResultBanner: "1000000001",
    inArticleMid: "1000000002",
    stickySidebar: "1000000003"
  },
  ga4MeasurementId: "",
  googleSiteVerification: "s7vzUx-G_CGfCdK9vXak1WtxmHSZ7tVqCIuJ9tBk5Nk",
  pinterestDomainVerify: "3407370f2650038c2f5bc21897ea6d99",

  navCalculators: [
    { slug: "quilt-backing-calculator", shortTitle: "Quilt Backing & Batting", badge: "Most Popular" },
    { slug: "quilt-binding-calculator", shortTitle: "Straight & Bias Binding", badge: "2.25\" & 2.5\"" },
    { slug: "hst-calculator", shortTitle: "HST & QST Triangles", badge: "2, 4 & 8-at-a-Time" },
    { slug: "quilt-border-sashing-calculator", shortTitle: "Borders, Sashing & Cornerstones", badge: "Butted & Mitered" },
    { slug: "quilt-size-block-calculator", shortTitle: "Block-to-Bed Size & Drop", badge: "Crib to Cal King" },
    { slug: "precut-yardage-converter", shortTitle: "Pre-Cut & Fat Quarter Converter", badge: "FQ / Jelly / Charm" },
    { slug: "fabric-cutting-calculator", shortTitle: "Piece Yield & Strip Cutting", badge: "Waste Optimizer" },
    { slug: "flying-geese-calculator", shortTitle: "No-Waste Flying Geese", badge: "4-at-a-Time" },
    { slug: "quilt-pricing-cost-calculator", shortTitle: "Quilt Cost & Longarm Pricing", badge: "Etsy & Custom" },
    { slug: "quilt-block-palette-planner", shortTitle: "Interactive Block & Color Planner", badge: "Visual Studio" },
    { slug: "on-point-quilt-calculator", shortTitle: "On-Point & Setting Triangles", badge: "Diagonal Set" },
    { slug: "t-shirt-quilt-calculator", shortTitle: "T-Shirt Quilt & SF101 Stabilizer", badge: "Memory Quilts" },
    { slug: "rag-quilt-calculator", shortTitle: "Flannel Rag Quilt & Fringe", badge: "3-Layer Math" },
    { slug: "hexagon-quilt-calculator", shortTitle: "Hexagon & EPP Yardage", badge: "Honeycomb" },
    { slug: "log-cabin-quilt-calculator", shortTitle: "Log Cabin Strip & Log Lengths", badge: "Jelly Roll Ready" },
    { slug: "queen-quilt-yardage-calculator", shortTitle: "Queen Quilt Complete Yardage", badge: "Full Shopping List" },
    { slug: "king-quilt-yardage-calculator", shortTitle: "King & Cal King Quilt Yardage", badge: "Full Shopping List" },
    { slug: "twin-quilt-yardage-calculator", shortTitle: "Twin & Dorm XL Quilt Yardage", badge: "Full Shopping List" },
    { slug: "throw-quilt-yardage-calculator", shortTitle: "Throw & Lap Quilt Yardage", badge: "Full Shopping List" },
    { slug: "baby-crib-quilt-yardage-calculator", shortTitle: "Baby & Crib Quilt Yardage", badge: "Full Shopping List" }
  ]
};
