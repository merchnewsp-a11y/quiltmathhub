import { SITE_CONFIG } from "../config.mjs";

export const LEGAL_PAGES = [
  {
    slug: "about",
    activeNav: "about",
    h1: "About Quilt Math Hub",
    seoTitle: "About Quilt Math Hub – Precision US Quilting Yardage Standards",
    metaDescription:
      "Learn how Quilt Math Hub builds and tests free US imperial quilting calculators, SVG cutting diagrams, and printable yardage charts for home and longarm quilters.",
    contentHtml: `
      <p>
        <strong>Quilt Math Hub</strong> (<a href="${SITE_CONFIG.siteUrl}">${SITE_CONFIG.siteUrl.replace("https://", "")}</a>) was built for one clear purpose: taking the fraction anxiety out of American patchwork so makers spend less time second-guessing yardage at the cutting counter and more time sewing accurate blocks.
      </p>
      <h2>Built Exclusively for US Imperial Quilting Standards</h2>
      <p>
        Generic online unit converters treat fabric like liquid paint—ignoring usable Width of Fabric (WOF) after selvage removal, 45-degree diagonal binding joins, directional print orientation, and the 4-inch perimeter margins required by professional longarm frames. Every calculator and printable reference chart on Quilt Math Hub is engineered around real American quilt shop standards:
      </p>
      <ul>
        <li><strong>Fractional Inch Inputs:</strong> Enter real ruler measurements such as <code>80 1/2</code>, <code>3 7/8</code>, or <code>2 1/4</code> directly without converting to decimals first.</li>
        <li><strong>Shop-Ready 1/8-Yard Rounding:</strong> Yardage recommendations always round UP to the next 1/8 yard (4.5 inches)—matching the minimum cutting increment used by independent US quilt shops and online fabric retailers.</li>
        <li><strong>Trim-Friendly Triangle &amp; Geese Math:</strong> Both our <a href="/hst-calculator/">Half-Square Triangle Calculator</a> and <a href="/flying-geese-calculator/">Flying Geese Calculator</a> let you toggle between textbook eighth-inch geometry and stress-free oversized trim-down cuts so star points stay razor sharp.</li>
        <li><strong>Zero Sign-Up Printable Worksheets:</strong> Every tool formats cleanly onto standard US Letter (8.5″ × 11″) paper when printed, and your <a href="/saved-projects/">Saved Cutting List</a> stays privately stored in your own browser.</li>
      </ul>
      <h2>Who Uses Quilt Math Hub?</h2>
      <p>
        Our tools are designed with generous 18-pixel typography and high-contrast visuals for easy tableside reading on iPads, tablets, laptops, and phones—serving beginner quilters tackling their first Nine-Patch throw, guild charity-quilt coordinators ordering bulk backing bolts, and professional longarm studios double-checking client intake measurements.
      </p>
      <p>
        Have a suggestion for a new block calculator or spotted a specialty ruler chart you would love to see added? Reach our editorial desk anytime at <a href="mailto:${SITE_CONFIG.contactEmail}">${SITE_CONFIG.contactEmail}</a> or visit our <a href="/contact/">Contact page</a>.
      </p>
    `
  },
  {
    slug: "editorial-policy",
    activeNav: "about",
    h1: "Formula Verification & Editorial Policy",
    seoTitle: "Formula Verification & Editorial Policy | Quilt Math Hub",
    metaDescription:
      "Review the exact seam-allowance, usable Width-of-Fabric (WOF), pre-wash shrinkage, and rounding assumptions behind every Quilt Math Hub calculator.",
    contentHtml: `
      <p>
        Cutting into $13-per-yard designer cotton or a $65 piece of 108-inch wide backing requires complete confidence in the math behind a calculator. Below are the exact mathematical assumptions, safety margins, and testing procedures governing every tool published on <strong>${SITE_CONFIG.brandName}</strong>.
      </p>
      <h2>1. Standard Seam Allowance Assumptions</h2>
      <ul>
        <li><strong>Patchwork Blocks, Borders &amp; Sashing:</strong> All unfinished block, border, and sashing cut widths add <strong>1/2 inch</strong> (two 1/4-inch seam allowances) to the finished dimension.</li>
        <li><strong>Quilt Backing Seams:</strong> Backing panels default to a sturdier <strong>1/2-inch seam allowance</strong> (consuming 1.0 inch of usable width per joined edge) to withstand longarm roller tension without pulling apart.</li>
        <li><strong>Binding Strip Joins:</strong> Straight-grain binding strips are joined with <strong>45-degree diagonal miter seams</strong>, subtracting one full strip width (e.g., 2.5 inches) from each WOF strip's usable length, plus a 12-inch default allowance for four mitered quilt corners and the final diagonal tail closure.</li>
      </ul>
      <h2>2. Width of Fabric (WOF) &amp; Pre-Wash Shrinkage</h2>
      <p>
        While American quilting cotton bolts typically measure 43″ to 44″ edge-to-edge on the cardboard tube, printed selvages consume 0.5″ to 0.75″ on each side. Our calculators default to <strong>42 inches of usable unwashed WOF</strong> (and let you switch to <strong>40 inches</strong> if you pre-wash yardage in warm water prior to cutting, or <strong>106 inches</strong> for trimmed 108-inch widebacks).
      </p>
      <h2>3. Three-Stage Formula Audit Process</h2>
      <ol>
        <li><strong>Algebraic Verification:</strong> Every formula is cross-checked against standard American Quilter's Society (AQS) and modern quilt guild reference equations.</li>
        <li><strong>Edge-Case Boundary Testing:</strong> We test boundary dimensions (such as a 42-inch backing width landing right on the WOF threshold, or odd HST quantities like 25 units) to guarantee ceiling functions never under-order by a fraction of a strip.</li>
        <li><strong>Rotary Cutting Mat Check:</strong> Cutting diagrams and step checklists are verified against real acrylic ruler increments (whole, 1/2″, 1/4″, and 1/8″ markings—never awkward decimal inches like <code>4.87″</code>).</li>
      </ol>
      <h2>Corrections &amp; Updates</h2>
      <p>
        If you ever encounter a calculation edge case you would like our team to inspect, email the exact input dimensions to <a href="mailto:${SITE_CONFIG.contactEmail}">${SITE_CONFIG.contactEmail}</a>. Verified formula improvements are deployed site-wide within 48 hours.
      </p>
    `
  },
  {
    slug: "contact",
    activeNav: "",
    h1: "Contact Quilt Math Hub",
    seoTitle: "Contact Us – Pattern Math Questions & Feedback | Quilt Math Hub",
    metaDescription:
      "Get in touch with the Quilt Math Hub team for calculator feedback, quilt guild resource requests, advertising inquiries, or formula verification.",
    contentHtml: `
      <p>
        We love hearing from home quilters, quilt shop owners, guild newsletter editors, and longarm studios across the United States. Whether you want to request a new block calculator, report a browser display quirk, or ask permission to link our printable charts on your guild's resource page, reach out anytime.
      </p>
      <ul>
        <li><strong>General &amp; Editorial Inquiries:</strong> <a href="mailto:${SITE_CONFIG.contactEmail}">${SITE_CONFIG.contactEmail}</a></li>
        <li><strong>Typical Response Time:</strong> Within 1–2 business days (Monday–Friday, US Eastern Time).</li>
        <li><strong>Quilt Guild Sharing Permission:</strong> Non-profit quilt guilds, 4-H sewing clubs, and charity quilt groups are always welcome to bookmark, link to, and print individual Cutting Worksheets for classroom use at no charge.</li>
      </ul>

      <h2>Send a Quick Message</h2>
      <form id="qmh-contact-form" class="panel" style="margin-top:1.25rem;">
        <div class="form-grid">
          <div class="field">
            <label class="field__label" for="cf-name">Your Name</label>
            <input class="field__input" id="cf-name" type="text" placeholder="Jane Doe" required>
          </div>
          <div class="field">
            <label class="field__label" for="cf-topic">Topic</label>
            <select class="field__select" id="cf-topic">
              <option value="Calculator Feedback or Feature Request">Calculator Suggestion / Feature Request</option>
              <option value="Quilt Math Verification Question">Quilt Math Verification Question</option>
              <option value="Quilt Guild Resource Link">Quilt Guild / Classroom Resource</option>
              <option value="Advertising or Privacy Inquiry">Advertising / Privacy Inquiry</option>
            </select>
          </div>
          <div class="field field--full">
            <label class="field__label" for="cf-message">Message or Quilt Dimensions</label>
            <textarea class="field__input" id="cf-message" rows="4" style="font-family:var(--font-sans);min-height:110px;" placeholder="Share your question, block size, or tool idea..." required></textarea>
          </div>
        </div>
        <div style="margin-top:1rem;">
          <button type="submit" class="btn btn--primary">Compose Email to ${SITE_CONFIG.contactEmail}</button>
        </div>
      </form>
    `
  },
  {
    slug: "privacy-policy",
    activeNav: "",
    h1: "Privacy Policy (Including US CCPA & Cookie Disclosures)",
    seoTitle: "Privacy Policy – Cookies, AdSense & CCPA Rights | Quilt Math Hub",
    metaDescription:
      "Read Quilt Math Hub's Privacy Policy covering browser localStorage, Google AdSense advertising cookies, Google Analytics, and US CCPA/GDPR privacy rights.",
    contentHtml: `
      <p><em>Last Updated: ${SITE_CONFIG.lastUpdatedDate}</em></p>
      <p>
        <strong>${SITE_CONFIG.brandName}</strong> ("we," "our," or "us") operates <a href="${SITE_CONFIG.siteUrl}">${SITE_CONFIG.siteUrl}</a>. We respect your privacy and designed our calculators so you can compute fabric yardage, preview quilt layouts, and print cutting worksheets <strong>without creating an account or submitting personal contact information</strong>.
      </p>

      <h2>1. Information Stored Locally on Your Device</h2>
      <p>
        When you click <strong>"Save to Cutting List"</strong> on any calculator, your selected dimensions and yardage summary are saved exclusively inside your own web browser's <code>localStorage</code> on your device. This cutting list data is never transmitted to our servers and can be cleared with a single click on the <a href="/saved-projects/">Cutting List</a> page or through your browser settings.
      </p>

      <h2>2. Google AdSense &amp; Third-Party Advertising Cookies</h2>
      <p>
        To keep our calculators and printable charts 100% free for the quilting community, we may display advertisements served by <strong>Google AdSense</strong> and certified third-party advertising partners:
      </p>
      <ul>
        <li>Third-party vendors, including Google, use cookies (such as the DoubleClick DART cookie) to serve ads based on a user's prior visits to this website or other websites on the internet.</li>
        <li>Google's use of advertising cookies enables it and its partners to serve relevant ads to users based on their visit to ${SITE_CONFIG.brandName} and/or other sites across the web.</li>
        <li><strong>How to Opt Out of Personalized Advertising:</strong> Users in the United States and worldwide may opt out of personalized advertising at any time by visiting <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">Google Ads Settings (adssettings.google.com)</a>. You may also opt out of participating third-party vendor cookies for personalized advertising by visiting <a href="https://optout.aboutads.info" rel="noopener noreferrer" target="_blank">www.aboutads.info</a>.</li>
      </ul>
      <p>
        Learn more about how Google manages data in advertising products at <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer" target="_blank">How Google uses information from sites or apps that use our services</a>.
      </p>

      <h2>3. Analytics &amp; Standard Server Log Files</h2>
      <p>
        Like nearly all websites, our content delivery network (CDN) and analytics tools (such as Google Analytics 4, when enabled) collect non-identifying aggregate technical logs including browser type, device screen category (desktop, tablet, mobile), referring URL, rough geographic region, and pages visited so we know which calculators and size charts are most helpful to visitors.
      </p>

      <h2>4. United States State Privacy Rights (CCPA / CPRA – California, Virginia, Colorado &amp; Other States)</h2>
      <p>
        Under the California Consumer Privacy Act (CCPA), as amended by the California Privacy Rights Act (CPRA), and similar US state privacy statutes, US residents have the right to:
      </p>
      <ul>
        <li>Know what categories of personal data are collected or shared with advertising/analytics service providers;</li>
        <li>Opt out of the "sale" or "sharing" of cross-context behavioral advertising identifiers via Google Ads Settings or Global Privacy Control (GPC) browser signals;</li>
        <li>Request deletion of any personal correspondence sent directly to us via email, without discrimination in service access.</li>
      </ul>

      <h2>5. European Economic Area (EEA) &amp; UK Visitors (GDPR)</h2>
      <p>
        Visitors accessing ${SITE_CONFIG.brandName} from the EEA, UK, or Switzerland will be presented with a Google-certified Consent Management Platform (CMP) prompt where required before personalized advertising cookies are set.
      </p>

      <h2>6. Children's Privacy (COPPA)</h2>
      <p>
        Our website is a general-audience craft reference resource and does not knowingly collect personal information from children under 13 years of age.
      </p>

      <h2>7. Contact Us Regarding Privacy</h2>
      <p>
        For any privacy-related questions or requests, contact us at <a href="mailto:${SITE_CONFIG.contactEmail}">${SITE_CONFIG.contactEmail}</a>.
      </p>
    `
  },
  {
    slug: "terms-of-service",
    activeNav: "",
    h1: "Terms of Service & Cutting Disclaimer",
    seoTitle: "Terms of Service & Yardage Disclaimer | Quilt Math Hub",
    metaDescription:
      "Review the Terms of Service, classroom printing permissions, and fabric yardage verification disclaimer for using Quilt Math Hub calculators.",
    contentHtml: `
      <p><em>Last Updated: ${SITE_CONFIG.lastUpdatedDate}</em></p>
      <p>
        By accessing or using <strong>${SITE_CONFIG.brandName}</strong> (<a href="${SITE_CONFIG.siteUrl}">${SITE_CONFIG.siteUrl}</a>), you agree to these Terms of Service.
      </p>

      <h2>1. Fabric Cutting &amp; Yardage Verification Disclaimer</h2>
      <p>
        While every calculator and reference table on ${SITE_CONFIG.brandName} is carefully audited against standard US 1/4-inch seam allowances and 1/8-yard shop increments, real-world textile variables—including bolt-width variations (39″ to 44″ usable width), directional print repeat matching, pre-wash shrinkage (3%–6%), bias stretch, and individual longarm studio margin policies—affect actual fabric consumption.
      </p>
      <p>
        <strong>Measure twice, cut once:</strong> Always measure your actual finished quilt top through the center, verify usable Width of Fabric after pre-washing and trimming selvages, and confirm overage requirements with your longarm quilter before cutting into irreplaceable or heirloom fabrics. ${SITE_CONFIG.brandName} provides all calculations "as is" for informational and educational planning purposes and is not liable for fabric shortages, miscuts, or project expenses.
      </p>

      <h2>2. Personal, Studio &amp; Quilt Guild Classroom Use</h2>
      <ul>
        <li><strong>Permitted Free Use:</strong> Individual quilters, teachers, and non-profit quilt guilds may freely use our online calculators and print physical copies of Cutting Worksheets and Cheat Sheets for personal sewing or in-person guild workshops, provided the ${SITE_CONFIG.brandName} attribution header remains intact.</li>
        <li><strong>Prohibited Commercial Scraping:</strong> Automated scraping, framing, or republishing our calculator code, interactive SVG diagrams, or written guides onto competing websites or paid digital downloads without written permission is strictly prohibited.</li>
      </ul>

      <h2>3. Updates to Terms</h2>
      <p>
        We may update these Terms of Service periodically as new tools and features are added. Continued use of the site constitutes acceptance of the posted terms. Questions may be directed to <a href="mailto:${SITE_CONFIG.contactEmail}">${SITE_CONFIG.contactEmail}</a>.
      </p>
    `
  }
];
