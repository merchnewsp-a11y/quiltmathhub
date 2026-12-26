/**
 * Calculators 16–20: High-CPC US Bed-Size All-in-One Whole-Quilt Shopping List Calculators
 * Targets exact-match commercial US searches ("how much fabric for a queen/king/twin/throw/baby quilt").
 */
function buildWholeQuiltInputs({ w, l, border, backWof = "42", bind = "2.5" }) {
  return `
    <div class="field">
      <label class="field__label" for="wq-w">Finished Quilt Top Width <span class="field__unit">in.</span></label>
      <input class="field__input" id="wq-w" type="text" value="${w}" inputmode="decimal">
    </div>
    <div class="field">
      <label class="field__label" for="wq-l">Finished Quilt Top Length <span class="field__unit">in.</span></label>
      <input class="field__input" id="wq-l" type="text" value="${l}" inputmode="decimal">
    </div>
    <div class="field">
      <label class="field__label" for="wq-style">Patchwork Piecing Complexity</label>
      <select class="field__select" id="wq-style">
        <option value="simple">Simple Squares / Layer Cake / Strip Quilt</option>
        <option value="scrappy" selected>Medium Patchwork (Nine-Patch / Log Cabin)</option>
        <option value="star">Intricate Triangles (Stars / HSTs / Flying Geese)</option>
      </select>
    </div>
    <div class="field">
      <label class="field__label" for="wq-border">Outer Border Finished Width <span class="field__unit">in.</span></label>
      <input class="field__input" id="wq-border" type="text" value="${border}" inputmode="decimal">
    </div>
    <div class="field">
      <label class="field__label" for="wq-backwof">Backing Bolt Width</label>
      <select class="field__select" id="wq-backwof">
        <option value="42" ${backWof === "42" ? "selected" : ""}>42″ Standard Quilting Cotton</option>
        <option value="106" ${backWof === "106" ? "selected" : ""}>108″ Seamless Wide Backing (Saves $$$!)</option>
      </select>
    </div>
    <div class="field">
      <label class="field__label" for="wq-bind">Binding Strip Width <span class="field__unit">in.</span></label>
      <select class="field__select" id="wq-bind">
        <option value="2.25" ${bind === "2.25" ? "selected" : ""}>2 1/4″ Double-Fold</option>
        <option value="2.5" ${bind === "2.5" ? "selected" : ""}>2 1/2″ Double-Fold</option>
      </select>
    </div>
    <div class="field field--full">
      <label class="field__label" for="wq-price">Avg. 42″ Cotton Price <span class="field__unit">USD / yard</span></label>
      <input class="field__input" id="wq-price" type="text" value="12.75" inputmode="decimal">
    </div>
  `;
}

export const CALCULATORS_PART4 = [
  /* ========================================================================
     16. QUEEN QUILT COMPLETE YARDAGE & SHOPPING LIST CALCULATOR
     ======================================================================== */
  {
    slug: "queen-quilt-yardage-calculator",
    engine: "wholequilt",
    badge: "Queen 90×96″ Planner",
    shortTitle: "Queen Quilt Complete Yardage Calculator",
    h1: "How Much Fabric for a Queen Quilt? (Complete Yardage Calculator)",
    seoTitle: "How Much Fabric for a Queen Quilt? – Top, Backing & Binding Chart",
    metaDescription:
      "Calculate the exact yards of top fabric, borders, 42\" or 108\" backing, batting, and binding needed for a standard US Queen quilt (60\"×80\" mattress).",
    lead:
      "Planning a Queen bed quilt for a standard 60″ × 80″ American mattress? Generate a complete 5-part quilt shop shopping list—comparing 42-inch backing bolts against money-saving 108-inch seamless widebacks.",
    presetsHtml: `
      <button type="button" class="preset-chip" data-preset='{"wq-w":"88","wq-l":"92","wq-border":"4","wq-backwof":"42"}'>Coverlet Queen (88×92″)</button>
      <button type="button" class="preset-chip is-active" data-preset='{"wq-w":"90","wq-l":"96","wq-border":"4","wq-backwof":"106"}'>Classic Queen 108″ Back (90×96″)</button>
      <button type="button" class="preset-chip" data-preset='{"wq-w":"94","wq-l":"100","wq-border":"5","wq-backwof":"106"}'>Deep Pillow-Top Queen (94×100″)</button>
      <button type="button" class="preset-chip" data-preset='{"wq-w":"90","wq-l":"96","wq-border":"4","wq-backwof":"42"}'>Classic Queen 42″ Back</button>
    `,
    inputsHtml: buildWholeQuiltInputs({ w: "90", l: "96", border: "4", backWof: "106" }),
    articleHtml: `
      <h2>Complete Yardage Breakdown for an American Queen Size Quilt</h2>
      <p>
        Because the <strong>60″ × 80″ Queen mattress</strong> is the #1 master and guest bedroom size in the United States, "How much fabric do I need for a Queen quilt?" is the single most common shopping question at local quilt shops. Depending on mattress thickness (12″ standard vs. 16″ luxury pillow-top), a well-proportioned finished Queen quilt measures between <strong>90″ × 95″ and 96″ × 102″</strong>, giving a graceful 15-inch to 18-inch side drape.
      </p>
      <p>
        In total, expect to purchase <strong>7 1/2 to 9 yards of 42-inch cotton across your quilt top, borders, and binding</strong>—plus either <strong>8 1/4 yards of 42-inch backing</strong> OR just <strong>3 yards of 108-inch seamless wide backing</strong>!
      </p>

      <h2>Queen Size Quilt Master Shopping Table (90″ × 96″ Finished Top)</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Quilt Component</th>
              <th>Standard 42″ Yardage</th>
              <th>Pre-Cut Bundle Option</th>
              <th>Shop Cutting Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Background Cotton</strong></td><td><strong>3 1/2 – 4 1/4 yd</strong></td><td>14 – 16 Fat Quarters</td><td>Add 1/2 yd extra for directional prints</td></tr>
            <tr><td><strong>Feature / Star Prints</strong></td><td><strong>3 3/4 – 4 1/2 yd</strong></td><td>2 Layer Cakes or 2.5 Jelly Rolls</td><td>Or 7–8 Charm Packs (290–330 5″ squares)</td></tr>
            <tr><td><strong>4″ Outer Border</strong></td><td><strong>1 1/4 yd</strong></td><td>9 WOF strips @ 4 1/2″</td><td>Add 1/4 yd for 45° mitered corners</td></tr>
            <tr><td><strong>Backing (Option A: 42″)</strong></td><td><strong>8 1/4 – 8 1/2 yd</strong></td><td>3 Horizontal Panels @ 98″</td><td>Includes +4″ per side longarm margin</td></tr>
            <tr><td><strong>Backing (Option B: 108″)</strong></td><td><strong>2 7/8 – 3 yd</strong></td><td>1 Seamless Piece (98″ × 104″)</td><td>Saves ~$42 &amp; eliminates 2 long seams!</td></tr>
            <tr><td><strong>2.5″ Double-Fold Binding</strong></td><td><strong>3/4 yd</strong></td><td>10 WOF strips @ 2 1/2″</td><td>384″ perimeter + 12″ closing tails</td></tr>
            <tr><td><strong>Packaged Batting Size</strong></td><td><strong>King Package (120×120″)</strong></td><td>Or 3 yds off 120″ shop roll</td><td>Pre-bagged 90×108″ Queen has 0″ side margin!</td></tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "How many Fat Quarters do I need to make a Queen quilt top?",
        a: "For an all-scrappy patchwork Queen top (90\" × 96\") without background yardage, plan on 28 to 32 Fat Quarters. If pairing Fat Quarters with 3 3/4 yards of solid background fabric and a 4-inch border, 16 to 18 Fat Quarters are plenty!"
      },
      {
        q: "Why should I buy King-sized packaged batting for a 90\" × 96\" Queen quilt?",
        a: "Most commercial bagged 'Queen' battings measure exactly 90\" × 108\"—leaving zero overhang on the left and right edges of a 90-inch wide top! Longarm frames require 98\" × 104\" minimum, so step up to a 120\" × 120\" King batting package."
      },
      {
        q: "How many 12-inch blocks are in a Queen quilt?",
        a: "An 8 × 8 grid (64 blocks) makes a 96\" × 96\" borderless Queen top, while a 7 × 7 grid (49 blocks) framed with a 4-inch outer border finishes at a classic 92\" × 92\" Queen coverlet."
      }
    ],
    relatedCalculators: ["quilt-backing-calculator", "king-quilt-yardage-calculator", "quilt-size-block-calculator", "quilt-pricing-cost-calculator"],
    relatedGuides: ["queen-size-quilt-measurements-yardage-guide", "standard-quilt-sizes-chart", "quilt-backing-yardage-chart"]
  },

  /* ========================================================================
     17. KING & CALIFORNIA KING QUILT COMPLETE YARDAGE CALCULATOR
     ======================================================================== */
  {
    slug: "king-quilt-yardage-calculator",
    engine: "wholequilt",
    badge: "Eastern & Cal King",
    shortTitle: "King & Cal King Quilt Yardage Calculator",
    h1: "How Much Fabric for a King Quilt? (Eastern & California King Planner)",
    seoTitle: "How Much Fabric for a King Size Quilt? – Complete Yardage Chart",
    metaDescription:
      "Calculate complete quilt top, border, 42\" or 108\" wide backing, batting, and binding yardage for Eastern King (76\"×80\") and California King (72\"×84\") beds.",
    lead:
      "Compare Eastern King (wider: 108″ × 96″) against California King (longer: 104″ × 104″) quilt dimensions and generate a complete shop-ready fabric list.",
    presetsHtml: `
      <button type="button" class="preset-chip is-active" data-preset='{"wq-w":"108","wq-l":"96","wq-border":"5","wq-backwof":"106"}'>Eastern King (108×96″)</button>
      <button type="button" class="preset-chip" data-preset='{"wq-w":"104","wq-l":"104","wq-border":"5","wq-backwof":"42"}'>California King (104×104″)</button>
      <button type="button" class="preset-chip" data-preset='{"wq-w":"112","wq-l":"102","wq-border":"6","wq-backwof":"42"}'>Deep Pillow-Top King (112×102″)</button>
    `,
    inputsHtml: buildWholeQuiltInputs({ w: "108", l: "96", border: "5", backWof: "106" }),
    articleHtml: `
      <h2>Eastern King vs. California King Quilt Math: Don't Swap Width and Length!</h2>
      <p>
        Many first-time bed-quilt makers assume a King quilt should be square—until they drape it over an <strong>Eastern (Standard) King mattress (76″ wide × 80″ long)</strong> and discover the sides look skimpy while the foot pools on the carpet! Because you need <strong>two 16-inch side drops</strong> across the width (<code>76 + 32 = 108″ wide</code>) versus only <strong>one 16-inch drop at the foot</strong> (<code>80 + 16 = 96″ long</code>), a standard American King quilt is purposefully <strong>12 inches wider than it is long (108″ × 96″)</strong>!
      </p>
      <p>
        By contrast, a <strong>California King mattress (72″ wide × 84″ long)</strong> is 4 inches narrower and 4 inches longer—making a dead-square <strong>104″ × 104″ finished quilt</strong> its mathematical sweet spot.
      </p>

      <h2>King &amp; California King Complete Fabric Shopping Table</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Component</th>
              <th>Eastern King (108″ × 96″)</th>
              <th>California King (104″ × 104″)</th>
              <th>Pre-Cut Equivalent</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Background Cotton (42″)</strong></td><td><strong>4 1/4 – 5 yd</strong></td><td><strong>4 1/2 – 5 1/4 yd</strong></td><td>18 – 20 Fat Quarters</td></tr>
            <tr><td><strong>Feature Prints (42″)</strong></td><td><strong>4 1/2 – 5 1/4 yd</strong></td><td><strong>4 3/4 – 5 1/2 yd</strong></td><td>3 Layer Cakes or 3+ Jelly Rolls</td></tr>
            <tr><td><strong>5″ Outer Border</strong></td><td><strong>1 5/8 yd</strong> (10 strips @ 5.5″)</td><td><strong>1 5/8 yd</strong> (10 strips @ 5.5″)</td><td>Add 1/4 yd if mitering</td></tr>
            <tr><td><strong>42″ Pieced Backing (+8″)</strong></td><td><strong>8 3/4 yd</strong> (3 Vert. Cuts)</td><td><strong>9 3/8 yd</strong> (3 Panels)</td><td>Two 104″–112″ long seams</td></tr>
            <tr><td><strong>108″ Wide Backing</strong></td><td><strong>3 1/4 – 3 1/2 yd*</strong></td><td><strong>3 1/2 yd + 8″ accent strip*</strong></td><td>Check usable post-wash width!</td></tr>
            <tr><td><strong>2.5″ Binding + Batting</strong></td><td><strong>7/8 yd</strong> (11 strips) + 120×120″ Bat</td><td><strong>7/8 yd</strong> (11 strips) + 120×120″ Bat</td><td>420″–428″ bound perimeter</td></tr>
          </tbody>
        </table>
      </div>
      <p><em>*Pro Tip for 108″ Widebacks on King Quilts:</em> A 108″ bolt yields ~105″–106″ after trimming selvages. On an Eastern King (<code>108″ × 96″</code> top → <code>116″ × 104″</code> backing), run the 106″ bolt width down the <strong>104″ length</strong> and purchase <code>116″ ÷ 36 = 3 1/4 yards</code> for a 100% seamless King back!</p>
    `,
    faqs: [
      {
        q: "How many Fat Quarters make a King size quilt?",
        a: "An all-Fat-Quarter King patchwork top requires 36 to 42 Fat Quarters. When paired with 4 1/2 yards of solid background cotton and a 5-inch border, 20 to 24 Fat Quarters comfortably complete a King top."
      },
      {
        q: "How many 12-inch blocks make a King quilt?",
        a: "A 9 × 8 grid (72 blocks) creates a 108\" × 96\" borderless Eastern King quilt, or an 8 × 7 grid (56 blocks) framed with a 6-inch border reaches 108\" × 96\" with 16 fewer blocks to piece!"
      }
    ],
    relatedCalculators: ["queen-quilt-yardage-calculator", "quilt-backing-calculator", "quilt-pricing-cost-calculator"],
    relatedGuides: ["king-vs-california-king-quilt-sizes", "standard-quilt-sizes-chart", "quilt-backing-yardage-chart"]
  },

  /* ========================================================================
     18. TWIN & TWIN XL DORM QUILT COMPLETE YARDAGE CALCULATOR
     ======================================================================== */
  {
    slug: "twin-quilt-yardage-calculator",
    engine: "wholequilt",
    badge: "Twin & College Twin XL",
    shortTitle: "Twin & Twin XL Quilt Yardage Calculator",
    h1: "How Much Fabric for a Twin or Twin XL Dorm Quilt? (Complete Planner)",
    seoTitle: "How Much Fabric for a Twin Quilt? – Twin & Twin XL Yardage Chart",
    metaDescription:
      "Calculate complete top, border, backing, batting, and binding fabric yardage for standard US Twin (39\"×75\") and college dorm Twin XL (39\"×80\") quilts.",
    lead:
      "Sewing a kids' bedroom Twin quilt or a college graduation Twin XL dorm gift? Compare exact fabric shopping lists for both 75-inch and 80-inch US mattresses.",
    presetsHtml: `
      <button type="button" class="preset-chip is-active" data-preset='{"wq-w":"68","wq-l":"88","wq-border":"4","wq-backwof":"42"}'>Standard Twin (68×88″)</button>
      <button type="button" class="preset-chip" data-preset='{"wq-w":"68","wq-l":"94","wq-border":"4","wq-backwof":"106"}'>College Twin XL 108″ Back (68×94″)</button>
      <button type="button" class="preset-chip" data-preset='{"wq-w":"64","wq-l":"84","wq-border":"3","wq-backwof":"42"}'>Bunk Bed / Daybed (64×84″)</button>
    `,
    inputsHtml: buildWholeQuiltInputs({ w: "68", l: "88", border: "4", backWof: "42" }),
    articleHtml: `
      <h2>Twin vs. Twin XL Dorm Quilts: Those Extra 5 Inches Matter!</h2>
      <p>
        Virtually every university residence hall in America furnishes dorm rooms with <strong>39″ × 80″ Twin XL mattresses</strong>—five full inches longer than a childhood <code>39″ × 75″</code> Twin bed. Adding 6 inches to your finished quilt length (stepping up from <code>68″ × 88″</code> to <code>68″ × 94″</code>) ensures a tall college freshman's feet stay covered all winter while keeping side overhang trim enough not to catch on raised dorm bed frames.
      </p>

      <h2>Twin &amp; Twin XL Complete Fabric Shopping Chart</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Component</th>
              <th>Standard Twin (68″ × 88″)</th>
              <th>College Twin XL (68″ × 94″)</th>
              <th>Bunk Bed Coverlet (62″ × 82″)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Background Cotton</strong></td><td><strong>2 1/2 – 3 yd</strong></td><td><strong>2 3/4 – 3 1/4 yd</strong></td><td><strong>2 1/4 – 2 5/8 yd</strong></td></tr>
            <tr><td><strong>Feature Prints</strong></td><td><strong>2 3/4 – 3 1/4 yd</strong> (or 14 FQs)</td><td><strong>3 – 3 1/2 yd</strong> (or 16 FQs)</td><td><strong>2 1/2 yd</strong> (or 12 FQs)</td></tr>
            <tr><td><strong>4″ Outer Border</strong></td><td><strong>1 yd</strong> (8 strips @ 4.5″)</td><td><strong>1 1/8 yd</strong> (8 strips @ 4.5″)</td><td><strong>7/8 yd</strong> (7 strips)</td></tr>
            <tr><td><strong>42″ Backing (+8″)</strong></td><td><strong>5 1/4 – 5 3/8 yd</strong> (2 Vert.)</td><td><strong>5 3/4 yd</strong> (2 Vert. Cuts)</td><td><strong>4 3/4 yd</strong> (2 Horiz.)</td></tr>
            <tr><td><strong>108″ Wide Backing</strong></td><td><strong>2 1/4 yd</strong> (Seamless!)</td><td><strong>2 1/4 yd</strong> (Seamless!)</td><td><strong>2 yd</strong> (Seamless!)</td></tr>
            <tr><td><strong>2.5″ Binding</strong></td><td><strong>5/8 yd</strong> (9 strips)</td><td><strong>5/8 yd</strong> (9 strips)</td><td><strong>1/2 yd</strong> (8 strips)</td></tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "Look at the 108-inch Wideback row—why do both Twin and Twin XL take only 2 1/4 yards?",
        a: "Because both quilts are 68\" wide (requiring a 76\" backing width), and their required backing lengths (96\" for Twin, 102\" for Twin XL) both fit comfortably ACROSS the 106-inch usable width of a 108\" bolt! You simply buy 76 inches along the bolt (2 1/8 to 2 1/4 yards) for zero backing seams."
      },
      {
        q: "What size quilt works best for a kid's top bunk bed?",
        a: "Nobody wants to tuck 15 inches of heavy quilt overhang against a wall on an upper bunk! A tailored 60\" × 80\" or 62\" × 82\" Bunk Quilt gives a neat 11-inch drop that makes morning bed-making effortless for kids."
      }
    ],
    relatedCalculators: ["quilt-size-block-calculator", "t-shirt-quilt-calculator", "quilt-backing-calculator"],
    relatedGuides: ["standard-quilt-sizes-chart", "jelly-roll-race-quilt-size-chart", "charm-pack-quilt-size-chart"]
  },

  /* ========================================================================
     19. THROW & LAP QUILT COMPLETE YARDAGE CALCULATOR
     ======================================================================== */
  {
    slug: "throw-quilt-yardage-calculator",
    engine: "wholequilt",
    badge: "50×65″ & 60×72″ Throws",
    shortTitle: "Throw & Lap Quilt Yardage Calculator",
    h1: "How Much Fabric for a Throw or Lap Quilt? (Complete Shopping List)",
    seoTitle: "How Much Fabric for a Throw Quilt? – 50×65\" & 60×72\" Yardage Chart",
    metaDescription:
      "Calculate complete top, border, backing, batting, and binding fabric yardage for Wheelchair Lap (42\"×54\"), Classic Throw (50\"×65\"), and Adult Couch Throw (60\"×72\") quilts.",
    lead:
      "Throw quilts account for over half of all quilts sewn in America! Plan a cozy weekend couch throw from yardage or pre-cut bundles with zero leftover waste.",
    presetsHtml: `
      <button type="button" class="preset-chip" data-preset='{"wq-w":"42","wq-l":"54","wq-border":"3","wq-backwof":"42"}'>Wheelchair / Seated Lap (42×54″)</button>
      <button type="button" class="preset-chip" data-preset='{"wq-w":"50","wq-l":"65","wq-border":"3","wq-backwof":"42"}'> Accent Throw (50×65″)</button>
      <button type="button" class="preset-chip is-active" data-preset='{"wq-w":"60","wq-l":"72","wq-border":"4","wq-backwof":"42"}'>Adult Couch Throw (60×72″)</button>
      <button type="button" class="preset-chip" data-preset='{"wq-w":"64","wq-l":"78","wq-border":"4","wq-backwof":"106"}'>Tall Napper XL Throw (64×78″)</button>
    `,
    inputsHtml: buildWholeQuiltInputs({ w: "60", l: "72", border: "4", backWof: "42" }),
    articleHtml: `
      <h2>50″ × 65″ vs. 60″ × 72″: Picking the Right American Throw Size</h2>
      <p>
        Many commercial 1-bundle pre-cut patterns finish around <strong>50″ × 64″</strong> because that matches the exact fabric area inside one 40-strip Jelly Roll or 42-square Layer Cake. While <code>50″ × 65″</code> looks lovely folded over an armchair and keeps a seated reader's knees warm, any adult over 5'6″ stretching out on the sofa will either have cold shoulders or cold toes! Adding a <strong>4-inch to 5-inch outer border</strong> expands that same 1-bundle center into a luxurious <strong>60″ × 72″ (5-foot × 6-foot) Adult Couch Throw</strong>.
      </p>

      <h2>Complete Lap &amp; Throw Quilt Shopping Reference Chart</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Component</th>
              <th>Wheelchair Lap (42×54″)</th>
              <th>Accent Throw (50×65″)</th>
              <th>Adult Couch Throw (60×72″)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Background Cotton</strong></td><td><strong>1 1/4 yd</strong></td><td><strong>1 3/4 yd</strong></td><td><strong>2 – 2 3/8 yd</strong></td></tr>
            <tr><td><strong>Feature Prints</strong></td><td><strong>1 1/2 yd</strong> (or 6 FQs)</td><td><strong>2 yd</strong> (1 Jelly Roll / 9 FQs)</td><td><strong>2 1/4 – 2 5/8 yd</strong> (12 FQs)</td></tr>
            <tr><td><strong>Outer Border</strong></td><td><strong>5/8 yd</strong> (3″ border)</td><td><strong>3/4 yd</strong> (3″ border)</td><td><strong>7/8 yd</strong> (4″ border, 7 strips)</td></tr>
            <tr><td><strong>42″ Backing (+8″)</strong></td><td><strong>2 7/8 yd</strong> (2 Horiz.)</td><td><strong>3 3/8 yd</strong> (2 Horiz.)</td><td><strong>3 7/8 yd</strong> (2 Horiz. Cuts!)</td></tr>
            <tr><td><strong>108″ Wide Backing</strong></td><td><strong>1 1/2 yd</strong></td><td><strong>1 5/8 yd</strong></td><td><strong>2 yd</strong> (Seamless!)</td></tr>
            <tr><td><strong>2.5″ Binding</strong></td><td><strong>3/8 yd</strong> (6 strips)</td><td><strong>1/2 yd</strong> (7 strips)</td><td><strong>1/2 yd</strong> (7 strips)</td></tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "What is the safest size for a Wheelchair or Assisted-Living Lap Quilt?",
        a: "Stick strictly between 38\" × 45\" and 42\" × 50\" for wheelchair users! Anything wider than 44 inches risks catching fringe or corners inside wheelchair spokes—making 40\" × 48\" the charity guild gold standard."
      },
      {
        q: "How many Fat Quarters make a 60\" × 72\" throw quilt?",
        a: "A 12-piece Fat Quarter bundle paired with 2 yards of background fabric and a 7/8-yard outer border makes a full 60\" × 72\" throw with scraps to spare (or 18–20 Fat Quarters with zero background yardage)."
      }
    ],
    relatedCalculators: ["quilt-backing-calculator", "precut-yardage-converter", "rag-quilt-calculator"],
    relatedGuides: ["jelly-roll-race-quilt-size-chart", "charm-pack-quilt-size-chart", "layer-cake-quilt-size-chart"]
  },

  /* ========================================================================
     20. BABY & CRIB QUILT COMPLETE YARDAGE CALCULATOR
     ======================================================================== */
  {
    slug: "baby-crib-quilt-yardage-calculator",
    engine: "wholequilt",
    badge: "36×52″ Crib & Nursery",
    shortTitle: "Baby & Crib Quilt Yardage Calculator",
    h1: "How Much Fabric for a Baby or Crib Quilt? (Complete Shopping List)",
    seoTitle: "How Much Fabric for a Baby Quilt? – Crib & Toddler Yardage Chart",
    metaDescription:
      "Calculate complete quilt top, border, single-width vs. pieced backing, Crib batting, and binding yardage for Baby Receiving (36\"×36\"), Crib (36\"×52\"), and Toddler quilts.",
    lead:
      "Know the magical 34-inch Baby Quilt trick that cuts your backing cost in half! Generate a complete nursery quilt fabric list in seconds.",
    presetsHtml: `
      <button type="button" class="preset-chip" data-preset='{"wq-w":"34","wq-l":"46","wq-border":"3","wq-backwof":"42"}'>1-Piece Back Baby (34×46″!)</button>
      <button type="button" class="preset-chip is-active" data-preset='{"wq-w":"36","wq-l":"52","wq-border":"3","wq-backwof":"42"}'>Standard US Crib (36×52″)</button>
      <button type="button" class="preset-chip" data-preset='{"wq-w":"40","wq-l":"56","wq-border":"4","wq-backwof":"42"}'>Growing Toddler Bed (40×56″)</button>
      <button type="button" class="preset-chip" data-preset='{"wq-w":"36","wq-l":"36","wq-border":"2","wq-backwof":"42"}'>Square Play Mat (36×36″)</button>
    `,
    inputsHtml: buildWholeQuiltInputs({ w: "36", l: "52", border: "3", backWof: "42", bind: "2.25" }),
    articleHtml: `
      <h2>The 34-Inch Width Trick That Saves Half Your Baby Quilt Backing!</h2>
      <p>
        Here is a smart studio secret every charity and baby-shower quilter should memorize: standard quilting cotton gives you <strong>42 inches of usable Width of Fabric</strong>. If you design your baby quilt to finish at <strong>34″ wide × 46″ long</strong> (instead of 36″ wide) and add a standard +4″ per side backing margin, your required backing width is <code>34 + 8 = 42 inches</code>—meaning <strong>a single unpieced 1 1/2-yard cut off a regular 42″ bolt backs the entire quilt with ZERO seams</strong>! Step up just two inches wider to 36″ (requiring a 44″ backing), and you suddenly have to buy <strong>2 1/2 yards</strong> and sew a seam!
      </p>

      <h2>Baby, Crib &amp; Toddler Quilt Complete Fabric Chart</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Component</th>
              <th>Seamless-Back Baby (34×46″)</th>
              <th>Standard US Crib (36×52″)</th>
              <th>Growing Toddler (42×56″)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Background Cotton</strong></td><td><strong>3/4 – 1 yd</strong></td><td><strong>1 – 1 1/8 yd</strong></td><td><strong>1 1/4 – 1 1/2 yd</strong></td></tr>
            <tr><td><strong>Feature Prints</strong></td><td><strong>1 yd</strong> (1 Charm Pack + Sash!)</td><td><strong>1 1/8 yd</strong> (5–6 Fat Quarters)</td><td><strong>1 3/8 yd</strong> (2 Charm Packs)</td></tr>
            <tr><td><strong>3″ Outer Border</strong></td><td><strong>1/2 yd</strong> (4 strips @ 3.5″)</td><td><strong>1/2 yd</strong> (5 strips @ 3.5″)</td><td><strong>5/8 yd</strong> (5 strips @ 3.5″)</td></tr>
            <tr><td><strong>42″ Backing (+8″)</strong></td><td><strong>1 1/2 yd (1 Seamless Cut!)</strong></td><td><strong>2 1/2 yd</strong> (2 Horiz. Cuts)</td><td><strong>2 7/8 yd</strong> (2 Horiz. Cuts)</td></tr>
            <tr><td><strong>Binding + Batting</strong></td><td><strong>3/8 yd</strong> (5 strips) + 45×60″ Bat</td><td><strong>3/8 yd</strong> (5 strips) + 45×60″ Bat</td><td><strong>1/2 yd</strong> (6 strips) + 60×60″ Bat</td></tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "Can I make a Baby Quilt from just 1 Charm Pack (42 five-inch squares)?",
        a: "Yes! Arrange all 42 five-inch Charm squares in a 6 × 7 grid: sewn directly together it finishes at 27\" × 31.5\"; add a 1.5\" inner sashing and a 3\" outer border (just 1 1/4 yards of solid background cotton total!) and it expands into a gorgeous 40.5\" × 46.5\" nursery quilt!"
      },
      {
        q: "What batting is safest and most durable for a frequently washed baby quilt?",
        a: "Choose low-loft 80/20 cotton-poly or 100% cotton without heavy polyester loft, quilted every 2 to 3 inches so it lies flat for supervised floor tummy-time and softens beautifully through dozens of machine washes."
      }
    ],
    relatedCalculators: ["quilt-backing-calculator", "precut-yardage-converter", "rag-quilt-calculator"],
    relatedGuides: ["baby-quilt-sizes-yardage-guide", "charm-pack-quilt-size-chart", "standard-quilt-sizes-chart"]
  }
];
