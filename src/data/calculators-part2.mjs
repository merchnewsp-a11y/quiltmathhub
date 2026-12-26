/**
 * Calculators 6–10: Pre-Cut Yardage Converter, Fabric Piece Cutting Optimizer,
 * No-Waste Flying Geese Calculator, Quilt Pricing & Longarm Estimator, and
 * Interactive Quilt Block & Color Palette Studio.
 */
export const CALCULATORS_PART2 = [
  /* ========================================================================
     6. PRE-CUT & FAT QUARTER YARDAGE CONVERTER
     ======================================================================== */
  {
    slug: "precut-yardage-converter",
    engine: "precut",
    badge: "FQ / Jelly / Charm / Layer",
    shortTitle: "Pre-Cut & Fat Quarter Converter",
    h1: "Fat Quarter & Pre-Cut Fabric to Yardage Converter",
    seoTitle: "Fat Quarter to Yardage Converter – Jelly Roll, Charm & Layer Cake",
    metaDescription:
      "Convert Fat Quarters, Jelly Rolls (2.5\"), Charm Packs (5\"), Layer Cakes (10\"), and Fat Eighths to standard 42\" bolt yardage and square piece yields.",
    lead:
      "Substituting stash yardage for a pre-cut bundle—or splitting a Fat Quarter bundle across a bolt-yardage pattern? Convert exact usable square inches and square cutting yields instantly.",
    presetsHtml: `
      <button type="button" class="preset-chip is-active" data-preset='{"pc-type":"fq","pc-qty":"12","pc-sq":"5"}'>12 Fat Quarters</button>
      <button type="button" class="preset-chip" data-preset='{"pc-type":"jelly","pc-qty":"40","pc-sq":"2.5"}'>1 Jelly Roll (40 Strips)</button>
      <button type="button" class="preset-chip" data-preset='{"pc-type":"charm","pc-qty":"42","pc-sq":"5"}'>1 Charm Pack (42 Sq)</button>
      <button type="button" class="preset-chip" data-preset='{"pc-type":"layer","pc-qty":"42","pc-sq":"5"}'>1 Layer Cake (42 Sq)</button>
      <button type="button" class="preset-chip" data-preset='{"pc-type":"yard","pc-qty":"2.5","pc-sq":"5"}'>2 1/2 Yards Bolt Fabric</button>
    `,
    inputsHtml: `
      <div class="field field--full">
        <label class="field__label" for="pc-type">Source Pre-Cut or Yardage Type</label>
        <select class="field__select" id="pc-type">
          <option value="fq" selected>Fat Quarters (18″ × 21″ usable / 18″ × 22″ cut)</option>
          <option value="fe">Fat Eighths (9″ × 21″ usable)</option>
          <option value="jelly">Jelly Roll Strips (2 1/2″ × 42″ each — 40 per standard roll)</option>
          <option value="charm">Charm Pack Squares (5″ × 5″ each — 42 per standard pack)</option>
          <option value="layer">Layer Cake Squares (10″ × 10″ each — 42 per standard stack)</option>
          <option value="yard">Standard Bolt Yardage (36″ × 42″ usable WOF per yard)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="pc-qty">Quantity (Pieces, Strips, or Yards)</label>
        <input class="field__input" id="pc-qty" type="text" value="12" inputmode="decimal">
        <span class="field__hint">Enter 40 for a full Jelly Roll, 42 for Layer Cake</span>
      </div>
      <div class="field">
        <label class="field__label" for="pc-sq">Target Sub-Cut Square Size <span class="field__unit">in.</span></label>
        <input class="field__input" id="pc-sq" type="text" value="5" inputmode="decimal">
        <span class="field__hint">e.g., 2 1/2, 3 1/2, 4 1/2, or 5</span>
      </div>
    `,
    articleHtml: `
      <h2>Fat Quarter vs. Quarter Yard: Why Shape Matters as Much as Area</h2>
      <p>
        Both a <strong>Fat Quarter</strong> and a <strong>regular 1/4-yard cut off the bolt</strong> contain the exact same 378 to 396 square inches of cotton—yet they behave completely differently under a rotary cutter! When an employee at a fabric counter slices a regular 1/4 yard across a folded 42-inch bolt, you walk away with a long skinny ribbon measuring <strong>9″ × 42″</strong>. If your pattern calls for 10-inch Layer Cake squares or 9.5-inch large Star blocks, a regular 1/4-yard strip cannot cut even a single piece!
      </p>
      <p>
        A <strong>Fat Quarter</strong> is created by cutting a 1/2-yard piece (<code>18″ × 42″</code>) and slicing it vertically down the center fold so you get a chunky <strong>18″ × 21″ (or 18″ × 22″) rectangle</strong>. That generous 18-inch height lets you cut large 10-inch squares, wide appliqué motifs, and twelve clean 5-inch Charm squares without awkward narrow strip waste.
      </p>

      <div class="formula-box">
        <span class="formula-box__title">Standard US Pre-Cut Yardage Equivalents (42″ Usable WOF)</span>
        1 Standard Yard (36″ × 42″) = 1,512 usable sq. in. = 4 Fat Quarters<br>
        1 Jelly Roll (40 strips @ 2.5″ × 42″) = 4,200 sq. in. ≈ 2 3/4 Yards<br>
        1 Layer Cake (42 squares @ 10″ × 10″) = 4,200 sq. in. ≈ 2 3/4 to 3 Yards<br>
        1 Charm Pack (42 squares @ 5″ × 5″) = 1,050 sq. in. ≈ 3/4 Yard
      </div>

      <h2>Complete US Pre-Cut Bundles &amp; Sub-Cutting Yield Chart</h2>
      <p>
        Different American fabric houses use their own trademark nicknames (Moda invented <em>Jelly Roll</em>, <em>Charm Pack</em>, and <em>Layer Cake</em>; Robert Kaufman calls them <em>Roll Ups</em> and <em>Ten Squares</em>; Riley Blake calls them <em>Rolie Polies</em> and <em>10-Inch Stackers</em>), all sharing identical dimensions:
      </p>

      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>US Pre-Cut Name</th>
              <th>Piece Dimensions</th>
              <th>Standard Bundle Count</th>
              <th>Bolt Yardage Equivalent</th>
              <th>2.5″ Squares Yield</th>
              <th>5″ Squares Yield</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Mini Charm / Candy</strong></td>
              <td>2 1/2″ × 2 1/2″</td>
              <td>42 squares</td>
              <td><strong>1/4 yd</strong></td>
              <td>42 squares</td>
              <td>0</td>
            </tr>
            <tr>
              <td><strong>Charm Pack / 5″ Stacker</strong></td>
              <td>5″ × 5″</td>
              <td>42 squares</td>
              <td><strong>3/4 yd</strong></td>
              <td>168 squares (4 each)</td>
              <td>42 squares</td>
            </tr>
            <tr>
              <td><strong>Fat Eighth (FE)</strong></td>
              <td>9″ × 21″ usable</td>
              <td>Single cut</td>
              <td><strong>1/8 yd</strong> area</td>
              <td>24 squares (3 × 8)</td>
              <td>4 squares (1 × 4)</td>
            </tr>
            <tr>
              <td><strong>Fat Quarter (FQ)</strong></td>
              <td>18″ × 21″ usable</td>
              <td>Single cut</td>
              <td><strong>1/4 yd</strong> area</td>
              <td>56 squares (7 × 8)</td>
              <td>12 squares (3 × 4)</td>
            </tr>
            <tr>
              <td><strong>Jelly Roll / Rolie Polie</strong></td>
              <td>2 1/2″ × 42″</td>
              <td>40 strips</td>
              <td><strong>2 3/4 yd</strong></td>
              <td>640 squares (16/strip)</td>
              <td>0 (too narrow)</td>
            </tr>
            <tr>
              <td><strong>Layer Cake / 10″ Stacker</strong></td>
              <td>10″ × 10″</td>
              <td>42 squares</td>
              <td><strong>2 7/8 yd</strong></td>
              <td>672 squares (16 each)</td>
              <td>168 squares (4 each)</td>
            </tr>
            <tr>
              <td><strong>12-Piece FQ Bundle</strong></td>
              <td>18″ × 21″ each</td>
              <td>12 Fat Quarters</td>
              <td><strong>3 yd</strong></td>
              <td>672 squares</td>
              <td>144 squares</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="tip-callout">
        <strong>Never Pre-Wash Small Pre-Cuts!</strong> Pinked edges on Charm Packs, Jelly Rolls, and Layer Cakes are machine-notched to minimize fraying in the package, NOT in a washing machine agitator. Washing 2.5″ strips or 5″ squares creates a tangled bird's nest and shrinks pieces below usable size. Starch lightly while pressing dry instead!
      </div>
    `,
    faqs: [
      {
        q: "How many 5-inch Charm squares can I cut from one Fat Quarter?",
        a: "One standard 18\" × 21\" usable Fat Quarter yields exactly 12 five-inch Charm squares (3 across the 18-inch side by 4 along the 21-inch side). By contrast, a regular 9\" × 42\" quarter-yard strip only yields 8 five-inch squares!"
      },
      {
        q: "How many yards of fabric are in a 40-strip Jelly Roll?",
        a: "Forty 2.5-inch strips equal 100 vertical inches along the bolt (40 × 2.5\" = 100\"). Dividing 100 inches by 36 inches per yard equals 2.78 yards—so purchase 2 7/8 yards (or 3 yards for breathing room) when cutting your own Jelly Roll from yardage."
      },
      {
        q: "Should I measure from the valley or the peak of pinked pre-cut edges?",
        a: "Check your specific manufacturer before sewing your first seam! Moda generally cuts pinked edges so the 5-inch or 2.5-inch measurement falls near the inner valley (or midway up the tooth). Measure one square across with an acrylic ruler first, and stay consistent across your entire project."
      },
      {
        q: "How many Layer Cake squares equal 1 yard of 42-inch fabric?",
        a: "One yard of 42-inch usable fabric lets you cut three 10-inch WOF strips (30 inches of length, leaving a 6-inch leftover strip), and each 42-inch strip yields four 10-inch squares—giving 12 Layer Cake squares per whole yard. To cut a full 42-square Layer Cake off a single bolt, you need eleven 10-inch strips (110 inches = 3 1/8 yards)."
      },
      {
        q: "Can I replace Fat Quarters in a pattern with regular half-yard cuts?",
        a: "Yes! Because a half-yard cut measures 18\" × 42\", slicing a half-yard in half at the center fold literally creates two identical 18\" × 21\" Fat Quarters."
      }
    ],
    relatedCalculators: [
      "fabric-cutting-calculator",
      "hst-calculator",
      "quilt-size-block-calculator"
    ],
    relatedGuides: [
      "precut-fabric-dimensions-guide",
      "fat-quarter-cutting-yield-chart",
      "hst-cutting-chart-2-4-8-at-a-time"
    ]
  },

  /* ========================================================================
     7. FABRIC PIECE YIELD & STRIP CUTTING OPTIMIZER
     ======================================================================== */
  {
    slug: "fabric-cutting-calculator",
    engine: "cutting",
    badge: "90° Waste Optimizer",
    shortTitle: "Fabric Piece & Strip Cutting Optimizer",
    h1: "Fabric Piece Count & Strip Cutting Calculator",
    seoTitle: "Fabric Cutting Calculator – How Many Squares & Strips Per Yard",
    metaDescription:
      "Calculate how many squares, rectangles, or strips you can cut from any yardage or Fat Quarter. Automatically compares lengthwise vs. crosswise cuts to minimize waste.",
    lead:
      "Test whether turning your ruler 90 degrees squeezes extra patches out of your fabric! Compare crosswise vs. lengthwise strip sub-cutting and find the exact yardage required for any target piece count.",
    presetsHtml: `
      <button type="button" class="preset-chip is-active" data-preset='{"fc-fw":"42","fc-fl":"36","fc-pw":"4.5","fc-pl":"6.5","fc-need":"48"}'>1 Yard → 4.5×6.5″ Patches</button>
      <button type="button" class="preset-chip" data-preset='{"fc-fw":"21","fc-fl":"18","fc-pw":"3.5","fc-pl":"6.5","fc-need":"24"}'>Fat Quarter → 3.5×6.5″</button>
      <button type="button" class="preset-chip" data-preset='{"fc-fw":"42","fc-fl":"18","fc-pw":"5","fc-pl":"5","fc-need":"42"}'>1/2 Yard → 5″ Charms</button>
      <button type="button" class="preset-chip" data-preset='{"fc-fw":"42","fc-fl":"36","fc-pw":"2.5","fc-pl":"2.5","fc-need":"120"}'>1 Yard → 2.5″ Mini Squares</button>
    `,
    inputsHtml: `
      <div class="field">
        <label class="field__label" for="fc-fw">Available Fabric Width <span class="field__unit">in. (WOF)</span></label>
        <input class="field__input" id="fc-fw" type="text" value="42" inputmode="decimal">
        <span class="field__hint">42″ standard bolt, 21″ Fat Quarter</span>
      </div>
      <div class="field">
        <label class="field__label" for="fc-fl">Available Fabric Length <span class="field__unit">in.</span></label>
        <input class="field__input" id="fc-fl" type="text" value="36" inputmode="decimal">
        <span class="field__hint">36″ = 1 yd, 18″ = 1/2 yd or FQ</span>
      </div>
      <div class="field">
        <label class="field__label" for="fc-pw">Cut Piece Width <span class="field__unit">in.</span></label>
        <input class="field__input" id="fc-pw" type="text" value="4.5" inputmode="decimal">
        <span class="field__hint">Include 1/2″ seam allowance!</span>
      </div>
      <div class="field">
        <label class="field__label" for="fc-pl">Cut Piece Height <span class="field__unit">in.</span></label>
        <input class="field__input" id="fc-pl" type="text" value="6.5" inputmode="decimal">
      </div>
      <div class="field field--full">
        <label class="field__label" for="fc-need">Total Pieces Needed for Your Quilt <span class="field__unit">count</span></label>
        <input class="field__input" id="fc-need" type="number" min="1" value="48">
      </div>
    `,
    articleHtml: `
      <h2>How Rotating Rectangular Cuts 90 Degrees Saves Expensive Yardage</h2>
      <p>
        Whenever you cut non-square rectangles (such as <code>3 1/2″ × 6 1/2″</code> Rail Fence logs, Brick Quilt tiles, or background sashing rectangles), the order in which you slice your initial Width-of-Fabric strips directly determines how much cotton ends up in your scrap basket.
      </p>
      <p>
        Consider cutting <strong>4 1/2″ × 6 1/2″ rectangles</strong> from a 1-yard cut (<code>42″ wide × 36″ long</code>):
      </p>
      <ul>
        <li><strong>Option A (6 1/2″ strips × 4 1/2″ sub-cuts):</strong> Across 42″ WOF you get <code>floor(42 ÷ 4.5) = 9</code> pieces per strip, and along 36″ length you only fit <code>floor(36 ÷ 6.5) = 5</code> strips—yielding <strong>45 pieces</strong>.</li>
        <li><strong>Option B (4 1/2″ strips × 6 1/2″ sub-cuts):</strong> Along 36″ length you fit an exact <code>floor(36 ÷ 4.5) = 8</code> strips with zero lengthwise waste, and across 42″ WOF you get <code>floor(42 ÷ 6.5) = 6</code> pieces per strip—yielding <strong>48 pieces</strong>! Simply rotating your cutting orientation gave you 3 bonus patches free.</li>
      </ul>

      <div class="formula-box">
        <span class="formula-box__title">Strip-Then-Subcut Yardage Formula</span>
        Orientation A Yield = floor(Fabric Width ÷ Piece Width) × floor(Fabric Length ÷ Piece Height)<br>
        Orientation B Yield = floor(Fabric Width ÷ Piece Height) × floor(Fabric Length ÷ Piece Width)<br>
        Bolt Yardage Needed = ceil(Pieces Needed ÷ Pieces Per WOF Strip) × Strip Height ÷ 36
      </div>

      <h2>How Many Squares Are in 1 Yard, 1/2 Yard &amp; 1 Fat Quarter? (40″ vs. 42″ WOF)</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Cut Square Size</th>
              <th>Finished Size</th>
              <th>Per 42″ WOF Strip</th>
              <th>1 Fat Quarter (18×21″)</th>
              <th>1/2 Yard (18×42″)</th>
              <th>1 Full Yard (36×42″)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>2″ × 2″</strong></td>
              <td>1 1/2″</td>
              <td>21 squares</td>
              <td>90 squares</td>
              <td>189 squares</td>
              <td><strong>378 squares</strong></td>
            </tr>
            <tr>
              <td><strong>2 1/2″ × 2 1/2″</strong></td>
              <td>2″</td>
              <td>16 squares</td>
              <td>56 squares</td>
              <td>112 squares</td>
              <td><strong>224 squares</strong></td>
            </tr>
            <tr>
              <td><strong>3″ × 3″</strong></td>
              <td>2 1/2″</td>
              <td>14 squares</td>
              <td>42 squares</td>
              <td>84 squares</td>
              <td><strong>168 squares</strong></td>
            </tr>
            <tr>
              <td><strong>3 1/2″ × 3 1/2″</strong></td>
              <td>3″</td>
              <td>12 squares</td>
              <td>30 squares</td>
              <td>60 squares</td>
              <td><strong>120 squares</strong></td>
            </tr>
            <tr>
              <td><strong>4″ × 4″</strong></td>
              <td>3 1/2″</td>
              <td>10 squares</td>
              <td>20 squares</td>
              <td>40 squares</td>
              <td><strong>90 squares</strong></td>
            </tr>
            <tr>
              <td><strong>4 1/2″ × 4 1/2″</strong></td>
              <td>4″</td>
              <td>9 squares</td>
              <td>16 squares</td>
              <td>36 squares</td>
              <td><strong>72 squares</strong></td>
            </tr>
            <tr>
              <td><strong>5″ × 5″ (Charm)</strong></td>
              <td>4 1/2″</td>
              <td>8 squares</td>
              <td>12 squares</td>
              <td>24 squares</td>
              <td><strong>56 squares</strong></td>
            </tr>
            <tr>
              <td><strong>6 1/2″ × 6 1/2″</strong></td>
              <td>6″</td>
              <td>6 squares</td>
              <td>6 squares</td>
              <td>12 squares</td>
              <td><strong>30 squares</strong></td>
            </tr>
            <tr>
              <td><strong>10″ × 10″ (Layer)</strong></td>
              <td>9 1/2″</td>
              <td>4 squares</td>
              <td>2 squares</td>
              <td>4 squares</td>
              <td><strong>12 squares</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "Should I enter finished or unfinished patch measurements into the cutting calculator?",
        a: "Always enter the UNFINISHED cut size (which equals Finished Size + 1/2 inch for standard 1/4-inch seams on both sides). For example, if a block needs rectangles that finish at 2\" × 4\", enter 2.5 and 4.5 as your cut dimensions."
      },
      {
        q: "Does rotating rectangles 90 degrees affect directional fabric prints?",
        a: "Yes! Solid fabrics, blenders, dots, and non-directional florals can be rotated freely to maximize piece yield. If your fabric has a strict one-way directional motif (such as standing animals, upright stripes, or text), verify which way the motif runs across the bolt before choosing the rotated layout."
      },
      {
        q: "Why should I square up the fold edge before cutting WOF strips?",
        a: "Fabric often shifts slightly as it is wound onto cardboard bolts at the mill, creating a gentle 'V' or 'elbow' bend at the center fold if you cut straight off the bolt without straightening. Fold selvage-to-selvage until the cloth hangs without diagonal ripples, then take one clean 1/4-inch truing cut along the left edge before cutting your measured strips."
      },
      {
        q: "How much extra yardage should I add for a straightening cut and pre-wash shrinkage?",
        a: "Adding 2 to 3 inches (roughly 1/8 yard) onto any calculated bolt purchase easily covers your initial squaring-up cut plus typical 3% cotton shrinkage."
      },
      {
        q: "How many 2.5-inch strips are in 1 yard of fabric?",
        a: "Dividing 36 inches by 2.5 inches equals 14.4, which yields 14 full 2.5\" × 42\" strips from a cleanly cut 1-yard piece (leaving a 1-inch sliver for truing up)."
      }
    ],
    relatedCalculators: [
      "precut-yardage-converter",
      "hst-calculator",
      "flying-geese-calculator"
    ],
    relatedGuides: [
      "fat-quarter-cutting-yield-chart",
      "precut-fabric-dimensions-guide",
      "scant-quarter-inch-seam-guide"
    ]
  },

  /* ========================================================================
     8. NO-WASTE (4-AT-A-TIME) FLYING GEESE CALCULATOR
     ======================================================================== */
  {
    slug: "flying-geese-calculator",
    engine: "flyinggeese",
    badge: "No-Waste 4-at-a-Time",
    shortTitle: "No-Waste Flying Geese Calculator",
    h1: "Flying Geese Quilt Calculator (No-Waste 4-at-a-Time & Stitch-and-Flip)",
    seoTitle: "Flying Geese Calculator – No-Waste 4-at-a-Time Cutting Chart",
    metaDescription:
      "Calculate exact large Goose and small Sky square sizes for No-Waste 4-at-a-Time Flying Geese units (or traditional stitch-and-flip) with room to trim cleanly.",
    lead:
      "Stop throwing away scrap corner triangles! Compute the exact 1 large square + 4 small squares needed to batch-sew crisp 4-at-a-time Flying Geese for Sawtooth Stars, Dutchman's Puzzle, and geese borders.",
    presetsHtml: `
      <button type="button" class="preset-chip" data-preset='{"fg-w":"3","fg-qty":"16","fg-method":"nowaste","fg-mode":"trim"}'>1.5×3″ Mini Geese</button>
      <button type="button" class="preset-chip" data-preset='{"fg-w":"4","fg-qty":"16","fg-method":"nowaste","fg-mode":"trim"}'>2×4″ (8″ Sawtooth Star)</button>
      <button type="button" class="preset-chip is-active" data-preset='{"fg-w":"6","fg-qty":"24","fg-method":"nowaste","fg-mode":"trim"}'>3×6″ (12″ Sawtooth Star)</button>
      <button type="button" class="preset-chip" data-preset='{"fg-w":"8","fg-qty":"20","fg-method":"nowaste","fg-mode":"trim"}'>4×8″ (16″ Star Block)</button>
      <button type="button" class="preset-chip" data-preset='{"fg-w":"6","fg-qty":"12","fg-method":"trad","fg-mode":"exact"}'>3×6″ Stitch-and-Flip</button>
    `,
    inputsHtml: `
      <div class="field">
        <label class="field__label" for="fg-w">Finished Flying Geese Width <span class="field__unit">in.</span></label>
        <input class="field__input" id="fg-w" type="text" value="6" inputmode="decimal">
        <span class="field__hint">Height auto-sets to half width (e.g., 6″ wide = 3″ tall)</span>
      </div>
      <div class="field">
        <label class="field__label" for="fg-qty">Total Flying Geese Needed <span class="field__unit">units</span></label>
        <input class="field__input" id="fg-qty" type="number" min="1" value="24">
      </div>
      <div class="field">
        <label class="field__label" for="fg-method">Construction Method</label>
        <select class="field__select" id="fg-method">
          <option value="nowaste" selected>No-Waste 4-at-a-Time Method (Fastest, Zero Scrap)</option>
          <option value="trad">Traditional 1-at-a-Time Stitch &amp; Flip (Snowball Corners)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="fg-mode">Sizing Mode (4-at-a-Time)</label>
        <select class="field__select" id="fg-mode">
          <option value="trim" selected>Oversized Trim-Down (+1 1/2″ &amp; +1″ — Sharp Points!)</option>
          <option value="exact">Exact Textbook Math (+1 1/4″ &amp; +7/8″)</option>
        </select>
      </div>
      <div class="field field--full">
        <label class="field__label" for="fg-wof">Usable Fabric Width <span class="field__unit">WOF in.</span></label>
        <input class="field__input" id="fg-wof" type="text" value="42" inputmode="decimal">
      </div>
    `,
    articleHtml: `
      <h2>How the No-Waste 4-at-a-Time Flying Geese Formula Works</h2>
      <p>
        A classic <strong>Flying Geese unit</strong> is always twice as wide as it is tall when finished (for instance, a <code>6″ wide × 3″ tall</code> unit frames the four sides of a 12-inch Sawtooth Star block). In the older "stitch-and-flip" method, you sew small squares onto both ends of a rectangle and trim away the back corners—wasting up to 25% of your sky fabric in tiny unusable triangle cutoffs.
      </p>
      <p>
        The <strong>No-Waste 4-at-a-Time method</strong> eliminates all fabric waste while keeping <em>every single outer edge of the finished Flying Geese rectangle on the non-stretchy straight of grain</em>! You cut <strong>one large square</strong> for the center "Goose" triangle and <strong>four small squares</strong> for the "Sky" wings. Using our recommended <strong>Oversized Trim-Down math</strong> (<code>+1 1/2″</code> on the large square and <code>+1″</code> on the four small squares), you avoid tedious eighth-inch cuts and leave a crisp 1/8″ margin around every edge to square up to perfection, ensuring a razor-sharp 1/4″ seam allowance above the top goose point!
      </p>

      <div class="formula-box">
        <span class="formula-box__title">No-Waste 4-at-a-Time Flying Geese Formulas (Finished = H × W, where W = 2H)</span>
        Unfinished Trim-To Size = (H + 1/2″) tall × (W + 1/2″) wide<br>
        Oversized Trim-Friendly: Cut 1 Large Square @ (W + 1 1/2″) &amp; 4 Small Squares @ (H + 1″)<br>
        Exact Textbook Math: Cut 1 Large Square @ (W + 1 1/4″) &amp; 4 Small Squares @ (H + 7/8″)
      </div>

      <h2>Printable No-Waste Flying Geese Cutting Chart (Exact vs. Trim-Friendly)</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Finished Size (H × W)</th>
              <th>Trim Unit To</th>
              <th>Trim-Friendly Large Sq (+1.5″)</th>
              <th>Trim-Friendly 4 Small Sq (+1″)</th>
              <th>Exact Large Sq (+1.25″)</th>
              <th>Exact 4 Small Sq (+7/8″)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1″ × 2″</strong></td>
              <td>1 1/2″ × 2 1/2″</td>
              <td><strong>3 1/2″</strong></td>
              <td><strong>2″</strong></td>
              <td>3 1/4″</td>
              <td>1 7/8″</td>
            </tr>
            <tr>
              <td><strong>1 1/2″ × 3″</strong></td>
              <td>2″ × 3 1/2″</td>
              <td><strong>4 1/2″</strong></td>
              <td><strong>2 1/2″</strong></td>
              <td>4 1/4″</td>
              <td>2 3/8″</td>
            </tr>
            <tr>
              <td><strong>2″ × 4″</strong> (8″ Star)</td>
              <td>2 1/2″ × 4 1/2″</td>
              <td><strong>5 1/2″</strong></td>
              <td><strong>3″</strong></td>
              <td>5 1/4″</td>
              <td>2 7/8″</td>
            </tr>
            <tr>
              <td><strong>2 1/2″ × 5″</strong> (10″ Star)</td>
              <td>3″ × 5 1/2″</td>
              <td><strong>6 1/2″</strong></td>
              <td><strong>3 1/2″</strong></td>
              <td>6 1/4″</td>
              <td>3 3/8″</td>
            </tr>
            <tr>
              <td><strong>3″ × 6″</strong> (12″ Star)</td>
              <td>3 1/2″ × 6 1/2″</td>
              <td><strong>7 1/2″</strong></td>
              <td><strong>4″</strong></td>
              <td>7 1/4″</td>
              <td>3 7/8″</td>
            </tr>
            <tr>
              <td><strong>3 1/2″ × 7″</strong> (14″ Star)</td>
              <td>4″ × 7 1/2″</td>
              <td><strong>8 1/2″</strong></td>
              <td><strong>4 1/2″</strong></td>
              <td>8 1/4″</td>
              <td>4 3/8″</td>
            </tr>
            <tr>
              <td><strong>4″ × 8″</strong> (16″ Star)</td>
              <td>4 1/2″ × 8 1/2″</td>
              <td><strong>9 1/2″</strong></td>
              <td><strong>5″ (Charm!)</strong></td>
              <td>9 1/4″</td>
              <td>4 7/8″</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "Why do the two small squares overlap in the middle during step 1 of No-Waste Flying Geese?",
        a: "That slight center overlap (roughly 1/4 inch to 3/8 inch) is completely intentional and mathematically required! It creates the crucial 1/4-inch seam allowance above the peak of the goose triangle so your star points don't get chopped off when you sew rows together."
      },
      {
        q: "How do I keep from cutting off my Flying Geese top point when trimming?",
        a: "Always locate the X intersection of the two diagonal wing seams first. Align your ruler's 1/4-inch mark directly over that X peak before trimming the top horizontal edge—that guarantees a crisp 1/4-inch space above the point every single time."
      },
      {
        q: "When is traditional 1-at-a-time Stitch-and-Flip better than 4-at-a-time?",
        a: "Use traditional 1-at-a-time stitch-and-flip when making a scrappy quilt where every single Flying Geese unit uses a different center print (since 4-at-a-time always produces four identical center geese per set), or when working with directional stripes."
      },
      {
        q: "How many Flying Geese are in one Sawtooth Star quilt block?",
        a: "One Sawtooth Star block requires exactly 4 Flying Geese units—meaning a single No-Waste 4-at-a-Time set builds all four star points for one complete block!"
      },
      {
        q: "Can I use a Wing Clipper ruler with the Oversized Trim-Down setting?",
        a: "Yes! Our Oversized Trim-Friendly mode (+1 1/2\" on the large square and +1\" on the small squares) matches the exact cutting sizes used by Deb Tucker's Studio 180 Wing Clipper I ruler and Creative Grids Flying Geese trimmers."
      }
    ],
    relatedCalculators: [
      "hst-calculator",
      "quilt-block-palette-planner",
      "fabric-cutting-calculator"
    ],
    relatedGuides: [
      "flying-geese-no-waste-cutting-chart",
      "hst-cutting-chart-2-4-8-at-a-time",
      "scant-quarter-inch-seam-guide"
    ]
  },

  /* ========================================================================
     9. QUILT PRICING, COST & LONGARM ESTIMATOR
     ======================================================================== */
  {
    slug: "quilt-pricing-cost-calculator",
    engine: "pricing",
    badge: "Longarm $/sq.in. + Retail",
    shortTitle: "Quilt Cost, Pricing & Longarm Calculator",
    h1: "Quilt Pricing & Longarm Quilting Cost Calculator",
    seoTitle: "Quilt Pricing Calculator – Longarm Cost Per Square Inch & Etsy Price",
    metaDescription:
      "Calculate custom handmade quilt pricing and US longarm quilting fees by cents per square inch. Factor materials, batting, hourly sewing labor, and studio margin.",
    lead:
      "Whether you are budgeting for a professional longarm edge-to-edge pantograph or pricing a custom commission on Etsy, calculate exact square-inch quilting costs, materials, and fair retail margins.",
    presetsHtml: `
      <button type="button" class="preset-chip" data-preset='{"pr-w":"36","pr-l":"52","pr-fab":"45","pr-bat":"16","pr-rate":"0.025","pr-hrs":"7","pr-wage":"22"}'>Baby Commission (36×52″)</button>
      <button type="button" class="preset-chip is-active" data-preset='{"pr-w":"60","pr-l":"72","pr-fab":"95","pr-bat":"32","pr-rate":"0.025","pr-hrs":"14","pr-wage":"22"}'>Throw Quilt (60×72″)</button>
      <button type="button" class="preset-chip" data-preset='{"pr-w":"90","pr-l":"95","pr-fab":"185","pr-bat":"52","pr-rate":"0.028","pr-hrs":"28","pr-wage":"24"}'>Queen Edge-to-Edge (90×95″)</button>
      <button type="button" class="preset-chip" data-preset='{"pr-w":"90","pr-l":"95","pr-fab":"210","pr-bat":"58","pr-rate":"0.055","pr-hrs":"34","pr-wage":"25"}'>Queen Custom Heirloom</button>
    `,
    inputsHtml: `
      <div class="field">
        <label class="field__label" for="pr-w">Finished Quilt Width <span class="field__unit">in.</span></label>
        <input class="field__input" id="pr-w" data-qparam="w" type="text" value="60" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="pr-l">Finished Quilt Length <span class="field__unit">in.</span></label>
        <input class="field__input" id="pr-l" data-qparam="l" type="text" value="72" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="pr-fab">Top, Backing &amp; Binding Fabric <span class="field__unit">USD</span></label>
        <input class="field__input" id="pr-fab" type="text" value="95" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="pr-bat">Batting, Thread &amp; Blades <span class="field__unit">USD</span></label>
        <input class="field__input" id="pr-bat" type="text" value="32" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="pr-rate">Longarm Quilting Rate <span class="field__unit">USD / sq. in.</span></label>
        <select class="field__select" id="pr-rate">
          <option value="0">$0.00 (Quilted Yourself on Domestic Machine)</option>
          <option value="0.02">$0.020 / sq. in. (Light Open Edge-to-Edge Pantograph)</option>
          <option value="0.025" selected>$0.025 / sq. in. (US Average Medium E2E Pantograph)</option>
          <option value="0.032">$0.032 / sq. in. (Dense Modern Edge-to-Edge)</option>
          <option value="0.05">$0.050 / sq. in. (Semi-Custom Borders &amp; Blocks)</option>
          <option value="0.08">$0.080 / sq. in. (Heirloom Custom Ruler &amp; Feather Work)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="pr-hrs">Cutting, Piecing &amp; Binding Time <span class="field__unit">hours</span></label>
        <input class="field__input" id="pr-hrs" type="text" value="14" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="pr-wage">Your Hourly Sewing Rate <span class="field__unit">USD / hr</span></label>
        <input class="field__input" id="pr-wage" type="text" value="22" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="pr-markup">Overhead, Etsy Fees &amp; Margin <span class="field__unit">%</span></label>
        <input class="field__input" id="pr-markup" type="text" value="20" inputmode="decimal">
      </div>
    `,
    articleHtml: `
      <h2>How US Longarm Quilters Charge (Cents Per Square Inch Explained)</h2>
      <p>
        Across the United States, professional longarm quilting studios price their services by multiplying your quilt top's <strong>finished width × finished length</strong> to find the total <strong>square inches</strong>, then multiplying by a tier rate based on stitch density and complexity. For example, a <code>60″ × 72″</code> throw measures <strong>4,320 square inches</strong>. At the national average edge-to-edge (E2E) computerized pantograph rate of <strong>$0.025 (2.5 cents) per square inch</strong>, the quilting fee alone is <strong>$108.00</strong>—before batting, thread charges, or backing preparation!
      </p>
      <p>
        When makers underprice custom memory quilts, T-shirt quilts, or heirloom wedding commissions, it is almost always because they forget to include longarm fees, rotary blades, machine depreciation, binding time (2 to 4 hours by itself!), and marketplace transaction fees (Etsy + payment processing takes roughly 9.5% to 10%).
      </p>

      <div class="formula-box">
        <span class="formula-box__title">Professional Handmade Quilt Pricing Formula</span>
        Quilt Square Inches = Finished Width × Finished Length<br>
        Longarm Quilting Fee = Max(Studio Minimum ~$45–$55, Square Inches × Rate Per Sq. In.)<br>
        Break-Even Cost = (Fabric + Batting + Thread + Longarm Fee) + (Hours × Hourly Wage)<br>
        Sustainable Retail Price = Break-Even Cost × (1 + Studio Overhead &amp; Fee Markup %)
      </div>

      <h2>US Longarm Quilting Cost &amp; Custom Quilt Retail Benchmark Table</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Quilt Size</th>
              <th>Square Inches</th>
              <th>Light E2E ($0.020)</th>
              <th>Standard E2E ($0.025)</th>
              <th>Semi-Custom ($0.050)</th>
              <th>Typical US Handmade Retail Range</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Crib (36″ × 52″)</strong></td>
              <td>1,872 sq. in.</td>
              <td>$45–$50 min.</td>
              <td>$47–$55 min.</td>
              <td>$94</td>
              <td><strong>$185 – $320</strong></td>
            </tr>
            <tr>
              <td><strong>Throw (60″ × 72″)</strong></td>
              <td>4,320 sq. in.</td>
              <td>$86.40</td>
              <td><strong>$108.00</strong></td>
              <td>$216.00</td>
              <td><strong>$390 – $650</strong></td>
            </tr>
            <tr>
              <td><strong>Twin (68″ × 86″)</strong></td>
              <td>5,848 sq. in.</td>
              <td>$116.96</td>
              <td><strong>$146.20</strong></td>
              <td>$292.40</td>
              <td><strong>$525 – $850</strong></td>
            </tr>
            <tr>
              <td><strong>Full (84″ × 90″)</strong></td>
              <td>7,560 sq. in.</td>
              <td>$151.20</td>
              <td><strong>$189.00</strong></td>
              <td>$378.00</td>
              <td><strong>$680 – $1,100</strong></td>
            </tr>
            <tr>
              <td><strong>Queen (90″ × 95″)</strong></td>
              <td>8,550 sq. in.</td>
              <td>$171.00</td>
              <td><strong>$213.75</strong></td>
              <td>$427.50</td>
              <td><strong>$790 – $1,450+</strong></td>
            </tr>
            <tr>
              <td><strong>King (108″ × 96″)</strong></td>
              <td>10,368 sq. in.</td>
              <td>$207.36</td>
              <td><strong>$259.20</strong></td>
              <td>$518.40</td>
              <td><strong>$950 – $1,850+</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "Do longarm quilters measure the quilt top or the larger backing to calculate square inches?",
        a: "Standard US industry practice is to calculate square inches from the finished quilt TOP dimensions (Width × Length), not the 8-inch oversized backing—though most longarm studios enforce a $45 to $55 minimum machine-loading fee on small baby quilts or table runners."
      },
      {
        q: "Why don't people just use '3 times materials cost' to price handmade quilts?",
        a: "The '3× materials' shortcut fails badly on intricate patchwork! A complex Judy Niemeyer paper-pieced quilt or tiny 2-inch postage-stamp scrap quilt might use the same $160 of cotton as a giant fast-sewn 10-inch Layer Cake quilt, yet take 45 extra hours of skilled labor. Always separate materials from actual hours worked."
      },
      {
        q: "How much extra do longarm studios charge to attach quilt binding?",
        a: "Most longarm studios charge by the linear perimeter inch to attach binding: typically $0.10 to $0.15 per linear inch to machine-stitch binding to the front only, or $0.22 to $0.30 per linear inch for complete machine binding front-and-back (roughly $60 to $90 on a Throw quilt)."
      },
      {
        q: "How much deposit should I collect on a custom T-shirt or memory quilt commission?",
        a: "Always require a non-refundable 50% deposit (or 100% of materials + longarm fees, whichever is greater) alongside a written size and colorway sign-off before cutting into sentimental clothing or ordering custom yardage."
      },
      {
        q: "Is batting cheaper to buy from my longarm quilter or bring myself?",
        a: "Purchasing batting directly off your longarm quilter's commercial roll is very often the same price or cheaper than retail packaged batting—and ensures it is crease-free and verified to stitch cleanly on their specific machine tension."
      }
    ],
    relatedCalculators: [
      "quilt-backing-calculator",
      "quilt-binding-calculator",
      "quilt-size-block-calculator"
    ],
    relatedGuides: [
      "how-to-price-handmade-quilts-us",
      "preparing-quilt-for-longarm-quilter",
      "standard-quilt-sizes-chart"
    ]
  },

  /* ========================================================================
     10. INTERACTIVE QUILT BLOCK & COLOR PALETTE PLANNER STUDIO
     ======================================================================== */
  {
    slug: "quilt-block-palette-planner",
    engine: "planner",
    badge: "Visual Block Studio",
    shortTitle: "Interactive Quilt Block & Color Planner",
    h1: "Interactive Quilt Block & Color Palette Yardage Studio",
    seoTitle: "Quilt Block & Color Planner – Live Layout Preview & Yardage Estimator",
    metaDescription:
      "Preview classic American quilt blocks (Sawtooth Star, Nine-Patch, Churn Dash, Pinwheel, Log Cabin) in custom color palettes and auto-calculate fabric yardage per color.",
    lead:
      "Audition heritage or custom colorways across a repeating multi-block quilt top before cutting a single strip—then send your finished quilt dimensions straight to our Backing and Binding calculators with one click.",
    presetsHtml: `
      <button type="button" class="swatch-btn is-active" data-palette="#FAF7F2,#B64B2B,#2C4C7E">
        <span class="swatch-dots"><span class="swatch-dot" style="background:#FAF7F2"></span><span class="swatch-dot" style="background:#B64B2B"></span><span class="swatch-dot" style="background:#2C4C7E"></span></span>
        Shenandoah Terracotta
      </button>
      <button type="button" class="swatch-btn" data-palette="#F8F9FA,#1E3A5F,#6E92B8">
        <span class="swatch-dots"><span class="swatch-dot" style="background:#F8F9FA"></span><span class="swatch-dot" style="background:#1E3A5F"></span><span class="swatch-dot" style="background:#6E92B8"></span></span>
        Blue Ridge Indigo
      </button>
      <button type="button" class="swatch-btn" data-palette="#FDF9F0,#376C52,#C98A24">
        <span class="swatch-dots"><span class="swatch-dot" style="background:#FDF9F0"></span><span class="swatch-dot" style="background:#376C52"></span><span class="swatch-dot" style="background:#C98A24"></span></span>
        Prairie Sage &amp; Mustard
      </button>
      <button type="button" class="swatch-btn" data-palette="#F6F4F2,#2B2D35,#C46D7E">
        <span class="swatch-dots"><span class="swatch-dot" style="background:#F6F4F2"></span><span class="swatch-dot" style="background:#2B2D35"></span><span class="swatch-dot" style="background:#C46D7E"></span></span>
        Modern Charcoal &amp; Rose
      </button>
    `,
    inputsHtml: `
      <div class="field field--full">
        <label class="field__label" for="pl-pattern">Classic American Block Pattern</label>
        <select class="field__select" id="pl-pattern">
          <option value="sawtooth" selected>Sawtooth Star (Center Square + 4 Flying Geese)</option>
          <option value="ninepatch">Classic Nine-Patch (3×3 Beginner Grid)</option>
          <option value="churndash">Churn Dash (Monkey Wrench Heritage Block)</option>
          <option value="pinwheel">Pinwheel Star (4 Half-Square Triangles)</option>
          <option value="logcabin">Courthouse Steps / Log Cabin Frame</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="pl-size">Finished Block Size <span class="field__unit">in.</span></label>
        <select class="field__select" id="pl-size">
          <option value="6">6″ × 6″</option>
          <option value="8">8″ × 8″</option>
          <option value="9">9″ × 9″ (Divisible by 3 for 9-Patch/Churn Dash)</option>
          <option value="10">10″ × 10″</option>
          <option value="12" selected>12″ × 12″ (Universal US Standard)</option>
          <option value="16">16″ × 16″ (Oversized Modern)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="pl-sash">Inner Sashing Width <span class="field__unit">in.</span></label>
        <select class="field__select" id="pl-sash">
          <option value="0">0″ (Edge-to-Edge Secondary Pattern!)</option>
          <option value="1.5" selected>1 1/2″ Finished (Cut 2″ Strips)</option>
          <option value="2">2″ Finished (Cut 2 1/2″ Jelly Roll Strips)</option>
          <option value="2.5">2 1/2″ Finished (Cut 3″ Strips)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="pl-cols">Blocks Across <span class="field__unit">2–10</span></label>
        <input class="field__input" id="pl-cols" type="number" min="2" max="10" value="5">
      </div>
      <div class="field">
        <label class="field__label" for="pl-rows">Blocks Down <span class="field__unit">2–12</span></label>
        <input class="field__input" id="pl-rows" type="number" min="2" max="12" value="6">
      </div>
      <div class="field">
        <label class="field__label" for="pl-c1">Fabric A (Background)</label>
        <input class="field__input" id="pl-c1" type="color" value="#FAF7F2" style="padding:0.25rem;height:48px;cursor:pointer;">
      </div>
      <div class="field">
        <label class="field__label" for="pl-c2">Fabric B (Primary Accent)</label>
        <input class="field__input" id="pl-c2" type="color" value="#B64B2B" style="padding:0.25rem;height:48px;cursor:pointer;">
      </div>
      <div class="field field--full">
        <label class="field__label" for="pl-c3">Fabric C (Star Points / Contrast)</label>
        <input class="field__input" id="pl-c3" type="color" value="#2C4C7E" style="padding:0.25rem;height:48px;cursor:pointer;">
      </div>
    `,
    articleHtml: `
      <h2>Why Color Value Matters More Than Hue When Designing a Quilt Top</h2>
      <p>
        Every experienced quilt guild teacher has a saying: <em>"Color gets all the credit, while Value does all the work."</em> You can buy the prettiest designer floral collection in the shop, yet if your star points (Fabric C) and background cotton (Fabric A) share the exact same medium visual lightness ("value"), your intricate Sawtooth Star points vanish into mush from six feet away!
      </p>
      <p>
        Use the live repeater studio above to test two critical design choices before cutting into yardage:
      </p>
      <ol>
        <li><strong>High-Contrast Value Separation:</strong> Pair a crisp light neutral background (unbleached muslin, warm cream, soft linen, or pale chambray) against saturated medium-dark accents so triangles pop cleanly across the room.</li>
        <li><strong>Sashing vs. Edge-to-Edge Secondary Motifs:</strong> Toggle the <em>Inner Sashing Width</em> dropdown between <code>0″</code> and <code>1 1/2″</code>. Without sashing, abutting Churn Dash, Nine-Patch, or Pinwheel blocks create unexpected secondary chains across block seams; adding sashing frames each block like artwork in a gallery.</li>
      </ol>

      <h2>Unit Cutting Recipes for 12″ × 12″ Classic American Quilt Blocks</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>12″ Finished Block</th>
              <th>Grid Math</th>
              <th>Background Cuts (Per Block)</th>
              <th>Primary &amp; Contrast Cuts (Per Block)</th>
              <th>Linked Unit Calculator</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Sawtooth Star</strong></td>
              <td>4 × 4 grid (3″ units)</td>
              <td>Four 3 1/2″ corner sq + 4 No-Waste 4″ Sky sq</td>
              <td>One 6 1/2″ center sq + One 7 1/2″ large Goose sq</td>
              <td><a href="/flying-geese-calculator/">Flying Geese Tool</a></td>
            </tr>
            <tr>
              <td><strong>Classic Nine-Patch</strong></td>
              <td>3 × 3 grid (4″ units)</td>
              <td>Four 4 1/2″ × 4 1/2″ squares (or strip-piece!)</td>
              <td>Four 4 1/2″ Primary sq + One 4 1/2″ Center sq</td>
              <td><a href="/fabric-cutting-calculator/">Piece Yield Tool</a></td>
            </tr>
            <tr>
              <td><strong>Churn Dash</strong></td>
              <td>3 × 3 grid (4″ units)</td>
              <td>One 4 1/2″ center + Two 5″ HST sq + Two 2 1/2″×10″ strips</td>
              <td>Two 5″ HST sq + Two 2 1/2″×10″ rail strips</td>
              <td><a href="/hst-calculator/">HST Calculator</a></td>
            </tr>
            <tr>
              <td><strong>Pinwheel Star</strong></td>
              <td>2 × 2 grid (6″ units)</td>
              <td>Two 7″ × 7″ HST starting squares</td>
              <td>One 7″ Fabric B sq + One 7″ Fabric C sq</td>
              <td><a href="/hst-calculator/">HST Calculator</a></td>
            </tr>
            <tr>
              <td><strong>Courthouse Steps</strong></td>
              <td>Center + 2 log rounds</td>
              <td>Four light logs (2 1/2″ wide strips)</td>
              <td>One 4 1/2″ hearth sq + Eight dark logs (2 1/2″ wide)</td>
              <td><a href="/precut-yardage-converter/">Jelly Roll Tool</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "How do I test fabric contrast using my smartphone at the quilt shop?",
        a: "Line up your three bolts or Fat Quarters side-by-side under shop lighting, snap a photo on your phone, and edit the photo filter to Black & White (Mono/Noir). If two fabrics turn the exact same shade of medium gray in black-and-white, your star points will blend into the background!"
      },
      {
        q: "Which finished block size divides most cleanly without awkward 1/8-inch fractions?",
        a: "The 12-inch finished block is the undisputed champion of American patchwork because 12 divides evenly by 2 (6\" units), 3 (4\" Nine-Patch/Churn Dash units), 4 (3\" Sawtooth Star / Four-Patch units), and 6 (2\" miniature grids)!"
      },
      {
        q: "Does the Block Studio yardage estimate include seam allowances?",
        a: "Yes—our per-color yardage estimator incorporates a generous 38% piecing, seam-allowance, and sub-cutting waste buffer based on 42-inch usable Width of Fabric, rounded up to the nearest 1/8 yard."
      },
      {
        q: "Can I strip-piece Nine-Patch and Churn Dash blocks to save cutting time?",
        a: "Absolutely! Instead of cutting individual 4.5-inch squares for twenty Nine-Patch blocks, sew long 4.5\" × 42\" WOF strips together in A-B-A and B-C-B sets, press flat, and slice crosswise into 4.5-inch segments—cutting sewing time by over 60%."
      },
      {
        q: "How do I pass my Block Studio quilt size into the Backing and Binding tools?",
        a: "Click the blue quick-send buttons right below your cutting checklist ('Send to Backing Calculator' or 'Send to Binding Calculator')—your exact finished width and length automatically carry over in the URL!"
      }
    ],
    relatedCalculators: [
      "hst-calculator",
      "flying-geese-calculator",
      "quilt-backing-calculator",
      "quilt-border-sashing-calculator"
    ],
    relatedGuides: [
      "standard-quilt-sizes-chart",
      "hst-cutting-chart-2-4-8-at-a-time",
      "flying-geese-no-waste-cutting-chart"
    ]
  }
];
