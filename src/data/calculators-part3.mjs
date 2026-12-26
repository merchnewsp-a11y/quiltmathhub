/**
 * Calculators 11–15: High-Intent Specialty US Quilting Calculators
 * (On-Point Diagonal Setting Triangles, T-Shirt & SF101 Memory Quilt,
 * Flannel Rag Quilt Fringe, Hexagon EPP, and Log Cabin Strip Calculator).
 */
export const CALCULATORS_PART3 = [
  /* ========================================================================
     11. ON-POINT (DIAGONAL SET) QUILT & SETTING TRIANGLES CALCULATOR
     ======================================================================== */
  {
    slug: "on-point-quilt-calculator",
    engine: "onpoint",
    badge: "Diagonal Set × 1.414",
    shortTitle: "On-Point Quilt & Setting Triangles Calculator",
    h1: "On-Point Quilt & Setting Triangles Calculator (Side & Corner Math)",
    seoTitle: "On-Point Quilt Calculator – Side & Corner Setting Triangles Chart",
    metaDescription:
      "Calculate finished diagonal quilt dimensions, alternate filler blocks, and exact straight-grain Side (QST) and Corner (HST) setting triangle square sizes.",
    lead:
      "Rotating patchwork blocks 45 degrees on point makes a quilt nearly 41% wider per column—and requires Quarter-Square Side Triangles so stretchy bias edges never land on the outside border!",
    presetsHtml: `
      <button type="button" class="preset-chip" data-preset='{"op-block":"6","op-cols":"5","op-rows":"6","op-mode":"trim"}'>6″ Blocks (5×6 Throw)</button>
      <button type="button" class="preset-chip" data-preset='{"op-block":"8","op-cols":"4","op-rows":"5","op-mode":"trim"}'>8″ Blocks (4×5 Throw)</button>
      <button type="button" class="preset-chip is-active" data-preset='{"op-block":"10","op-cols":"4","op-rows":"5","op-mode":"trim"}'>10″ Blocks (4×5 Twin)</button>
      <button type="button" class="preset-chip" data-preset='{"op-block":"12","op-cols":"5","op-rows":"5","op-mode":"trim"}'>12″ Blocks (5×5 Queen)</button>
      <button type="button" class="preset-chip" data-preset='{"op-block":"9","op-cols":"6","op-rows":"6","op-mode":"trim"}'>9″ Blocks (6×6 Queen)</button>
    `,
    inputsHtml: `
      <div class="field">
        <label class="field__label" for="op-block">Finished Block Size <span class="field__unit">in.</span></label>
        <input class="field__input" id="op-block" type="text" value="10" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="op-mode">Triangle Sizing Mode</label>
        <select class="field__select" id="op-mode">
          <option value="trim" selected>Oversized Trim-Friendly (+1 1/2″ &amp; +1 1/8″)</option>
          <option value="exact">Exact Textbook Math (+1 1/4″ &amp; +7/8″)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="op-cols">Diagonal Columns Across</label>
        <input class="field__input" id="op-cols" type="number" min="2" max="15" value="4">
      </div>
      <div class="field">
        <label class="field__label" for="op-rows">Diagonal Rows Down</label>
        <input class="field__input" id="op-rows" type="number" min="2" max="15" value="5">
      </div>
      <div class="field field--full">
        <label class="field__label" for="op-wof">Usable Fabric Width <span class="field__unit">WOF in.</span></label>
        <input class="field__input" id="op-wof" type="text" value="42" inputmode="decimal">
      </div>
    `,
    articleHtml: `
      <h2>Why Side Setting Triangles Must Be Cut Twice Diagonally (QST)</h2>
      <p>
        Setting traditional square blocks <strong>on point</strong> (tilted 45 degrees like diamonds) instantly elevates even simple Nine-Patch or Layer Cake squares into an heirloom medallion look. However, the single worst mistake you can make on a diagonal quilt is cutting a square once diagonally (an HST) for your side setting triangles! Doing so puts unstable 45-degree bias fabric along the entire outer perimeter of your quilt top, causing wavy, stretched edges that ripple uncontrollably on a longarm frame.
      </p>
      <p>
        Instead, <strong>Side Setting Triangles are always cut as Quarter-Square Triangles (an X cut yielding 4 triangles per large square)</strong> so the long hypotenuse running down the outside edge of the quilt stays on the crisp, non-stretchy straight grain. Conversely, the four <strong>Corner Setting Triangles</strong> have their short legs on the outside corner of the quilt—so corner squares are sliced <strong>only once diagonally (yielding 2 corner HSTs per square)</strong> to keep straight grain framing every corner!
      </p>

      <div class="formula-box">
        <span class="formula-box__title">Exact US On-Point Quilt &amp; Setting Triangle Formulas (Finished Block = B)</span>
        Diagonal Block Span = B × √2 (B × 1.4142)<br>
        Total Full Blocks = (Cols × Rows) Primary + ((Cols − 1) × (Rows − 1)) Alternate Blocks<br>
        Side Setting Square (Cut Twice Diagonally for 4 QSTs) = (B × 1.4142) + 1 1/4″ exact (or + 1 1/2″ to trim)<br>
        Corner Setting Square (Cut Once Diagonally for 2 HSTs) = (B ÷ 1.4142) + 7/8″ exact (or + 1 1/8″ to trim)
      </div>

      <h2>Printable On-Point Side &amp; Corner Setting Triangle Chart (4″ to 16″ Blocks)</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Finished Block</th>
              <th>Diagonal Width</th>
              <th>Side Square (Exact +1.25″)</th>
              <th>Side Square (Trim +1.5″)</th>
              <th>Corner Sq (Exact +7/8″)</th>
              <th>Corner Sq (Trim +1.125″)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>4″</strong></td><td>5.66″</td><td>7″ sq</td><td><strong>7 1/4″ sq</strong></td><td>3 3/4″ sq</td><td><strong>4″ sq</strong></td></tr>
            <tr><td><strong>5″</strong></td><td>7.07″</td><td>8 3/8″ sq</td><td><strong>8 5/8″ sq</strong></td><td>4 1/2″ sq</td><td><strong>4 3/4″ sq</strong></td></tr>
            <tr><td><strong>6″</strong></td><td>8.49″</td><td>9 3/4″ sq</td><td><strong>10″ sq</strong></td><td>5 1/8″ sq</td><td><strong>5 3/8″ sq</strong></td></tr>
            <tr><td><strong>8″</strong></td><td>11.31″</td><td>12 5/8″ sq</td><td><strong>12 7/8″ sq</strong></td><td>6 5/8″ sq</td><td><strong>6 7/8″ sq</strong></td></tr>
            <tr><td><strong>9″</strong></td><td>12.73″</td><td>14″ sq</td><td><strong>14 1/4″ sq</strong></td><td>7 1/4″ sq</td><td><strong>7 1/2″ sq</strong></td></tr>
            <tr><td><strong>10″</strong></td><td>14.14″</td><td>15 3/8″ sq</td><td><strong>15 5/8″ sq</strong></td><td>8″ sq</td><td><strong>8 1/4″ sq</strong></td></tr>
            <tr><td><strong>12″</strong></td><td>16.97″</td><td>18 1/4″ sq</td><td><strong>18 1/2″ sq</strong></td><td>9 3/8″ sq</td><td><strong>9 5/8″ sq</strong></td></tr>
            <tr><td><strong>16″</strong></td><td>22.63″</td><td>23 7/8″ sq</td><td><strong>24 1/8″ sq</strong></td><td>12 1/4″ sq</td><td><strong>12 1/2″ sq</strong></td></tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "Why does an on-point 4 × 5 quilt need 32 full blocks instead of 20?",
        a: "When you set 4 diamond blocks across by 5 down, diamond-shaped spaces open up in the interior valleys between every four touching corners! Those interior spaces require (4 − 1) × (5 − 1) = 12 full alternate blocks (often plain background squares or secondary blocks), bringing the total to 20 + 12 = 32 blocks."
      },
      {
        q: "Why should I leave setting triangles slightly oversized until the diagonal rows are sewn together?",
        a: "Oversized setting triangles act as a built-in safety buffer! After all diagonal rows are joined and pressed, lay a long 24-inch ruler along the perimeter of the quilt top leaving an exact 1/4-inch seam allowance past the outer block points—producing laser-straight quilt edges every single time."
      },
      {
        q: "Can I cut 12-inch block Side Setting Squares from a Fat Quarter?",
        a: "Notice that a 12-inch block requires an 18 1/4\" to 18 1/2\" Side Setting Square, while a standard unwashed Fat Quarter is only 18\" tall! Always buy regular bolt yardage (at least 5/8 yard per row of squares) when cutting side setting triangles for 12-inch or larger on-point blocks."
      }
    ],
    relatedCalculators: ["quilt-size-block-calculator", "hst-calculator", "quilt-backing-calculator"],
    relatedGuides: ["on-point-setting-triangles-chart", "qst-hourglass-cutting-chart", "standard-quilt-sizes-chart"]
  },

  /* ========================================================================
     12. T-SHIRT & MEMORY QUILT + PELLON SF101 INTERFACING CALCULATOR
     ======================================================================== */
  {
    slug: "t-shirt-quilt-calculator",
    engine: "tshirt",
    badge: "T-Shirts + SF101 Yardage",
    shortTitle: "T-Shirt Quilt & Interfacing Calculator",
    h1: "T-Shirt & Memory Quilt Layout & Fusible Interfacing Calculator",
    seoTitle: "T-Shirt Quilt Calculator – How Many Shirts & Pellon SF101 Yardage",
    metaDescription:
      "Calculate how many T-shirts you need for a Throw, Twin, Full, or Queen memory quilt plus exact Pellon SF101 woven fusible interfacing, sashing, and border yardage.",
    lead:
      "Stretchy cotton-jersey T-shirts warp out of square without woven fusible backing. Compute exact shirt counts, 20-inch or 45-inch Pellon SF101 stabilizer yardage, and sashing strips.",
    presetsHtml: `
      <button type="button" class="preset-chip" data-preset='{"ts-cols":"3","ts-rows":"4","ts-panel":"12","ts-sash":"2","ts-border":"3","ts-sf":"20"}'>12 Shirts (Lap 46×60″)</button>
      <button type="button" class="preset-chip is-active" data-preset='{"ts-cols":"4","ts-rows":"5","ts-panel":"12","ts-sash":"2","ts-border":"3","ts-sf":"20"}'>20 Shirts (Grad Throw 60×74″)</button>
      <button type="button" class="preset-chip" data-preset='{"ts-cols":"4","ts-rows":"6","ts-panel":"14","ts-sash":"2","ts-border":"4","ts-sf":"20"}'>24 Shirts (Twin XL Dorm)</button>
      <button type="button" class="preset-chip" data-preset='{"ts-cols":"5","ts-rows":"6","ts-panel":"14","ts-sash":"2","ts-border":"4","ts-sf":"45"}'>30 Shirts (Queen 45″ Bolt)</button>
    `,
    inputsHtml: `
      <div class="field">
        <label class="field__label" for="ts-cols">Shirts Across <span class="field__unit">columns</span></label>
        <input class="field__input" id="ts-cols" type="number" min="2" max="10" value="4">
      </div>
      <div class="field">
        <label class="field__label" for="ts-rows">Shirts Down <span class="field__unit">rows</span></label>
        <input class="field__input" id="ts-rows" type="number" min="2" max="12" value="5">
      </div>
      <div class="field">
        <label class="field__label" for="ts-panel">Finished Shirt Graphic Block <span class="field__unit">in.</span></label>
        <select class="field__select" id="ts-panel">
          <option value="10">10″ × 10″ (Youth / Pocket Logos)</option>
          <option value="12" selected>12″ × 12″ (Standard Adult Tees — Cut 12.5″)</option>
          <option value="14">14″ × 14″ (Large Back Graphics — Cut 14.5″)</option>
          <option value="15">15″ × 15″ (XL Jersey Numbers — Cut 15.5″)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="ts-sf">Fusible Interfacing Bolt Width</label>
        <select class="field__select" id="ts-sf">
          <option value="20" selected>20″ Bolt (Standard Pellon SF101 Shape-Flex)</option>
          <option value="44">44″–45″ Wide Woven Fusible Bolt</option>
          <option value="58">58″–60″ Tricot Knit Fusible Interfacing</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="ts-sash">Finished Cotton Sashing Width <span class="field__unit">in.</span></label>
        <input class="field__input" id="ts-sash" type="text" value="2" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="ts-border">Finished Outer Border Width <span class="field__unit">in.</span></label>
        <input class="field__input" id="ts-border" type="text" value="3" inputmode="decimal">
      </div>
    `,
    articleHtml: `
      <h2>Why Pellon SF101 Bolt Width (20″ vs. 45″) Changes Your Interfacing Budget</h2>
      <p>
        Standard <strong>Pellon SF101 Shape-Flex</strong>—America's favorite 100% cotton woven fusible interfacing for T-shirt quilts because it gives stretchy knit jersey the exact crispness of quilting cotton—comes off a narrow <strong>20-inch wide bolt</strong>! Because each 12-inch finished T-shirt panel needs a <strong>13″ × 13″ square of interfacing</strong> fused onto the back <em>before</em> trimming to <code>12 1/2″</code>, you can only fit <strong>ONE square across a 20-inch bolt</strong> (leaving a 7-inch side strip you can fuse together in pairs or save for pocket logos).
      </p>
      <p>
        For a classic <strong>20-shirt High School Graduation Throw</strong>, twenty 13-inch squares stacked down a 20-inch bolt require <code>20 × 13″ = 260 inches</code>, which equals <strong>7 1/4 yards</strong> of 20-inch SF101! Knowing that exact yardage ahead of time lets you buy a discounted 10-yard bulk bolt online instead of running back to the craft store mid-weekend.
      </p>

      <h2>How Many T-Shirts Make Each US Quilt Size? (12″ vs. 14″ Blocks + 2″ Sashing)</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Target Quilt Type</th>
              <th>12″ Shirt Panels (+2″ Sash, 3″ Border)</th>
              <th>Finished Size (12″)</th>
              <th>20″ SF101 Needed</th>
              <th>14″ Shirt Panels (+2″ Sash, 4″ Border)</th>
              <th>Finished Size (14″)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Lap / Stadium</strong></td><td>3 × 4 (<strong>12 shirts</strong>)</td><td>46″ × 60″</td><td>4 3/8 yd</td><td>3 × 3 (<strong>9 shirts</strong>)</td><td>54″ × 54″</td></tr>
            <tr><td><strong>Grad Couch Throw</strong></td><td>4 × 5 (<strong>20 shirts</strong>)</td><td>60″ × 74″</td><td><strong>7 1/4 yd</strong></td><td>3 × 4 (<strong>12 shirts</strong>)</td><td>54″ × 70″</td></tr>
            <tr><td><strong>Twin / Dorm XL</strong></td><td>5 × 6 (<strong>30 shirts</strong>)</td><td>74″ × 88″</td><td><strong>10 7/8 yd</strong></td><td>4 × 5 (<strong>20 shirts</strong>)</td><td>70″ × 86″</td></tr>
            <tr><td><strong>Full / Double</strong></td><td>6 × 6 (<strong>36 shirts</strong>)</td><td>88″ × 88″</td><td><strong>13 yd</strong></td><td>5 × 5 (<strong>25 shirts</strong>)</td><td>86″ × 86″</td></tr>
            <tr><td><strong>Queen</strong></td><td>6 × 7 (<strong>42 shirts</strong>)</td><td>88″ × 102″</td><td><strong>15 1/4 yd</strong></td><td>5 × 6 (<strong>30 shirts</strong>)</td><td>86″ × 102″</td></tr>
          </tbody>
        </table>
      </div>

      <div class="tip-callout">
        <strong>Skip Fabric Softener &amp; Never Iron Rubber Graphics Directly!</strong> Wash T-shirts in regular detergent with <em>zero</em> liquid fabric softener or dryer sheets before fusing—silicone softener coating blocks fusible adhesive from bonding! Always press from the back using a damp pressing cloth or Teflon sheet so plastisol screen-printed ink never melts onto your iron soleplate.
      </div>
    `,
    faqs: [
      {
        q: "Does both the front AND back of one T-shirt count as 1 panel or 2 panels?",
        a: "Each graphic side you cut counts as 1 panel! If a varsity jersey or concert shirt has a small chest crest on the front and a large tour list on the back, that single T-shirt yields 2 quilt panels—so 10 two-sided shirts easily fill a 20-panel Graduation Throw."
      },
      {
        q: "Should I use woven cotton fusible (Pellon SF101) or non-woven papery interfacing?",
        a: "Always choose 100% cotton woven fusible (like Pellon SF101 Shape-Flex) or ultra-lightweight fusible Tricot knit! Stiff non-woven paper-style craft interfacings feel crunchy, crease permanently after washing, and lose softness on a cuddle quilt."
      },
      {
        q: "Why fuse interfacing BEFORE rotary cutting the T-shirt to 12.5 inches?",
        a: "If you try to rotary-cut raw unstabilized T-shirt jersey first, the blade drags and stretches the knit out of shape so your square rebounds crookedly. Fusing a rough 13-inch stabilizer square onto the shirt first turns it as firm as paper so your 12.5-inch acrylic square trim is razor straight."
      }
    ],
    relatedCalculators: ["quilt-backing-calculator", "quilt-border-sashing-calculator", "quilt-pricing-cost-calculator"],
    relatedGuides: ["t-shirt-quilt-sizes-interfacing-guide", "how-to-price-handmade-quilts-us", "standard-quilt-sizes-chart"]
  },

  /* ========================================================================
     13. FLANNEL RAG QUILT YARDAGE & FRINGE SEAM CALCULATOR
     ======================================================================== */
  {
    slug: "rag-quilt-calculator",
    engine: "rag",
    badge: "3-Layer Flannel Fringe",
    shortTitle: "Flannel Rag Quilt Calculator",
    h1: "Flannel Rag Quilt Yardage & Fringe Seam Calculator",
    seoTitle: "Rag Quilt Calculator – Flannel Squares, Inner Batting & Yardage Chart",
    metaDescription:
      "Calculate exact top flannel, backing flannel, and recessed inner batting square counts and yardage for cozy self-binding US rag quilts with 1/2\" or 5/8\" fringe.",
    lead:
      "Rag quilts skip traditional backing frames and binding altogether! Compute all three square layers—including smaller recessed batting squares that stay cleanly hidden inside your clipped fringe.",
    presetsHtml: `
      <button type="button" class="preset-chip" data-preset='{"rg-w":"36","rg-l":"48","rg-sq":"6","rg-seam":"0.5","rg-wof":"40"}'>Baby Crib (36×48″ @ 6″)</button>
      <button type="button" class="preset-chip is-active" data-preset='{"rg-w":"50","rg-l":"64","rg-sq":"8","rg-seam":"0.5","rg-wof":"40"}'>Plush Throw (48×64″ @ 8″)</button>
      <button type="button" class="preset-chip" data-preset='{"rg-w":"64","rg-l":"88","rg-sq":"8","rg-seam":"0.5","rg-wof":"40"}'>Twin Dorm (64×88″ @ 8″)</button>
      <button type="button" class="preset-chip" data-preset='{"rg-w":"90","rg-l":"96","rg-sq":"9","rg-seam":"0.625","rg-wof":"40"}'>Queen (90×99″ @ 9″)</button>
    `,
    inputsHtml: `
      <div class="field">
        <label class="field__label" for="rg-w">Target Quilt Width <span class="field__unit">in.</span></label>
        <input class="field__input" id="rg-w" type="text" value="50" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="rg-l">Target Quilt Length <span class="field__unit">in.</span></label>
        <input class="field__input" id="rg-l" type="text" value="64" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="rg-sq">Finished Block Grid Size <span class="field__unit">in.</span></label>
        <select class="field__select" id="rg-sq">
          <option value="5">5″ Finished (Cut 6″ Outer Squares)</option>
          <option value="6">6″ Finished (Cut 7″ Outer Squares)</option>
          <option value="7">7″ Finished (Cut 8″ Outer Squares)</option>
          <option value="8" selected>8″ Finished (Cut 9″ Outer — Best 40″ Flannel Yield)</option>
          <option value="9">9″ Finished (Cut 10″ Outer — Layer Cake Friendly!)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="rg-seam">Exposed Fringe Seam Width</label>
        <select class="field__select" id="rg-seam">
          <option value="0.5" selected>1/2″ Seam (Standard Cozy Chenille Bloom)</option>
          <option value="0.625">5/8″ Seam (Extra-Deep Shaggy Flannel Fringe)</option>
        </select>
      </div>
      <div class="field field--full">
        <label class="field__label" for="rg-wof">Usable Flannel Bolt Width <span class="field__unit">WOF in.</span></label>
        <input class="field__input" id="rg-wof" type="text" value="40" inputmode="decimal">
        <span class="field__hint">Cotton flannel shrinks more than broadcloth—40″ WOF is safest!</span>
      </div>
    `,
    articleHtml: `
      <h2>The 3-Layer Rag Quilt Secret: Keep Batting Out of the Fringe Seam!</h2>
      <p>
        Because every block in a <strong>rag quilt</strong> is quilted individually as a mini 3-layer sandwich (Top Flannel + Middle Layer + Backing Flannel) before sewing blocks wrong-sides together with exposed front seams, beginners only need a basic domestic machine—no longarming and no separate binding!
      </p>
      <p>
        The key to professional-looking chenille fringe is sizing your <strong>inner middle squares 1/2 inch smaller than the finished block size</strong> (meaning <code>1 1/2 inches smaller</code> than your outer flannel squares when sewing a 1/2-inch fringe seam). That keeps lumpy white cotton batting completely out of the exposed seam allowance so your sewing machine glides easily over four layers of flannel instead of six, and zero white batting pokes out of your colored fringe!
      </p>

      <h2>Printable Flannel Rag Quilt Cutting &amp; Yardage Chart (1/2″ Fringe Seam, 40″ Flannel WOF)</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Rag Quilt Size</th>
              <th>8″ Finished Grid</th>
              <th>Cut 9″ Outer Flannel</th>
              <th>Cut 7.5″ Inner Batting</th>
              <th>Top Flannel Yardage</th>
              <th>Back Flannel Yardage</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Baby (40″ × 48″)</strong></td><td>5 × 6 (<strong>30 blocks</strong>)</td><td>30 top + 30 back (9″)</td><td>30 inner (7.5″)</td><td><strong>2 1/4 yd</strong></td><td><strong>2 1/4 yd</strong></td></tr>
            <tr><td><strong>Throw (48″ × 64″)</strong></td><td>6 × 8 (<strong>48 blocks</strong>)</td><td>48 top + 48 back (9″)</td><td>48 inner (7.5″)</td><td><strong>3 yd</strong></td><td><strong>3 yd</strong></td></tr>
            <tr><td><strong>Large Throw (56″ × 72″)</strong></td><td>7 × 9 (<strong>63 blocks</strong>)</td><td>63 top + 63 back (9″)</td><td>63 inner (7.5″)</td><td><strong>4 yd</strong></td><td><strong>4 yd</strong></td></tr>
            <tr><td><strong>Twin (64″ × 88″)</strong></td><td>8 × 11 (<strong>88 blocks</strong>)</td><td>88 top + 88 back (9″)</td><td>88 inner (7.5″)</td><td><strong>5 1/2 yd</strong></td><td><strong>5 1/2 yd</strong></td></tr>
            <tr><td><strong>Queen (88″ × 96″)</strong></td><td>11 × 12 (<strong>132 blocks</strong>)</td><td>132 top + 132 back (9″)</td><td>132 inner (7.5″)</td><td><strong>8 1/4 yd</strong></td><td><strong>8 1/4 yd</strong></td></tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "Can I use a third layer of flannel in the middle instead of cotton batting?",
        a: "Yes! Using an inexpensive solid cream or gray flannel square inside the middle of each sandwich creates a wonderfully weighted, drapey, all-season couch throw—and if a millimeter of middle fabric ever peeks out, it fringes right alongside the outer layers."
      },
      {
        q: "How do I wash a rag quilt the first time without clogging my home washer drain?",
        a: "Shake the clipped quilt vigorouly outdoors over grass for two minutes first, then take it to a commercial laundromat front-loader for its very first wash and high-air dryer cycle, cleaning the lint screen halfway through drying! By the second wash, shedding drops by 90% and is completely safe for home machines."
      },
      {
        q: "What scissors save your hands from blisters when snipping hundreds of rag seams?",
        a: "Invest $16 in spring-loaded Rag Quilt Snips (such as Fiskars Softouch Micro-Tip or Heritage Rag Snips)—the internal spring opens the blades automatically after every squeeze, cutting snipping time in half."
      }
    ],
    relatedCalculators: ["fabric-cutting-calculator", "precut-yardage-converter", "quilt-pricing-cost-calculator"],
    relatedGuides: ["flannel-rag-quilt-size-chart", "standard-quilt-sizes-chart", "quilt-batting-loft-fiber-comparison"]
  },

  /* ========================================================================
     14. HEXAGON & ENGLISH PAPER PIECING (EPP) YARDAGE CALCULATOR
     ======================================================================== */
  {
    slug: "hexagon-quilt-calculator",
    engine: "hexagon",
    badge: "EPP Hexie Side Math",
    shortTitle: "Hexagon & EPP Yardage Calculator",
    h1: "Hexagon Quilt & English Paper Piecing (EPP) Yardage Calculator",
    seoTitle: "Hexagon Quilt Calculator – EPP Paper Sizes, Count & Fabric Chart",
    metaDescription:
      "Calculate how many English Paper Piecing (EPP) hexagons you need for any quilt size, translate side length vs. flat-to-flat height, and find exact square cut yardage.",
    lead:
      "American EPP paper packs are always measured by ONE single side edge—not total width! Enter your hexie side measurement and quilt size to get total paper counts and basting square yardage.",
    presetsHtml: `
      <button type="button" class="preset-chip" data-preset='{"hx-side":"0.75","hx-w":"36","hx-l":"48","hx-baste":"0.375"}'>3/4″ Hexies (Baby Quilt)</button>
      <button type="button" class="preset-chip is-active" data-preset='{"hx-side":"1","hx-w":"50","hx-l":"64","hx-baste":"0.375"}'>1″ Classic Hexies (Throw)</button>
      <button type="button" class="preset-chip" data-preset='{"hx-side":"1.5","hx-w":"60","hx-l":"72","hx-baste":"0.375"}'>1 1/2″ Hexies (60×72″ Throw)</button>
      <button type="button" class="preset-chip" data-preset='{"hx-side":"2","hx-w":"90","hx-l":"95","hx-baste":"0.375"}'>2″ Large Hexies (Queen)</button>
    `,
    inputsHtml: `
      <div class="field">
        <label class="field__label" for="hx-side">Hexagon Single Side Length <span class="field__unit">in.</span></label>
        <select class="field__select" id="hx-side">
          <option value="0.5">1/2″ Side (1″ Point-to-Point Miniature)</option>
          <option value="0.75">3/4″ Side (1 1/2″ Point-to-Point)</option>
          <option value="1" selected>1″ Side (2″ Point-to-Point — Most Popular US EPP)</option>
          <option value="1.25">1 1/4″ Side (2 1/2″ Point-to-Point — Charm Friendly!)</option>
          <option value="1.5">1 1/2″ Side (3″ Point-to-Point)</option>
          <option value="2">2″ Side (4″ Point-to-Point — Layer Cake Friendly!)</option>
          <option value="2.5">2 1/2″ Side (5″ Point-to-Point — Modern Machine Hexie)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="hx-baste">Basting Seam Allowance</label>
        <select class="field__select" id="hx-baste">
          <option value="0.25">1/4″ Allowance (Tight Fussy-Cutting)</option>
          <option value="0.375" selected>3/8″ Allowance (Recommended Glue/Thread Basting)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="hx-w">Target Quilt Width <span class="field__unit">in.</span></label>
        <input class="field__input" id="hx-w" type="text" value="50" inputmode="decimal">
      </div>
      <div class="field">
        <label class="field__label" for="hx-l">Target Quilt Length <span class="field__unit">in.</span></label>
        <input class="field__input" id="hx-l" type="text" value="64" inputmode="decimal">
      </div>
      <div class="field field--full">
        <label class="field__label" for="hx-wof">Usable Fabric Width <span class="field__unit">WOF in.</span></label>
        <input class="field__input" id="hx-wof" type="text" value="42" inputmode="decimal">
      </div>
    `,
    articleHtml: `
      <h2>Side Length vs. Flat-to-Flat vs. Point-to-Point Hexagon Math</h2>
      <p>
        Nothing derails an <strong>English Paper Piecing (EPP)</strong> Grandmother's Flower Garden project faster than ordering the wrong paper templates online! In the United States, paper template brands (Paper Pieces, Tales of Cloth, Moda) label hexagons strictly by the <strong>length of one of the six outer sides (S)</strong>:
      </p>
      <ul>
        <li><strong>Point-to-Point Width:</strong> Always equals exactly <code>2 × Side Length</code> (a 1-inch hexagon measures <strong>2 inches</strong> from left point to right point).</li>
        <li><strong>Flat-to-Flat Height:</strong> Always equals <code>√3 × Side Length (1.732 × S)</code> (a 1-inch hexagon stands <strong>1.73 inches</strong> tall from flat bottom to flat top).</li>
        <li><strong>Honeycomb Interlocking Grid Step:</strong> Because adjacent columns nest into one another's side valleys, each new column only adds <code>1.5 × Side Length</code> to your quilt's horizontal width!</li>
      </ul>

      <h2>Printable EPP Hexagon Size, Pre-Cut Fit &amp; Throw Count Table (3/8″ Baste Allowance)</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Hexie Side (US Label)</th>
              <th>Point-to-Point</th>
              <th>Flat-to-Flat</th>
              <th>Fabric Square to Cut</th>
              <th>Pre-Cut Fit</th>
              <th>Hexies for 50×64″ Throw</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>1/2″ Side</strong></td><td>1″</td><td>0.87″</td><td>1 3/4″ sq</td><td>Mini Charm (1 each)</td><td>~2,560 hexies</td></tr>
            <tr><td><strong>3/4″ Side</strong></td><td>1 1/2″</td><td>1.30″</td><td>2 1/4″ sq</td><td>2.5″ Jelly Roll / Mini Charm!</td><td>~1,150 hexies</td></tr>
            <tr><td><strong>1″ Side</strong></td><td>2″</td><td>1.73″</td><td><strong>2 3/4″ sq</strong></td><td>Layer Cake (9 per 10″ sq)</td><td><strong>~665 hexies</strong></td></tr>
            <tr><td><strong>1 1/4″ Side</strong></td><td>2 1/2″</td><td>2.17″</td><td><strong>3 1/4″ sq</strong></td><td>5″ Charm (1) / Layer (9)</td><td>~420 hexies</td></tr>
            <tr><td><strong>1 1/2″ Side</strong></td><td>3″</td><td>2.60″</td><td><strong>3 3/4″ sq</strong></td><td>5″ Charm Square (1 each)</td><td><strong>~295 hexies</strong></td></tr>
            <tr><td><strong>2″ Side</strong></td><td>4″</td><td>3.46″</td><td><strong>4 3/4″ sq</strong></td><td><strong>5″ Charm Pack Perfect Fit!</strong></td><td><strong>~171 hexies</strong></td></tr>
            <tr><td><strong>2 1/2″ Side</strong></td><td>5″</td><td>4.33″</td><td>5 3/4″ sq</td><td>Fat Quarter (9 per FQ)</td><td>~112 hexies</td></tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "Which hexagon paper size fits a 5-inch Charm Pack with zero waste?",
        a: "A 2-inch side hexagon (which measures 4 inches point-to-point) requires a 4 3/4\" fabric square—making 5-inch Charm Pack squares an effortless grab-and-baste match with zero rotary sub-cutting!"
      },
      {
        q: "Which hexagon size works best with 2.5-inch Jelly Roll strips or Mini Charms?",
        a: "A 3/4-inch side hexagon (1.5\" point-to-point) uses a 2 1/4\" to 2 1/2\" square, letting you baste straight from 2.5-inch Mini Charm squares or sub-cut 16 squares per Jelly Roll strip."
      },
      {
        q: "How many hexagons are in one Grandmother's Flower Garden rosette?",
        a: "A single 1-round flower uses 7 hexagons (1 center + 6 petals). Adding a second outer garden path round adds 12 more hexagons (19 total per full medallion)."
      }
    ],
    relatedCalculators: ["precut-yardage-converter", "fabric-cutting-calculator", "quilt-backing-calculator"],
    relatedGuides: ["precut-fabric-dimensions-guide", "fat-quarter-cutting-yield-chart", "standard-quilt-sizes-chart"]
  },

  /* ========================================================================
     15. LOG CABIN QUILT BLOCK STRIP & YARDAGE CALCULATOR
     ======================================================================== */
  {
    slug: "log-cabin-quilt-calculator",
    engine: "logcabin",
    badge: "Jelly Roll & Custom Logs",
    shortTitle: "Log Cabin Block Strip & Yardage Calculator",
    h1: "Log Cabin Quilt Block Strip Lengths & Yardage Calculator",
    seoTitle: "Log Cabin Quilt Calculator – Light & Dark Strip Cutting Chart",
    metaDescription:
      "Calculate exact center chimney square yardage, Light and Dark WOF strip counts, and round-by-round log cut lengths for any size Log Cabin quilt block.",
    lead:
      "Building traditional half-light / half-dark Log Cabin blocks from stash strips or 2.5-inch Jelly Rolls? Get exact round-by-round log cut lengths and total strip yardage.",
    presetsHtml: `
      <button type="button" class="preset-chip" data-preset='{"lc-center":"2","lc-log":"1","lc-rounds":"3","lc-blocks":"35"}'>8″ Finished (1.5″ Cut Strips)</button>
      <button type="button" class="preset-chip is-active" data-preset='{"lc-center":"3","lc-log":"1.5","lc-rounds":"3","lc-blocks":"20"}'>12″ Classic (2″ Cut Strips)</button>
      <button type="button" class="preset-chip" data-preset='{"lc-center":"2","lc-log":"2","lc-rounds":"3","lc-blocks":"20"}'>14″ Jelly Roll (2.5″ Strips!)</button>
      <button type="button" class="preset-chip" data-preset='{"lc-center":"2.5","lc-log":"1.25","lc-rounds":"4","lc-blocks":"30"}'>12.5″ 4-Round Heirloom</button>
    `,
    inputsHtml: `
      <div class="field">
        <label class="field__label" for="lc-center">Finished Center Chimney <span class="field__unit">in.</span></label>
        <input class="field__input" id="lc-center" type="text" value="3" inputmode="decimal">
        <span class="field__hint">Cut size = Finished + 1/2″</span>
      </div>
      <div class="field">
        <label class="field__label" for="lc-log">Finished Log Strip Width <span class="field__unit">in.</span></label>
        <select class="field__select" id="lc-log">
          <option value="1">1″ Finished (Cut 1 1/2″ Honey Bun Strips)</option>
          <option value="1.25">1 1/4″ Finished (Cut 1 3/4″ Strips)</option>
          <option value="1.5" selected>1 1/2″ Finished (Cut 2″ Strips)</option>
          <option value="2">2″ Finished (Cut 2 1/2″ Jelly Roll Strips!)</option>
          <option value="2.5">2 1/2″ Finished (Cut 3″ Wide Logs)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="lc-rounds">Full Light/Dark Rounds <span class="field__unit">1–5</span></label>
        <select class="field__select" id="lc-rounds">
          <option value="2">2 Rounds (8 Logs per Block)</option>
          <option value="3" selected>3 Rounds (12 Logs per Block — Traditional)</option>
          <option value="4">4 Rounds (16 Logs per Block)</option>
          <option value="5">5 Rounds (20 Logs per Block)</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="lc-blocks">Total Blocks to Make</label>
        <input class="field__input" id="lc-blocks" type="number" min="1" value="20">
      </div>
      <div class="field field--full">
        <label class="field__label" for="lc-wof">Usable Fabric Width <span class="field__unit">WOF in.</span></label>
        <input class="field__input" id="lc-wof" type="text" value="42" inputmode="decimal">
      </div>
    `,
    articleHtml: `
      <h2>Why Dark Logs Always Require More Yardage Than Light Logs</h2>
      <p>
        A classic error when shopping for a <strong>Log Cabin quilt</strong> (such as Barn Raising, Straight Furrows, or Sunshine &amp; Shadow layouts) is buying equal yardage of light and dark fabrics! Because you spiral outward from the center red hearth square—always sewing the <strong>two Light logs first and the two Dark logs second</strong> in every round—each dark log spans a wider block edge than the light logs sewn right before it. Across a 3-round 12-inch block, the dark half consumes roughly <strong>22% to 28% more linear strip footage</strong> than the light half!
      </p>

      <div class="formula-box">
        <span class="formula-box__title">Log Cabin Finished Block Formula</span>
        Finished Block Width = Finished Center Square + (2 × Number of Rounds × Finished Log Width)<br>
        Example: 3″ Finished Center + (2 × 3 Rounds × 1.5″ Logs) = 3″ + 9″ = 12″ Finished Block!
      </div>

      <h2>Printable 12-Inch Log Cabin Cut Lengths (3″ Finished Hearth, 1.5″ Finished Logs)</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Piecing Step</th>
              <th>Color Placement</th>
              <th>Exact Cut Dimensions (Includes 1/4″ Seams)</th>
              <th>Unit Measures After Pressing</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Center Hearth</strong></td><td>Red / Accent Square</td><td><strong>3 1/2″ × 3 1/2″</strong></td><td>3 1/2″ × 3 1/2″</td></tr>
            <tr><td><strong>Round 1 — Log 1 &amp; 2</strong></td><td>Light Top &amp; Right</td><td>2″ × <strong>3 1/2″</strong>, then 2″ × <strong>5″</strong></td><td>5″ × 5″</td></tr>
            <tr><td><strong>Round 1 — Log 3 &amp; 4</strong></td><td>Dark Bottom &amp; Left</td><td>2″ × <strong>5″</strong>, then 2″ × <strong>6 1/2″</strong></td><td>6 1/2″ × 6 1/2″</td></tr>
            <tr><td><strong>Round 2 — Log 5 &amp; 6</strong></td><td>Light Top &amp; Right</td><td>2″ × <strong>6 1/2″</strong>, then 2″ × <strong>8″</strong></td><td>8″ × 8″</td></tr>
            <tr><td><strong>Round 2 — Log 7 &amp; 8</strong></td><td>Dark Bottom &amp; Left</td><td>2″ × <strong>8″</strong>, then 2″ × <strong>9 1/2″</strong></td><td>9 1/2″ × 9 1/2″</td></tr>
            <tr><td><strong>Round 3 — Log 9 &amp; 10</strong></td><td>Light Top &amp; Right</td><td>2″ × <strong>9 1/2″</strong>, then 2″ × <strong>11″</strong></td><td>11″ × 11″</td></tr>
            <tr><td><strong>Round 3 — Log 11 &amp; 12</strong></td><td>Dark Bottom &amp; Left</td><td>2″ × <strong>11″</strong>, then 2″ × <strong>12 1/2″</strong></td><td><strong>12 1/2″ × 12 1/2″</strong> (12″ Fin.)</td></tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "Why did Pioneers put a red or yellow square in the center of American Log Cabin blocks?",
        a: "In 19th-century American quilt lore, a red center square symbolized the warm glowing hearth fire at the heart of the cabin, while a bright yellow center square represented a welcoming lantern burning in the window!"
      },
      {
        q: "Should I pre-cut every single log length or chain-piece onto long strips and trim?",
        a: "Pre-cutting exact log lengths (as calculated above) prevents 'wonky cabin twist'! When quilters sew unmeasured long strips onto blocks and whack off the ends, the pieced block gradually stretches into a trapezoid. Pre-cutting exact log lengths acts like a ruler template keeping every round dead square."
      },
      {
        q: "What size Log Cabin block does a 2.5-inch Jelly Roll make?",
        a: "Using 2.5-inch Jelly Roll strips (which finish at 2 inches wide) around a 2.5-inch cut center square (2\" finished) yields a bold, fast-sewing 14-inch finished block in 3 rounds, or a 10-inch finished block in 2 rounds!"
      }
    ],
    relatedCalculators: ["quilt-block-palette-planner", "precut-yardage-converter", "quilt-size-block-calculator"],
    relatedGuides: ["log-cabin-block-cutting-chart", "jelly-roll-race-quilt-size-chart", "scant-quarter-inch-seam-guide"]
  }
];
