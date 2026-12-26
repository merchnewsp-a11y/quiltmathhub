/**
 * Calculators 1–5: Full Interactive Workbench + Long-Form US Quilting SEO Content,
 * Formula Breakdowns, Featured-Snippet HTML Cheat Sheet Tables & FAQPage Schema Data.
 */
export const CALCULATORS_PART1 = [
  /* ========================================================================
     1. QUILT BACKING & BATTING CALCULATOR
     ======================================================================== */
  {
    slug: "quilt-backing-calculator",
    engine: "backing",
    badge: "42\" WOF & 108\" Wideback",
    shortTitle: "Quilt Backing & Batting Calculator",
    h1: "Quilt Backing & Batting Yardage Calculator",
    seoTitle: "Quilt Backing Calculator – 42\" & 108\" Wideback Yardage Chart",
    metaDescription:
      "Free US quilt backing and batting calculator. Compare vertical vs. horizontal seams in 1/8-yard steps, test 108-inch widebacks, and print your cutting diagram.",
    lead:
      "Enter your finished quilt top dimensions in inches (or fractions like 80 1/2) to compare vertical versus horizontal seam layouts side-by-side, include 4-inch to 6-inch longarm framing margins, and find the exact backing yardage to buy.",
    presetsHtml: `
      <button type="button" class="preset-chip" data-preset='{"bk-width":"36","bk-length":"52","bk-wof":"42","bk-overage":"4"}'>Crib (36×52″)</button>
      <button type="button" class="preset-chip is-active" data-preset='{"bk-width":"60","bk-length":"72","bk-wof":"42","bk-overage":"4"}'>Throw (60×72″)</button>
      <button type="button" class="preset-chip" data-preset='{"bk-width":"68","bk-length":"86","bk-wof":"42","bk-overage":"4"}'>Twin (68×86″)</button>
      <button type="button" class="preset-chip" data-preset='{"bk-width":"84","bk-length":"90","bk-wof":"42","bk-overage":"4"}'>Full (84×90″)</button>
      <button type="button" class="preset-chip" data-preset='{"bk-width":"90","bk-length":"95","bk-wof":"42","bk-overage":"4"}'>Queen 42″ WOF</button>
      <button type="button" class="preset-chip" data-preset='{"bk-width":"90","bk-length":"95","bk-wof":"106","bk-overage":"4"}'>Queen 108″ Wideback</button>
      <button type="button" class="preset-chip" data-preset='{"bk-width":"108","bk-length":"96","bk-wof":"106","bk-overage":"5"}'>King 108″ Wideback</button>
    `,
    inputsHtml: `
      <div class="field">
        <label class="field__label" for="bk-width">Quilt Top Width <span class="field__unit">inches</span></label>
        <input class="field__input" id="bk-width" data-qparam="w" type="text" value="60" inputmode="decimal">
        <span class="field__hint">Accepts fractions (e.g., 60 1/2)</span>
      </div>
      <div class="field">
        <label class="field__label" for="bk-length">Quilt Top Length <span class="field__unit">inches</span></label>
        <input class="field__input" id="bk-length" data-qparam="l" type="text" value="72" inputmode="decimal">
        <span class="field__hint">Top-to-bottom finished measurement</span>
      </div>
      <div class="field">
        <label class="field__label" for="bk-wof">Usable Fabric Width <span class="field__unit">WOF in.</span></label>
        <select class="field__select" id="bk-wof">
          <option value="40">40″ (42″ Bolt After Pre-Wash &amp; Selvages)</option>
          <option value="42" selected>42″ (Standard Quilting Cotton WOF)</option>
          <option value="43">43″ (Generous Bolt Width)</option>
          <option value="58">58″ (60″ Wide Apparel / Minky)</option>
          <option value="88">88″ (90″ Flannel / Cuddle Backing)</option>
          <option value="106">106″ (108″ Seamless Wide Backing)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="bk-overage">Overage Per Side <span class="field__unit">inches</span></label>
        <select class="field__select" id="bk-overage">
          <option value="2">2″ per side (+4″ total — Domestic Basting Minimum)</option>
          <option value="4" selected>4″ per side (+8″ total — US Longarm Standard)</option>
          <option value="5">5″ per side (+10″ total — Extra Longarm Leader Room)</option>
          <option value="6">6″ per side (+12″ total — Thick Loft / Custom Longarm)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="bk-seam">Piecing Seam Allowance <span class="field__unit">inches</span></label>
        <select class="field__select" id="bk-seam">
          <option value="0.25">1/4″ Seam</option>
          <option value="0.5" selected>1/2″ Seam (Recommended for Backings)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="bk-dir">Seam Orientation</label>
        <select class="field__select" id="bk-dir">
          <option value="auto" selected>Auto-Pick Best Fabric Saver</option>
          <option value="vertical">Force Vertical Seams</option>
          <option value="horizontal">Force Horizontal Seams</option>
        </select>
      </div>
      <div class="field field--full">
        <label class="field__label" for="bk-price">Optional Fabric Price <span class="field__unit">USD / yard</span></label>
        <input class="field__input" id="bk-price" type="text" value="12.50" inputmode="decimal">
      </div>
    `,
    articleHtml: `
      <h2>How Quilt Backing Yardage Is Calculated (Step-by-Step Quilt Math)</h2>
      <p>
        Running four inches short on backing fabric right before your longarm appointment is one of the most frustrating—and expensive—mistakes in quilting. Unlike quilt top patchwork where pieces are stitched with a scant quarter-inch seam, <strong>quilt backing must extend past all four edges of your finished quilt top</strong> so basting pins, domestic walking feet, or longarm frame leaders and side clamps have firm fabric to grip.
      </p>
      <p>
        Professional American longarm studios (and major guilds across the country) almost universally require <strong>4 inches of extra backing and batting on every side</strong>. That means adding <strong>8 inches to your finished width and 8 inches to your finished length</strong> before you calculate a single cut off the bolt. Furthermore, backing seams endure far more tension on a quilting frame than tiny block seams, so piecing your backing panels with a sturdy <strong>1/2-inch seam allowance pressed open</strong> keeps the seam flat and prevents thread "railroading" or bumps under the quilting needle.
      </p>

      <div class="formula-box">
        <span class="formula-box__title">The Exact US Quilt Backing Formula</span>
        Required Backing Width = Quilt Top Width + (2 × Overage Per Side)<br>
        Required Backing Length = Quilt Top Length + (2 × Overage Per Side)<br>
        Effective Panel Width = Usable Width of Fabric (WOF) − (2 × Seam Allowance)<br>
        Vertical Yardage = ceil(Required Width ÷ Effective Panel Width) × Required Length ÷ 36<br>
        Horizontal Yardage = ceil(Required Length ÷ Effective Panel Width) × Required Width ÷ 36
      </div>

      <h3>Vertical vs. Horizontal Backing Seams: How Orientation Saves Over a Full Yard</h3>
      <p>
        Take a close look at a classic <strong>60″ × 72″ Throw Quilt</strong> with a standard 4-inch longarm margin on every side. Your finished backing must measure at least <strong>68″ × 80″</strong>. Because standard American quilting cotton yields roughly <strong>40″ to 42″ of usable width</strong> after trimming fuzzy or tightly woven selvages, one width of fabric will not cover 68 inches. You need two panels regardless of which way you turn the fabric—but the length of those two cuts changes dramatically:
      </p>
      <ul>
        <li><strong>Vertical Seam Layout:</strong> Two vertical panels must each span the 80-inch length of the backing. That requires <code>2 × 80″ = 160″</code> of cotton, which rounds up to <strong>4 1/2 yards</strong> at the cutting counter.</li>
        <li><strong>Horizontal Seam Layout:</strong> Two horizontal panels only need to span the 68-inch width of the backing. That requires <code>2 × 68″ = 136″</code> of cotton, which rounds up to just <strong>3 7/8 yards</strong>—saving you <strong>5/8 yard (nearly $8 to $10)</strong> on a single throw quilt with zero extra sewing!</li>
      </ul>

      <div class="tip-callout">
        <strong>Longarm Studio Tip on Horizontal Seams:</strong> Most modern computerized longarm machines love a single horizontal backing seam because as the quilt rolls onto the take-up bar, a vertical seam builds up a ridge in the exact same spot rotation after rotation, whereas a horizontal seam rolls up once and stays flat. Always check directional prints (like trees, birds, or text) before choosing horizontal panels so your motif does not end up sideways!
      </div>

      <h2>Printable Quilt Backing Yardage Chart (42″ Bolt Cotton vs. 108″ Wideback)</h2>
      <p>
        Use this shop-ready reference table when shopping for standard 42-inch quilting cotton or 108-inch wide quilt backing. All figures below include the standard <strong>4-inch overage per side (+8″ total to width and length)</strong> and round up to the nearest 1/8 yard.
      </p>

      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>US Bed / Quilt Size</th>
              <th>Typical Quilt Top</th>
              <th>Min. Backing Size (+8″)</th>
              <th>42″ WOF (Best Saver)</th>
              <th>42″ Seam Direction</th>
              <th>108″ Wideback (No Seam)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Baby / Crib</strong></td>
              <td>36″ × 52″</td>
              <td>44″ × 60″</td>
              <td><strong>2 1/2 yd</strong></td>
              <td>2 Horizontal Cuts</td>
              <td><strong>1 3/8 yd</strong></td>
            </tr>
            <tr>
              <td><strong>Lap / Throw</strong></td>
              <td>60″ × 72″</td>
              <td>68″ × 80″</td>
              <td><strong>3 7/8 yd</strong></td>
              <td>2 Horizontal Cuts</td>
              <td><strong>2 yd</strong></td>
            </tr>
            <tr>
              <td><strong>Twin</strong></td>
              <td>68″ × 86″</td>
              <td>76″ × 94″</td>
              <td><strong>5 1/4 yd</strong></td>
              <td>2 Vertical Cuts</td>
              <td><strong>2 1/4 yd</strong></td>
            </tr>
            <tr>
              <td><strong>Full / Double</strong></td>
              <td>84″ × 90″</td>
              <td>92″ × 98″</td>
              <td><strong>7 3/4 yd</strong></td>
              <td>3 Horizontal Cuts</td>
              <td><strong>2 5/8 yd</strong></td>
            </tr>
            <tr>
              <td><strong>Queen</strong></td>
              <td>90″ × 95″</td>
              <td>98″ × 103″</td>
              <td><strong>8 1/4 yd</strong></td>
              <td>3 Horizontal Cuts</td>
              <td><strong>2 7/8 yd</strong></td>
            </tr>
            <tr>
              <td><strong>King</strong></td>
              <td>108″ × 96″</td>
              <td>116″ × 104″</td>
              <td><strong>8 3/4 yd</strong></td>
              <td>3 Vertical Cuts</td>
              <td><strong>3 1/4 yd</strong></td>
            </tr>
            <tr>
              <td><strong>California King</strong></td>
              <td>104″ × 104″</td>
              <td>112″ × 112″</td>
              <td><strong>9 3/8 yd</strong></td>
              <td>3 Vertical or Horiz.</td>
              <td><strong>3 1/4 yd*</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><em>*Note on King &amp; California King 108″ Widebacks:</em> Once your finished top exceeds 98″ in both directions, a 108″ bolt (which yields ~105″–106″ after pre-wash shrinkage and selvage trimming) fits one dimension seamlessly if your longarm quilter accepts a 3-inch side margin, or can be extended with a decorative 10-inch leftover strip from your quilt top.</p>

      <h2>Why You Must Always Remove Selvages Before Piecing a Quilt Back</h2>
      <p>
        Selvage edges are woven with nearly twice the thread density of the body of cotton yardage so the fabric does not fray on commercial power looms. Because of that tight weave, <strong>selvages shrink at a different rate than the rest of your backing</strong> when washed and dried, causing permanent puckering along your center backing seam. Equally important, leaving tight selvages inside a 1/2-inch backing seam creates a taut "drawstring" line across the back of your quilt that refuses to lie flat on a longarm roller. Always slice off the full printed selvage strip—including the tiny pinhole row—before sewing backing panels together.
      </p>
    `,
    faqs: [
      {
        q: "How many extra inches does a longarm quilter need for backing and batting?",
        a: "Nearly all US longarm quilters require 4 inches of extra backing and batting on all four sides—meaning your backing and batting must be at least 8 inches wider and 8 inches longer than your finished quilt top. If you are using high-loft wool or polyester batting, confirm whether your quilter prefers 5 to 6 inches per side."
      },
      {
        q: "How much 108-inch wide backing fabric do I need for a Queen quilt?",
        a: "For a standard 90\" × 95\" Queen quilt top with 4 inches of overage per side (98\" × 103\" required backing), you need 2 7/8 yards to 3 yards of 108-inch wide backing fabric. Because one dimension (98\") fits comfortably inside the 106-inch usable width, you will have zero backing seams."
      },
      {
        q: "Should I press quilt backing seams open or to one side?",
        a: "Press 1/2-inch quilt backing seams open whenever possible. Pressing a wider 1/2-inch seam open distributes four layers of cotton evenly across both sides of the stitch line, reducing ridge bulk on longarm rollers and preventing needle deflection during dense quilting."
      },
      {
        q: "How do I avoid a single seam running right down the center of a 2-panel quilt back?",
        a: "Cut your two full-width panels as calculated, then slice one of those panels lengthwise down the middle so you have one full-width 42-inch panel and two 21-inch half-panels. Sew a half-panel to the left and right edges of the full center panel. This shifts both seams off-center without requiring extra fabric beyond a 1-inch seam allowance."
      },
      {
        q: "Should I pre-wash 108-inch wide quilt backing fabric?",
        a: "Many 108-inch widebacks use heavier sizing starch during wide-loom manufacturing and can shrink 3% to 5% in hot water. If you pre-wash your quilt top fabrics or want zero color bleed from deep reds and indigos, pre-wash your wideback and purchase an extra 1/4 yard to compensate for shrinkage."
      },
      {
        q: "What usable Width of Fabric (WOF) should I select for standard quilting shop bolts?",
        a: "Most major American quilt shop brands (Moda, Robert Kaufman Kona, Riley Blake, Andover, Art Gallery) measure 43\" to 44\" selvage-to-selvage, leaving 42\" of clean usable fabric once selvages are trimmed. If you pre-wash your yardage before cutting, switch the calculator dropdown to 40\" usable WOF for extra safety."
      }
    ],
    relatedCalculators: [
      "quilt-binding-calculator",
      "quilt-border-sashing-calculator",
      "quilt-size-block-calculator",
      "quilt-pricing-cost-calculator"
    ],
    relatedGuides: [
      "quilt-backing-yardage-chart",
      "preparing-quilt-for-longarm-quilter",
      "standard-quilt-sizes-chart"
    ]
  },

  /* ========================================================================
     2. QUILT BINDING CALCULATOR (STRAIGHT & CONTINUOUS BIAS)
     ======================================================================== */
  {
    slug: "quilt-binding-calculator",
    engine: "binding",
    badge: "Straight & Continuous Bias",
    shortTitle: "Quilt Binding Calculator",
    h1: "Quilt Binding Calculator (Straight-Grain & Continuous Bias)",
    seoTitle: "Quilt Binding Calculator – 2.25\" & 2.5\" Strip & Bias Chart",
    metaDescription:
      "Calculate exact quilt binding yardage and strip counts for straight-grain double-fold binding or continuous bias binding squares. Includes mitered join allowance.",
    lead:
      "Find out exactly how many Width-of-Fabric strips (or how large a continuous bias square) to cut for crisp double-fold French binding on any Crib, Throw, Twin, Queen, or King quilt.",
    presetsHtml: `
      <button type="button" class="preset-chip" data-preset='{"bd-width":"36","bd-length":"52","bd-strip":"2.25","bd-method":"straight"}'>Crib (36×52″)</button>
      <button type="button" class="preset-chip is-active" data-preset='{"bd-width":"60","bd-length":"72","bd-strip":"2.5","bd-method":"straight"}'>Throw (60×72″)</button>
      <button type="button" class="preset-chip" data-preset='{"bd-width":"68","bd-length":"86","bd-strip":"2.5","bd-method":"straight"}'>Twin (68×86″)</button>
      <button type="button" class="preset-chip" data-preset='{"bd-width":"90","bd-length":"95","bd-strip":"2.5","bd-method":"straight"}'>Queen (90×95″)</button>
      <button type="button" class="preset-chip" data-preset='{"bd-width":"108","bd-length":"96","bd-strip":"2.5","bd-method":"straight"}'>King (108×96″)</button>
      <button type="button" class="preset-chip" data-preset='{"bd-width":"60","bd-length":"72","bd-strip":"2.5","bd-method":"bias"}'>Continuous Bias Throw</button>
    `,
    inputsHtml: `
      <div class="field">
        <label class="field__label" for="bd-width">Quilt Width <span class="field__unit">inches</span></label>
        <input class="field__input" id="bd-width" data-qparam="w" type="text" value="60" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="bd-length">Quilt Length <span class="field__unit">inches</span></label>
        <input class="field__input" id="bd-length" data-qparam="l" type="text" value="72" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="bd-strip">Binding Strip Width <span class="field__unit">inches</span></label>
        <select class="field__select" id="bd-strip">
          <option value="2">2″ (Narrow Show / Miniature Quilts)</option>
          <option value="2.25">2 1/4″ (Snug 1/4″ Double-Fold Standard)</option>
          <option value="2.5" selected>2 1/2″ (Most Popular US Machine &amp; Jelly Roll Width)</option>
          <option value="2.75">2 3/4″ (High-Loft Wool / Puff Batting)</option>
          <option value="3">3″ (Extra-Wide Comforter Edge)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="bd-method">Cutting Method</label>
        <select class="field__select" id="bd-method">
          <option value="straight" selected>Straight-Grain WOF Strips (95% of Straight Quilts)</option>
          <option value="bias">Continuous Bias Tube Square (Curved &amp; Scalloped Quilts)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="bd-wof">Usable Fabric Width <span class="field__unit">WOF in.</span></label>
        <input class="field__input" id="bd-wof" type="text" value="42" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="bd-extra">Miter &amp; Final Join Allowance <span class="field__unit">inches</span></label>
        <input class="field__input" id="bd-extra" type="text" value="12" inputmode="decimal">
        <span class="field__hint">10″–15″ covers 4 corners + diagonal closure</span>
      </div>
      <div class="field field--full">
        <label class="field__label" for="bd-price">Optional Fabric Price <span class="field__unit">USD / yard</span></label>
        <input class="field__input" id="bd-price" type="text" value="12.50" inputmode="decimal">
      </div>
    `,
    articleHtml: `
      <h2>Straight-Grain vs. Bias Quilt Binding: How the Math Works</h2>
      <p>
        Binding is the protective frame that seals the raw edges of your quilt top, batting, and backing—and because it absorbs the most abrasion on beds, couches, and washing machines, <strong>double-fold French binding</strong> (strips folded lengthwise in half wrong-sides together before stitching) is the gold standard in American quiltmaking. It puts two full layers of cotton over the vulnerable outer rim of the quilt.
      </p>
      <p>
        Where beginner calculations often go wrong is forgetting that <strong>45-degree diagonal strip joins consume usable length</strong>. Every time you join two 2.5-inch WOF strips at a 45-degree angle to disperse seam bulk, you lose 2.5 inches of linear strip length. Our binding calculator automatically subtracts the exact strip width from every WOF strip (<code>Usable Strip = WOF − Strip Width</code>) and adds a 12-inch allowance for mitered corner folds and the final diagonal tail join so you never come up two inches short on the fourth side!
      </p>

      <div class="formula-box">
        <span class="formula-box__title">Straight-Grain &amp; Continuous Bias Formulas</span>
        Quilt Perimeter = (Quilt Width + Quilt Length) × 2<br>
        Total Binding Required = Perimeter + 12″ (Corners &amp; Diagonal Closure Tails)<br>
        Straight-Grain Strips = ceil(Total Binding Required ÷ (Usable WOF − Strip Width))<br>
        Straight-Grain Yardage = (Number of Strips × Strip Width) ÷ 36<br>
        Continuous Bias Starting Square = sqrt(Total Binding Required × Strip Width × 1.08)
      </div>

      <h3>Should You Cut 2 1/4″ or 2 1/2″ Binding Strips?</h3>
      <ul>
        <li><strong>2 1/4″ Binding Strips:</strong> Preferred by hand-finishers and competition quilters using low-loft 80/20 cotton batting. When sewn with an exact 1/4″ seam, the folded edge wraps tightly around the batting and just kisses the stitch line on the back, leaving zero hollow space inside the binding.</li>
        <li><strong>2 1/2″ Binding Strips:</strong> The most forgiving and widely used width across the US—especially if you machine-bind both sides, use plush wool or high-loft batting, or cut binding directly from leftover 2.5-inch Jelly Roll strips. Sew with a slightly generous 1/4″ to 3/8″ seam so your binding stays full to the edge.</li>
      </ul>

      <h2>Printable Quilt Binding Yardage &amp; Strip Chart (All US Sizes)</h2>
      <p>
        Based on <strong>42-inch usable WOF</strong> after removing selvages and 12 inches of extra tail room for diagonal closing seams:
      </p>

      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Quilt Size</th>
              <th>Dimensions</th>
              <th>Perimeter + 12″</th>
              <th>WOF Strips Needed</th>
              <th>2 1/4″ Strip Yardage</th>
              <th>2 1/2″ Strip Yardage</th>
              <th>Continuous Bias Square</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Baby / Crib</strong></td>
              <td>36″ × 52″</td>
              <td>188″</td>
              <td><strong>5 strips</strong></td>
              <td><strong>3/8 yd</strong> (11.25″)</td>
              <td><strong>3/8 yd</strong> (12.5″)</td>
              <td>23″ × 23″ sq (3/4 yd)</td>
            </tr>
            <tr>
              <td><strong>Lap / Throw</strong></td>
              <td>60″ × 72″</td>
              <td>276″</td>
              <td><strong>7 strips</strong></td>
              <td><strong>1/2 yd</strong> (15.75″)</td>
              <td><strong>1/2 yd</strong> (17.5″)</td>
              <td>27.5″ × 27.5″ sq (7/8 yd)</td>
            </tr>
            <tr>
              <td><strong>Twin</strong></td>
              <td>68″ × 86″</td>
              <td>320″</td>
              <td><strong>9 strips</strong></td>
              <td><strong>5/8 yd</strong> (20.25″)</td>
              <td><strong>5/8 yd</strong> (22.5″)</td>
              <td>30″ × 30″ sq (7/8 yd)</td>
            </tr>
            <tr>
              <td><strong>Full / Double</strong></td>
              <td>84″ × 90″</td>
              <td>360″</td>
              <td><strong>10 strips</strong></td>
              <td><strong>5/8 yd</strong> (22.5″)</td>
              <td><strong>3/4 yd</strong> (25″)</td>
              <td>31.5″ × 31.5″ sq (1 yd)</td>
            </tr>
            <tr>
              <td><strong>Queen</strong></td>
              <td>90″ × 95″</td>
              <td>382″</td>
              <td><strong>10 strips</strong></td>
              <td><strong>5/8 yd</strong> (22.5″)</td>
              <td><strong>3/4 yd</strong> (25″)</td>
              <td>32.5″ × 32.5″ sq (1 yd)</td>
            </tr>
            <tr>
              <td><strong>King</strong></td>
              <td>108″ × 96″</td>
              <td>420″</td>
              <td><strong>11 strips</strong></td>
              <td><strong>3/4 yd</strong> (24.75″)</td>
              <td><strong>7/8 yd</strong> (27.5″)</td>
              <td>34″ × 34″ sq (1 yd)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="tip-callout">
        <strong>Avoid Corner Seam Collisions:</strong> Before stitching your binding around the quilt, lay it loosely around all four edges first to verify that none of your 45-degree joining seams land right on a 90-degree quilt corner. Folding six layers of diagonal seam allowance into a mitered corner makes clean, sharp corners nearly impossible—simply shift your starting point by 3 inches!
      </div>
    `,
    faqs: [
      {
        q: "Do I really need bias binding on a rectangular quilt?",
        a: "No! Despite an old tailoring myth, straight-grain crosswise WOF binding wears wonderfully on rectangular quilts and stays straighter without stretching wavy edges. Reserve true 45-degree bias binding for scalloped borders, curved corners, double wedding ring quilts, or diagonal striped prints where you want candy-cane stripes."
      },
      {
        q: "Why join quilt binding strips with a 45-degree diagonal seam instead of a straight seam?",
        a: "Once a binding strip is folded in half and wrapped over the quilt edge, a straight 90-degree seam stacks eight layers of seam allowance on top of the exact same spot, creating an unsightly lump that can break needles. A 45-degree diagonal join spreads that seam allowance gradually across 2.5 inches so the join disappears."
      },
      {
        q: "How many Jelly Roll strips do I need to bind a Throw or Queen quilt?",
        a: "Standard 2.5\" × 42\" Jelly Roll strips yield roughly 39.5 usable inches each after trimming pinked selvages and diagonal seams. You need 7 strips for a 60\" × 72\" Throw quilt and 10 strips for a 90\" × 95\" Queen quilt."
      },
      {
        q: "How much binding tail should I leave unsewn at the beginning and end?",
        a: "Leave an 8-inch to 10-inch unsewn tail when you start stitching along the middle of a straight side, and stop stitching about 10 to 12 inches before returning to where you began. That gives your hands comfortable room to overlap the tails by exact strip width (2.25\" or 2.5\") and stitch the final 45-degree closing seam flat on the machine."
      },
      {
        q: "Can I cut quilt binding from Fat Quarters?",
        a: "Yes, though each 18\" × 21\" Fat Quarter strip is half as long as a full 42\" WOF strip, meaning you will have twice as many diagonal joins. One Fat Quarter yields seven 2.5\" × 21\" strips (roughly 130 usable linear inches), so two Fat Quarters will bind a Baby quilt and three Fat Quarters will bind a Throw quilt."
      }
    ],
    relatedCalculators: [
      "quilt-backing-calculator",
      "quilt-border-sashing-calculator",
      "precut-yardage-converter"
    ],
    relatedGuides: [
      "quilt-binding-yardage-strip-chart",
      "standard-quilt-sizes-chart",
      "precut-fabric-dimensions-guide"
    ]
  },

  /* ========================================================================
     3. HALF-SQUARE TRIANGLE (HST 2, 4, 8-AT-A-TIME) & QST CALCULATOR
     ======================================================================== */
  {
    slug: "hst-calculator",
    engine: "hst",
    badge: "2, 4, 8-at-a-Time + QST",
    shortTitle: "HST & QST Triangle Calculator",
    h1: "Half-Square Triangle (HST) & QST Cutting Calculator",
    seoTitle: "HST Calculator – 2, 4 & 8-at-a-Time Half-Square Triangle Chart",
    metaDescription:
      "Calculate exact starting square sizes and fabric yardage for 2-at-a-time, 4-at-a-time, and Magic 8-at-a-time Half-Square Triangles (HST) plus Quarter-Square Triangles.",
    lead:
      "Switch effortlessly between 2-at-a-time, 4-at-a-time, Magic 8-at-a-time HSTs, and Quarter-Square Triangles (Hourglass units)—with your choice of exact math (+7/8″) or stress-free trim-down sizing (+1″).",
    presetsHtml: `
      <button type="button" class="preset-chip" data-preset='{"hst-fin":"3","hst-qty":"32","hst-method":"2","hst-mode":"trim"}'>3″ HST (2-at-a-Time)</button>
      <button type="button" class="preset-chip is-active" data-preset='{"hst-fin":"4","hst-qty":"32","hst-method":"8","hst-mode":"trim"}'>4″ Magic 8-at-a-Time</button>
      <button type="button" class="preset-chip" data-preset='{"hst-fin":"4.5","hst-qty":"24","hst-method":"2","hst-mode":"trim"}'>4 1/2″ HST (2-at-a-Time)</button>
      <button type="button" class="preset-chip" data-preset='{"hst-fin":"5","hst-qty":"40","hst-method":"8","hst-mode":"trim"}'>5″ Magic 8-at-a-Time</button>
      <button type="button" class="preset-chip" data-preset='{"hst-fin":"4","hst-qty":"16","hst-method":"qst","hst-mode":"trim"}'>4″ QST / Hourglass</button>
    `,
    inputsHtml: `
      <div class="field">
        <label class="field__label" for="hst-fin">Finished Triangle Square Size <span class="field__unit">in.</span></label>
        <input class="field__input" id="hst-fin" data-qparam="fin" type="text" value="4" inputmode="decimal">
        <span class="field__hint">Size AFTER sewing into block (e.g. 3 1/2)</span>
      </div>
      <div class="field">
        <label class="field__label" for="hst-qty">Total Units Needed <span class="field__unit">count</span></label>
        <input class="field__input" id="hst-qty" type="number" min="1" value="32">
      </div>
      <div class="field field--full">
        <label class="field__label" for="hst-method">Construction Method</label>
        <select class="field__select" id="hst-method">
          <option value="2">2-at-a-Time HST (Straight-of-Grain Outer Edges — Best Precision)</option>
          <option value="8" selected>8-at-a-Time "Magic 8" HST (Fastest Batch Production, Straight Grain)</option>
          <option value="4">4-at-a-Time HST (No Marked Lines — Warning: Bias Outer Edges)</option>
          <option value="qst">Quarter-Square Triangles / Hourglass (2-at-a-Time Straight Grain)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="hst-mode">Cutting Formula Mode</label>
        <select class="field__select" id="hst-mode">
          <option value="trim" selected>Trim-Friendly Oversized (+1″ / +2″ — Recommended)</option>
          <option value="exact">Exact Textbook Geometry (+7/8″ / +1 3/4″)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="hst-wof">Usable Fabric Width <span class="field__unit">WOF in.</span></label>
        <input class="field__input" id="hst-wof" type="text" value="42" inputmode="decimal">
      </div>
      <div class="field field--full">
        <label class="field__label" for="hst-price">Optional Fabric Price <span class="field__unit">USD / yard</span></label>
        <input class="field__input" id="hst-price" type="text" value="12.50" inputmode="decimal">
      </div>
    `,
    articleHtml: `
      <h2>Why "Trim-Friendly" (+1″) Beats Textbook (+7/8″) Half-Square Triangle Math</h2>
      <p>
        Half-Square Triangles (HSTs) are the building blocks of hundreds of iconic American quilt patterns—from Pinwheels, Sawtooth Stars, and Bear Paws to Chevron and Broken Dishes quilts. Geometrically, because the seam runs along a 45-degree hypotenuse, adding two quarter-inch seam allowances requires adding <code>0.5 + (0.25 × √2) ≈ 0.854 inches</code>, which traditional 20th-century quilting books rounded to <strong>+ 7/8 inch</strong>.
      </p>
      <p>
        Ask any experienced modern quilter, however, and they will tell you two things about cutting 7/8-inch measurements: first, finding tiny eighth-inch hash marks across dozens of cuts invites rotary cutter slips; second, even a hair of thread thickness or slight wobble along a bias diagonal leaves your HST 1/16″ too small—chopping off your star points later! By rounding up just an eighth of an inch to <strong>Finished Size + 1 inch</strong> (or <code>2 × Finished + 2″</code> for the Magic 8 method), you cut clean whole or half-inch squares and shave off tiny uniform slivers with a slotted trimmer or square ruler so <strong>every single HST unit measures dead-on exact</strong>.
      </p>

      <div class="formula-box">
        <span class="formula-box__title">All 4 US Triangle Cutting Formulas (Finished Size = F)</span>
        Unfinished Trim-To Size (All Methods) = F + 1/2″<br>
        1. Two-at-a-Time HST: Cut (F + 7/8″) exact  OR  (F + 1″) trim-friendly<br>
        2. Eight-at-a-Time "Magic 8" HST: Cut (2F + 1 3/4″) exact  OR  (2F + 2″) trim-friendly<br>
        3. Four-at-a-Time HST (Bias Edges): Cut ((F + 1/2″) ÷ 0.7071) rounded up to 1/8″<br>
        4. Quarter-Square Triangle (QST / Hourglass): Cut (F + 1 1/4″) exact  OR  (F + 1 1/2″) trim-friendly
      </div>

      <h2>Printable HST &amp; QST Master Cutting Chart (Finished 1.5″ to 6″)</h2>
      <p>
        Bookmark or print this studio cheat sheet. All values show the <strong>Trim-Friendly Oversized Starting Square</strong> followed by the exact unfinished size to square each unit to before assembling your block:
      </p>

      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Finished Size</th>
              <th>Trim Unit To (Unfinished)</th>
              <th>2-at-a-Time Cut (+1″)</th>
              <th>4-at-a-Time Cut (Bias)</th>
              <th>8-at-a-Time "Magic 8" (+2″)</th>
              <th>QST / Hourglass Cut (+1.5″)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1 1/2″</strong></td>
              <td>2″ × 2″</td>
              <td>2 1/2″ sq</td>
              <td>3 1/8″ sq</td>
              <td>5″ sq (Charm Pack!)</td>
              <td>3″ sq</td>
            </tr>
            <tr>
              <td><strong>2″</strong></td>
              <td>2 1/2″ × 2 1/2″</td>
              <td>3″ sq</td>
              <td>3 3/4″ sq</td>
              <td>6″ sq</td>
              <td>3 1/2″ sq</td>
            </tr>
            <tr>
              <td><strong>2 1/2″</strong></td>
              <td>3″ × 3″</td>
              <td>3 1/2″ sq</td>
              <td>4 1/2″ sq</td>
              <td>7″ sq</td>
              <td>4″ sq</td>
            </tr>
            <tr>
              <td><strong>3″</strong></td>
              <td>3 1/2″ × 3 1/2″</td>
              <td>4″ sq</td>
              <td>5 1/8″ sq</td>
              <td>8″ sq</td>
              <td>4 1/2″ sq</td>
            </tr>
            <tr>
              <td><strong>3 1/2″</strong></td>
              <td>4″ × 4″</td>
              <td>4 1/2″ sq</td>
              <td>5 7/8″ sq</td>
              <td>9″ sq</td>
              <td>5″ sq (Charm Pack!)</td>
            </tr>
            <tr>
              <td><strong>4″</strong></td>
              <td>4 1/2″ × 4 1/2″</td>
              <td>5″ sq (Charm Pack!)</td>
              <td>6 5/8″ sq</td>
              <td>10″ sq (Layer Cake!)</td>
              <td>5 1/2″ sq</td>
            </tr>
            <tr>
              <td><strong>4 1/2″</strong></td>
              <td>5″ × 5″</td>
              <td>5 1/2″ sq</td>
              <td>7 1/4″ sq</td>
              <td>11″ sq</td>
              <td>6″ sq</td>
            </tr>
            <tr>
              <td><strong>5″</strong></td>
              <td>5 1/2″ × 5 1/2″</td>
              <td>6″ sq</td>
              <td>8″ sq</td>
              <td>12″ sq</td>
              <td>6 1/2″ sq</td>
            </tr>
            <tr>
              <td><strong>6″</strong></td>
              <td>6 1/2″ × 6 1/2″</td>
              <td>7″ sq</td>
              <td>9 3/8″ sq</td>
              <td>14″ sq</td>
              <td>7 1/2″ sq</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="tip-callout">
        <strong>Layer Cake &amp; Charm Pack Shortcut:</strong> Look closely at the <strong>4″ Finished</strong> row above! Two <strong>10″ Layer Cake squares</strong> sewn with the Magic 8 method yield eight perfect 4.5″ unfinished (4″ finished) HSTs with room to trim. Two <strong>5″ Charm Squares</strong> sewn 2-at-a-time also yield two 4.5″ unfinished (4″ finished) HSTs!
      </div>
    `,
    faqs: [
      {
        q: "Which Half-Square Triangle method has straight-of-grain outer edges?",
        a: "Both the 2-at-a-Time method and the 8-at-a-Time 'Magic 8' method keep every outer edge of your finished HST on the stable straight lengthwise or crosswise grain—only the stitched center diagonal sits on the stretchy bias. By contrast, the 4-at-a-Time method leaves all four outer edges on the bias, so starch heavily before sewing if you use 4-at-a-time."
      },
      {
        q: "What size HST can I make from 5-inch Charm Pack squares?",
        a: "Using the 2-at-a-time method with two 5-inch Charm Squares, you get two HST units that trim cleanly to 4 1/2\" unfinished (4\" finished in your quilt). Using the Magic 8-at-a-time method on two 5-inch Charm Squares yields eight tiny 2\" unfinished (1 1/2\" finished) HSTs."
      },
      {
        q: "What size HST can I make from 10-inch Layer Cake squares?",
        a: "Two 10-inch Layer Cake squares stitched with the Magic 8-at-a-Time method produce eight 4 1/2\" unfinished (4\" finished) Half-Square Triangles with a comfortable 1/4-inch trim allowance."
      },
      {
        q: "How do I square up oversized HSTs accurately?",
        a: "You can either trim before pressing open using a slotted acrylic triangle trimmer (like a Bloc-Loc or Quilt in a Day ruler) aligned right on the stitch line, or press your HST open first, align the 45-degree diagonal line of any square quilting ruler directly over your diagonal seam, and trim the right/top edges followed by rotating 180 degrees to trim the remaining two sides."
      },
      {
        q: "What is the difference between an HST and a QST (Quarter-Square Triangle)?",
        a: "An HST splits a square into two triangles along one diagonal, whereas a QST (often called an Hourglass unit when using two contrasting fabrics) splits a square into four triangles with an X seam. QSTs are prized for border triangles and Ohio Star points because the outer block edge remains on the stable straight grain."
      }
    ],
    relatedCalculators: [
      "flying-geese-calculator",
      "precut-yardage-converter",
      "quilt-block-palette-planner"
    ],
    relatedGuides: [
      "hst-cutting-chart-2-4-8-at-a-time",
      "qst-hourglass-cutting-chart",
      "scant-quarter-inch-seam-guide"
    ]
  },

  /* ========================================================================
     4. QUILT BORDER, SASHING & CORNERSTONES CALCULATOR
     ======================================================================== */
  {
    slug: "quilt-border-sashing-calculator",
    engine: "borders",
    badge: "Sashing + Mitered Borders",
    shortTitle: "Border, Sashing & Cornerstones Calculator",
    h1: "Quilt Border, Sashing & Cornerstone Yardage Calculator",
    seoTitle: "Quilt Border & Sashing Calculator – Mitered, Butted & Cornerstones",
    metaDescription:
      "Calculate inner quilt sashing strips, cornerstones, and multi-layer border yardage for straight-butted or 45-degree mitered corners in 1/8-yard increments.",
    lead:
      "Plan your entire quilt frame in one pass: compute short and continuous sashing strips, contrasting cornerstones, and up to two outer borders with either straight-butted or 45-degree mitered corners.",
    presetsHtml: `
      <button type="button" class="preset-chip is-active" data-preset='{"br-cols":"4","br-rows":"5","br-block":"12","br-sash":"2","br-cornerstones":"yes","br-b1":"2","br-b2":"4","br-style":"butted"}'>Throw 4×5 + Sashing</button>
      <button type="button" class="preset-chip" data-preset='{"br-cols":"5","br-rows":"6","br-block":"12","br-sash":"2","br-cornerstones":"no","br-b1":"2.5","br-b2":"5","br-style":"butted"}'>Twin/Full 5×6 Grid</button>
      <button type="button" class="preset-chip" data-preset='{"br-cols":"6","br-rows":"7","br-block":"12","br-sash":"2","br-cornerstones":"yes","br-b1":"2","br-b2":"5","br-style":"mitered"}'>Queen 6×7 Mitered</button>
      <button type="button" class="preset-chip" data-preset='{"br-cols":"3","br-rows":"4","br-block":"10","br-sash":"1.5","br-cornerstones":"yes","br-b1":"3","br-b2":"0","br-style":"butted"}'>Crib 3×4 + Cornerstones</button>
    `,
    inputsHtml: `
      <div class="field">
        <label class="field__label" for="br-cols">Blocks Across <span class="field__unit">columns</span></label>
        <input class="field__input" id="br-cols" type="number" min="1" value="4">
      </div>
      <div class="field">
        <label class="field__label" for="br-rows">Blocks Down <span class="field__unit">rows</span></label>
        <input class="field__input" id="br-rows" type="number" min="1" value="5">
      </div>
      <div class="field">
        <label class="field__label" for="br-block">Finished Block Size <span class="field__unit">in.</span></label>
        <input class="field__input" id="br-block" type="text" value="12" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="br-sash">Finished Sashing Width <span class="field__unit">in. (0 = none)</span></label>
        <input class="field__input" id="br-sash" type="text" value="2" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="br-cornerstones">Include Cornerstones?</label>
        <select class="field__select" id="br-cornerstones">
          <option value="yes" selected>Yes — Cornerstone Squares at Intersections</option>
          <option value="no">No — Continuous Horizontal Sashing Rows</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="br-style">Border Corner Style</label>
        <select class="field__select" id="br-style">
          <option value="butted" selected>Straight Butted Corners (Standard)</option>
          <option value="mitered">45° Mitered Corners (Extra Corner Length)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="br-b1">Inner Border 1 Finished Width <span class="field__unit">in.</span></label>
        <input class="field__input" id="br-b1" type="text" value="2" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="br-b2">Outer Border 2 Finished Width <span class="field__unit">in.</span></label>
        <input class="field__input" id="br-b2" type="text" value="4" inputmode="decimal">
      </div>
      <div class="field field--full">
        <label class="field__label" for="br-wof">Usable Fabric Width <span class="field__unit">WOF in.</span></label>
        <input class="field__input" id="br-wof" type="text" value="42" inputmode="decimal">
      </div>
    `,
    articleHtml: `
      <h2>Sashing, Cornerstones, and Multi-Layer Quilt Border Math Explained</h2>
      <p>
        Adding inner sashing and nested borders is the easiest way to turn twelve or twenty patchwork blocks into a full bed-sized heirloom—while giving busy patterned blocks visual breathing room. However, border math has two classic traps: forgetting to add the <strong>1/2-inch seam allowance</strong> to every cut strip width, and under-ordering fabric when switching from straight-butted corners to <strong>45-degree mitered corners</strong>.
      </p>
      <p>
        In a <strong>butted border</strong>, you stitch the left and right side borders onto the quilt center first, press outward, and then stitch the top and bottom borders across the newly widened top. In a <strong>45-degree mitered border</strong> (essential for striped fabrics and ornate floral border prints), all four border strips must extend past the quilt corners by <em>at least</em> twice the border width plus 4 inches of handling margin so you can stitch clean 45-degree diagonal miters from the inner corner seam out to the tip.
      </p>

      <div class="formula-box">
        <span class="formula-box__title">Sashing, Cornerstones &amp; Border Formulas</span>
        Cut Strip Width (Sashing or Border) = Finished Width + 1/2″<br>
        Inner Sashing Strips (With Cornerstones) = [(Cols − 1) × Rows] + [(Rows − 1) × Cols]<br>
        Inner Cornerstones Count = (Cols − 1) × (Rows − 1) squares cut at (Sashing Finished + 1/2″)<br>
        Butted Border Linear Length = [2 × Quilt Length] + [2 × (Quilt Width + 2 × Finished Border)]<br>
        Mitered Border Linear Length = [2 × (Length + 2 × Border + 4″)] + [2 × (Width + 2 × Border + 4″)]
      </div>

      <h2>Quick Border Yardage Reference Chart (42″ WOF, Butted vs. Mitered)</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Quilt Center Size</th>
              <th>Finished Border Width</th>
              <th>Cut Strip Width</th>
              <th>WOF Strips (Butted)</th>
              <th>Butted Yardage</th>
              <th>Mitered 45° Yardage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>36″ × 48″ (Crib)</strong></td>
              <td>3″ Finished</td>
              <td>3 1/2″</td>
              <td>5 strips</td>
              <td><strong>1/2 yd</strong></td>
              <td><strong>5/8 yd</strong></td>
            </tr>
            <tr>
              <td><strong>52″ × 64″ (Throw)</strong></td>
              <td>4″ Finished</td>
              <td>4 1/2″</td>
              <td>7 strips</td>
              <td><strong>7/8 yd</strong></td>
              <td><strong>1 1/8 yd</strong></td>
            </tr>
            <tr>
              <td><strong>60″ × 78″ (Twin)</strong></td>
              <td>4″ Finished</td>
              <td>4 1/2″</td>
              <td>8 strips</td>
              <td><strong>1 yd</strong></td>
              <td><strong>1 1/4 yd</strong></td>
            </tr>
            <tr>
              <td><strong>76″ × 86″ (Queen Center)</strong></td>
              <td>5″ Finished</td>
              <td>5 1/2″</td>
              <td>9 strips</td>
              <td><strong>1 3/8 yd</strong></td>
              <td><strong>1 5/8 yd</strong></td>
            </tr>
            <tr>
              <td><strong>92″ × 86″ (King Center)</strong></td>
              <td>6″ Finished</td>
              <td>6 1/2″</td>
              <td>10 strips</td>
              <td><strong>1 7/8 yd</strong></td>
              <td><strong>2 1/8 yd</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="tip-callout">
        <strong>How to Prevent Wavy "Ruffled" Quilt Borders:</strong> Never slap a long uncut strip along the outer edge of your quilt top and whack off the overhang! Outer quilt edges stretch slightly during block assembly. Instead, measure your quilt top through the <strong>exact center</strong> ( plus two spots left and right of center), average those three numbers, cut both opposite border strips to that exact length, pin at the ends and quarter-marks, and ease the quilt top onto the border. Your longarm quilter will thank you!
      </div>
    `,
    faqs: [
      {
        q: "How wide do I cut sashing strips for a 2-inch finished sashing?",
        a: "Always add 1/2 inch (two 1/4-inch seam allowances) to the finished width. For a 2-inch finished sashing, cut your strips 2 1/2 inches wide—which also means you can use standard 2.5-inch Jelly Roll strips for 2-inch finished sashing!"
      },
      {
        q: "Why do cornerstones make matching long quilt rows so much easier?",
        a: "Without cornerstones, you have to align floating block seams across a long continuous strip that has no seam markers. With cornerstones, every block edge meets an exact sashing strip of identical length, and every sashing intersection locks neatly at a four-way nested seam with the cornerstone square."
      },
      {
        q: "Should I cut quilt borders crosswise (WOF) or lengthwise parallel to the selvage?",
        a: "Crosswise WOF strips use far less fabric and work wonderfully for 95% of pieced quilts when measured through the quilt center and pinned properly. Lengthwise borders (cut parallel to the non-stretchy selvage grain) eliminate piecing seams altogether on long borders and keep border stripe prints uninterrupted, though they require buying yardage equal to the full quilt length."
      },
      {
        q: "How much extra fabric do 45-degree mitered borders require?",
        a: "Each of the four strips in a mitered border must extend past both corners by the finished border width plus roughly 2 inches of handling margin on each end. On a 5-inch wide Queen border, mitering adds roughly 56 linear inches (1 to 2 extra WOF strips, or 1/4 yard more fabric) compared to straight-butted corners."
      },
      {
        q: "Can I add outer sashing around the outside of all blocks as well as between blocks?",
        a: "Yes! If you want sashing framing the outer perimeter of your block grid (sometimes called 'full framing with outer cornerstones'), simply enter that same width in the Inner Border 1 field above to get exact yardage."
      }
    ],
    relatedCalculators: [
      "quilt-size-block-calculator",
      "quilt-backing-calculator",
      "quilt-binding-calculator"
    ],
    relatedGuides: [
      "quilt-border-mitered-butted-guide",
      "standard-quilt-sizes-chart",
      "scant-quarter-inch-seam-guide"
    ]
  },

  /* ========================================================================
     5. BLOCK-TO-QUILT BED SIZE & MATTRESS DROP CALCULATOR
     ======================================================================== */
  {
    slug: "quilt-size-block-calculator",
    engine: "quiltsize",
    badge: "Mattress Drop + Block Grid",
    shortTitle: "Block-to-Quilt Size & Mattress Drop Planner",
    h1: "Quilt Size & Block Layout Calculator (With Mattress Drop)",
    seoTitle: "Quilt Size Calculator – How Many Blocks for Twin, Queen & King",
    metaDescription:
      "Calculate exactly how many quilt blocks you need for Crib, Throw, Twin, Full, Queen, or King beds using real US mattress dimensions, side drop, and pillow tuck.",
    lead:
      "Standard size charts don't know if your mattress is a 10-inch low-profile platform or an 18-inch pillow-top! Enter your US mattress size, desired side overhang, pillow tuck, and block size to find the ideal rows × columns block grid.",
    presetsHtml: `
      <button type="button" class="preset-chip" data-preset='{"qs-mw":"28","qs-ml":"52","qs-drop":"6","qs-tuck":"0","qs-block":"10","qs-border":"2"}'>US Crib (28×52″)</button>
      <button type="button" class="preset-chip" data-preset='{"qs-mw":"39","qs-ml":"75","qs-drop":"14","qs-tuck":"6","qs-block":"12","qs-border":"3"}'>Twin (39×75″)</button>
      <button type="button" class="preset-chip" data-preset='{"qs-mw":"54","qs-ml":"75","qs-drop":"15","qs-tuck":"6","qs-block":"12","qs-border":"3"}'>Full / Double (54×75″)</button>
      <button type="button" class="preset-chip is-active" data-preset='{"qs-mw":"60","qs-ml":"80","qs-drop":"15","qs-tuck":"6","qs-block":"12","qs-border":"3"}'>Queen (60×80″)</button>
      <button type="button" class="preset-chip" data-preset='{"qs-mw":"76","qs-ml":"80","qs-drop":"16","qs-tuck":"6","qs-block":"12","qs-border":"4"}'>King (76×80″)</button>
      <button type="button" class="preset-chip" data-preset='{"qs-mw":"72","qs-ml":"84","qs-drop":"16","qs-tuck":"6","qs-block":"12","qs-border":"4"}'>Cal King (72×84″)</button>
    `,
    inputsHtml: `
      <div class="field">
        <label class="field__label" for="qs-mw">Mattress Top Width <span class="field__unit">in.</span></label>
        <input class="field__input" id="qs-mw" type="text" value="60" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="qs-ml">Mattress Top Length <span class="field__unit">in.</span></label>
        <input class="field__input" id="qs-ml" type="text" value="80" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="qs-drop">Side &amp; Foot Drop (Overhang) <span class="field__unit">in.</span></label>
        <input class="field__input" id="qs-drop" type="text" value="15" inputmode="decimal">
        <span class="field__hint">Usually mattress thickness + 2″ to 4″</span>
      </div>
      <div class="field">
        <label class="field__label" for="qs-tuck">Pillow Tuck Allowance <span class="field__unit">in.</span></label>
        <input class="field__input" id="qs-tuck" type="text" value="6" inputmode="decimal">
        <span class="field__hint">0″ for flat coverlet, 6″–10″ for pillow tuck</span>
      </div>
      <div class="field">
        <label class="field__label" for="qs-block">Finished Block Size <span class="field__unit">in.</span></label>
        <input class="field__input" id="qs-block" data-qparam="b" type="text" value="12" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="qs-sash">Finished Sashing Between Blocks <span class="field__unit">in.</span></label>
        <input class="field__input" id="qs-sash" type="text" value="0" inputmode="decimal">
      </div>
      <div class="field field--full">
        <label class="field__label" for="qs-border">Total Finished Border Width (Per Side) <span class="field__unit">in.</span></label>
        <input class="field__input" id="qs-border" type="text" value="3" inputmode="decimal">
      </div>
    `,
    articleHtml: `
      <h2>Why Modern American Mattresses Need Custom Quilt Drop Math</h2>
      <p>
        Thirty years ago, a standard Queen mattress in the United States was only 9 to 10 inches thick, so a classic <strong>86″ × 86″</strong> vintage quilt draped generously down to the bed rails. Today, luxury hybrid, memory foam, and pillow-top Queen and King mattresses routinely measure <strong>13 to 16 inches thick</strong>! Put an old-school 86-inch wide pattern on a 60-inch wide, 15-inch deep Queen pillow-top mattress, and the edges barely reach the bottom seam of the fitted sheet.
      </p>
      <p>
        Instead of guessing from outdated charts, always design from the mattress outward: measure the flat top surface (<code>Width × Length</code>), add <strong>twice your desired side drop</strong> to the width (left side + right side), and add <strong>one foot drop plus optional pillow tuck</strong> to the length (since the head of the bed sits against a headboard or wall and does not need floor overhang).
      </p>

      <div class="formula-box">
        <span class="formula-box__title">Custom Bed Size &amp; Block Grid Formula</span>
        Target Quilt Width = Mattress Width + (2 × Side Drop)<br>
        Target Quilt Length = Mattress Length + Foot Drop + Pillow Tuck (6″ to 10″)<br>
        Columns Needed = round((Target Width − 2 × Border + Sashing) ÷ (Finished Block + Sashing))<br>
        Rows Needed = round((Target Length − 2 × Border + Sashing) ÷ (Finished Block + Sashing))
      </div>

      <h2>How Many Quilt Blocks Make Each US Bed Size? (8″, 10″ &amp; 12″ Blocks)</h2>
      <p>
        Here is the fast block-count reference chart used across US quilt guilds (shown without borders; adding a 3″ to 5″ border lets you drop one full row and column of piecing!):
      </p>

      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>US Bed Size</th>
              <th>Mattress Top</th>
              <th>Recommended Finished Quilt</th>
              <th>8″ Blocks (Cols×Rows)</th>
              <th>10″ Blocks (Cols×Rows)</th>
              <th>12″ Blocks (Cols×Rows)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Baby / Crib</strong></td>
              <td>28″ × 52″</td>
              <td>36″ × 52″ to 40″ × 56″</td>
              <td>5 × 7 (<strong>35 blocks</strong>)</td>
              <td>4 × 5 (<strong>20 blocks</strong>)</td>
              <td>3 × 4 (<strong>12 blocks</strong>)</td>
            </tr>
            <tr>
              <td><strong>Couch Throw</strong></td>
              <td>—</td>
              <td>56″ × 70″ to 60″ × 72″</td>
              <td>7 × 9 (<strong>63 blocks</strong>)</td>
              <td>6 × 7 (<strong>42 blocks</strong>)</td>
              <td>5 × 6 (<strong>30 blocks</strong>)</td>
            </tr>
            <tr>
              <td><strong>Twin</strong></td>
              <td>39″ × 75″</td>
              <td>68″ × 88″</td>
              <td>8 × 11 (<strong>88 blocks</strong>)</td>
              <td>7 × 9 (<strong>63 blocks</strong>)</td>
              <td>6 × 7 (<strong>42 blocks</strong>)</td>
            </tr>
            <tr>
              <td><strong>Twin XL (Dorm)</strong></td>
              <td>39″ × 80″</td>
              <td>68″ × 94″</td>
              <td>8 × 12 (<strong>96 blocks</strong>)</td>
              <td>7 × 9 (<strong>63 blocks</strong>)</td>
              <td>6 × 8 (<strong>48 blocks</strong>)</td>
            </tr>
            <tr>
              <td><strong>Full / Double</strong></td>
              <td>54″ × 75″</td>
              <td>84″ × 90″</td>
              <td>10 × 11 (<strong>110 blocks</strong>)</td>
              <td>8 × 9 (<strong>72 blocks</strong>)</td>
              <td>7 × 8 (<strong>56 blocks</strong>)</td>
            </tr>
            <tr>
              <td><strong>Queen</strong></td>
              <td>60″ × 80″</td>
              <td>90″ × 96″ to 96″ × 100″</td>
              <td>12 × 12 (<strong>144 blocks</strong>)</td>
              <td>9 × 10 (<strong>90 blocks</strong>)</td>
              <td>8 × 8 (<strong>64 blocks</strong>)</td>
            </tr>
            <tr>
              <td><strong>Eastern King</strong></td>
              <td>76″ × 80″</td>
              <td>108″ × 96″ to 108″ × 102″</td>
              <td>13 × 12 (<strong>156 blocks</strong>)</td>
              <td>11 × 10 (<strong>110 blocks</strong>)</td>
              <td>9 × 8 (<strong>72 blocks</strong>)</td>
            </tr>
            <tr>
              <td><strong>California King</strong></td>
              <td>72″ × 84″</td>
              <td>104″ × 104″</td>
              <td>13 × 13 (<strong>169 blocks</strong>)</td>
              <td>10 × 10 (<strong>100 blocks</strong>)</td>
              <td>9 × 9 (<strong>81 blocks</strong>)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "How many 12-inch blocks do I need for a Queen quilt?",
        a: "Without sashing or borders, an 8 × 8 grid of 64 twelve-inch blocks makes a generous 96\" × 96\" Queen quilt. If you add a 2-inch sashing and a 4-inch outer border, you only need a 6 × 7 grid (42 blocks) to reach a roomy 90\" × 104\" Queen size!"
      },
      {
        q: "Account for quilting & washing shrinkage when sizing a bed quilt?",
        a: "Yes! Dense all-over quilting draws up a quilt by 2% to 3%, and the first warm wash and tumble dry shrinks unwashed 100% cotton batting and fabric by another 3% to 4%. Expect a 96\" × 96\" unwashed quilt to crinkle down to roughly 91\" × 91\" after laundering—so add 2 inches to your desired side drop if you love classic crinkle."
      },
      {
        q: "What is the standard US Twin XL college dorm quilt size?",
        a: "Twin XL dorm mattresses measure 39\" × 80\" (five inches longer than a regular Twin). A finished size of 66\" × 92\" to 70\" × 96\" gives generous warmth without dragging on narrow dorm room floors."
      },
      {
        q: "Why are King quilts often wider than they are long (e.g. 108\" × 96\")?",
        a: "An Eastern King mattress is nearly square (76\" wide × 80\" long), but the width requires TWO side drops (left and right = +32\"), whereas the length only needs ONE foot drop (+16\") because the top edge rests against the headboard. That naturally makes a properly fitted King quilt 10 to 12 inches wider than it is long!"
      },
      {
        q: "What is the safest quilt size for a baby crib vs. a toddler bed?",
        a: "Standard US crib mattresses measure 28\" × 52\". A 36\" × 52\" quilt fits neatly as a toddler coverlet or tummy-time play mat, while 40\" × 56\" gives extra growing room into preschool years."
      }
    ],
    relatedCalculators: [
      "quilt-border-sashing-calculator",
      "quilt-backing-calculator",
      "quilt-block-palette-planner"
    ],
    relatedGuides: [
      "standard-quilt-sizes-chart",
      "quilt-backing-yardage-chart",
      "quilt-binding-yardage-strip-chart"
    ]
  }
];
