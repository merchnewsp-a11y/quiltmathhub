/**
 * Guides 1–6: Comprehensive US Quilting Reference Charts & Long-Form SEO Guides
 * Built to capture Featured Snippets, build Topical Authority, and pass Google AdSense review.
 */
export const GUIDES_PART1 = [
  /* ========================================================================
     GUIDE 1: STANDARD US QUILT SIZES CHART
     ======================================================================== */
  {
    slug: "standard-quilt-sizes-chart",
    category: "Size & Bed Charts",
    readTime: "7 min read",
    shortTitle: "Standard US Quilt Sizes Chart (Crib to Cal King)",
    h1: "Standard US Quilt Sizes Chart: Mattress Dimensions, Drop & Batting Sizes",
    seoTitle: "Standard US Quilt Sizes Chart – Crib, Throw, Twin, Queen & King",
    metaDescription:
      "Printable US standard quilt sizes chart from Baby Crib and Throw to Twin XL, Full, Queen, King, and California King—including mattress depth, drop, and batting sizes.",
    lead:
      "Use this complete American bed and quilt dimension reference to match modern 12-inch to 16-inch mattresses, pick packaged batting sizes that actually fit, and calculate exact overhang.",
    primaryCalcSlug: "quilt-size-block-calculator",
    primaryCalcLabel: "Open Custom Mattress Drop & Block Layout Calculator",
    contentHtml: `
      <h2>Why "Standard" Quilt Dimensions Vary Across American Patterns</h2>
      <p>
        If you compare five commercial quilt patterns labeled "Queen Size," you might see finished dimensions ranging anywhere from <code>86″ × 92″</code> to <code>96″ × 104″</code>. Neither designer made an arithmetic error! Whereas US mattress top surfaces follow strict industry dimensions (for example, an American Queen mattress always measures <strong>60″ wide by 80″ long</strong>), finished quilts vary depending on three styling decisions:
      </p>
      <ul>
        <li><strong>Mattress Profile Depth:</strong> Traditional inner-spring mattresses used to measure 9″ to 10″ thick, whereas modern hybrid and pillow-top mattresses routinely stand <strong>13″ to 16″ tall</strong>.</li>
        <li><strong>Coverlet vs. Bedspread Style:</strong> Modern platform beds look crisp with a tailored 12″ to 14″ side drop that stops cleanly at the wooden side rail, while traditional beds with box springs need a 15″ to 18″ drop.</li>
        <li><strong>Pillow Tuck vs. Decorative Shams:</strong> Folding the quilt under and over bed pillows requires an extra <strong>6″ to 10″ of length</strong>; tossing quilted shams on top requires zero tuck allowance.</li>
      </ul>

      <h2>Master US Mattress, Quilt Top &amp; Packaged Batting Size Chart</h2>
      <p>
        Bookmark or print this studio table (` + "`Ctrl+P`" + ` / ` + "`Cmd+P`" + ` automatically strips navigation menus for a clean 1-page binder sheet):
      </p>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>US Bed Category</th>
              <th>US Mattress Top</th>
              <th>Recommended Quilt Size</th>
              <th>Side Drop Achieved</th>
              <th>Minimum Packaged Batting</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Security / Lovey</strong></td>
              <td>—</td>
              <td>18″ × 18″ to 24″ × 24″</td>
              <td>—</td>
              <td>Craft Size (34″ × 45″)</td>
            </tr>
            <tr>
              <td><strong>Baby / Standard Crib</strong></td>
              <td>28″ × 52″</td>
              <td><strong>36″ × 52″ to 42″ × 56″</strong></td>
              <td>4″ – 7″</td>
              <td>Crib Size (45″ × 60″)</td>
            </tr>
            <tr>
              <td><strong>Lap / Wheelchair</strong></td>
              <td>—</td>
              <td><strong>40″ × 48″ to 45″ × 54″</strong></td>
              <td>—</td>
              <td>Crib / Throw (60″ × 60″)</td>
            </tr>
            <tr>
              <td><strong>Couch / Nap Throw</strong></td>
              <td>—</td>
              <td><strong>56″ × 70″ to 60″ × 72″</strong></td>
              <td>—</td>
              <td>Throw / Twin (72″ × 90″)</td>
            </tr>
            <tr>
              <td><strong>Twin / Single</strong></td>
              <td>39″ × 75″</td>
              <td><strong>68″ × 88″</strong></td>
              <td>14.5″ per side</td>
              <td>Twin Batting (72″ × 90″)*</td>
            </tr>
            <tr>
              <td><strong>Twin XL (College Dorm)</strong></td>
              <td>39″ × 80″</td>
              <td><strong>68″ × 93″</strong></td>
              <td>14.5″ per side</td>
              <td>Full Batting (81″ × 96″)*</td>
            </tr>
            <tr>
              <td><strong>Full / Double</strong></td>
              <td>54″ × 75″</td>
              <td><strong>84″ × 90″</strong></td>
              <td>15″ per side</td>
              <td>Queen Batting (90″ × 108″)</td>
            </tr>
            <tr>
              <td><strong>Queen</strong></td>
              <td>60″ × 80″</td>
              <td><strong>90″ × 96″ to 94″ × 100″</strong></td>
              <td>15″ – 17″ per side</td>
              <td>King Batting (120″ × 120″)*</td>
            </tr>
            <tr>
              <td><strong>Eastern / Standard King</strong></td>
              <td>76″ × 80″</td>
              <td><strong>108″ × 96″ to 108″ × 102″</strong></td>
              <td>16″ per side</td>
              <td>King Batting (120″ × 120″)</td>
            </tr>
            <tr>
              <td><strong>California King</strong></td>
              <td>72″ × 84″</td>
              <td><strong>104″ × 104″</strong></td>
              <td>16″ per side</td>
              <td>King Batting (120″ × 120″)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><em>*Important Longarm Batting Warning:</em> Notice that a "Queen" packaged batting measures <code>90″ × 108″</code>. If your finished Queen quilt top is <code>90″ × 96″</code> and your longarm quilter requires 4 inches of extra batting on every side (<code>98″ × 104″</code>), a pre-packaged Queen batting is 8 inches too narrow! Always step up one package size—or purchase batting off a 93″ or 120″ roll at your local quilt shop.</p>

      <div class="formula-box">
        <span class="formula-box__title">The Custom Mattress-to-Quilt Formula</span>
        Ideal Quilt Width = Mattress Width + (Left Overhang × 2) + 3% Shrinkage Buffer<br>
        Ideal Quilt Length = Mattress Length + Foot Overhang + Pillow Tuck (0″ to 10″) + 3% Shrinkage
      </div>

      <h2>Planning Post-Wash Crinkle and Shrinkage</h2>
      <p>
        Unwashed 100% American cotton fabric paired with 100% cotton needle-punched batting (such as Warm &amp; Natural) shrinks between <strong>3% and 5%</strong> during its first warm wash and tumble dry. On a 94-inch wide Queen quilt, 4% shrinkage pulls the finished width in by nearly <strong>3 3/4 inches</strong>! If you adore deeply textured antique crinkle, cut your borders an extra 1.5 to 2 inches wider on each side so the laundered quilt still drapes gracefully over the mattress seam.
      </p>
    `,
    faqs: [
      {
        q: "What is the most popular throw quilt size in the US?",
        a: "60\" × 72\" (5 feet wide by 6 feet tall) is the gold-standard American couch throw because it comfortably covers a tall adult's toes while watching TV without dragging on the living room rug, and backs economically with 3 7/8 yards of horizontal 42-inch cotton."
      },
      {
        q: "Why does a packaged Queen batting not fit a 90\" × 95\" Queen quilt on a longarm?",
        a: "Most pre-bagged Queen battings measure 90\" × 108\", leaving zero side margin on a 90-inch wide quilt top. Longarm frames need 4 inches of batting past all four edges (98\" × 103\" minimum), so buy a King package (120\" × 120\") and save the trimmed 22-inch strip for table runners or baby quilts."
      },
      {
        q: "How big should a baby shower quilt be so the child doesn't outgrow it in 6 months?",
        a: "Instead of tiny 30\" × 36\" newborn receiving dimensions, aim for 40\" × 54\" or 42\" × 56\". That size works immediately for supervised floor tummy-time and later transitions seamlessly onto a standard 28\" × 52\" toddler bed."
      }
    ],
    relatedCalculators: ["quilt-size-block-calculator", "quilt-backing-calculator", "quilt-binding-calculator"]
  },

  /* ========================================================================
     GUIDE 2: QUILT BACKING YARDAGE CHEAT SHEET (42" vs 108")
     ======================================================================== */
  {
    slug: "quilt-backing-yardage-chart",
    category: "Yardage Cheat Sheets",
    readTime: "6 min read",
    shortTitle: "Quilt Backing Yardage Chart (42\" vs. 108\" Wideback)",
    h1: "Quilt Backing Yardage Cheat Sheet: 42-Inch Bolts vs. 108-Inch Widebacks",
    seoTitle: "Quilt Backing Yardage Chart – 42\" Fabric vs. 108\" Wide Backing",
    metaDescription:
      "Compare exact quilt backing yardage and total cost between standard 42-inch quilting cotton and seamless 108-inch wide backing across every bed size.",
    lead:
      "When does switching to 108-inch wide backing save you both money and an hour of piecing long seams? Here are the real yardage and dollar comparisons for every quilt size.",
    primaryCalcSlug: "quilt-backing-calculator",
    primaryCalcLabel: "Open Interactive Quilt Backing Seam Optimizer",
    contentHtml: `
      <h2>The Hidden Dollar Savings of 108-Inch Seamless Widebacks</h2>
      <p>
        Walk into any American quilt shop and a bolt of <strong>108-inch wide backing cotton</strong> carrying a <code>$19.50 to $22.00 per yard</code> price tag can look intimidating next to standard 44-inch quilting cotton at <code>$12.50 per yard</code>. Yet once your quilt top grows wider than 64 inches, <strong>108-inch wideback almost always costs LESS overall</strong> than piecing standard bolts!
      </p>
      <p>
        Why? Because a Queen quilt (<code>90″ × 95″</code> top, needing a <code>98″ × 103″</code> backing) requires <strong>8 1/4 yards</strong> of standard 42-inch fabric (<code>8.25 × $12.50 = $103.13</code>) plus cutting and pressing two 100-inch seams. That exact same Queen quilt takes only <strong>2 7/8 to 3 yards</strong> of 108-inch wideback (<code>3 × $20.00 = $60.00</code>)—saving you over <strong>$43.00 and zero backing seams</strong>!
      </p>

      <h2>Side-by-Side Backing Cost &amp; Yardage Table (+8″ Longarm Margin Included)</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Quilt Size (Top)</th>
              <th>Backing Size (+8″)</th>
              <th>42″ Cotton Yardage</th>
              <th>Cost @ $12.50/yd</th>
              <th>108″ Wideback Yardage</th>
              <th>Cost @ $20.00/yd</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Crib (36×52″)</strong></td>
              <td>44″ × 60″</td>
              <td>2 1/2 yd</td>
              <td>$31.25</td>
              <td>1 3/8 yd</td>
              <td><strong>$27.50</strong></td>
            </tr>
            <tr>
              <td><strong>Throw (60×72″)</strong></td>
              <td>68″ × 80″</td>
              <td>3 7/8 yd (Horiz.)</td>
              <td>$48.44</td>
              <td>2 yd</td>
              <td><strong>$40.00</strong></td>
            </tr>
            <tr>
              <td><strong>Twin (68×86″)</strong></td>
              <td>76″ × 94″</td>
              <td>5 1/4 yd (Vert.)</td>
              <td>$65.63</td>
              <td>2 1/4 yd</td>
              <td><strong>$45.00</strong></td>
            </tr>
            <tr>
              <td><strong>Full (84×90″)</strong></td>
              <td>92″ × 98″</td>
              <td>7 3/4 yd (Horiz.)</td>
              <td>$96.88</td>
              <td>2 5/8 yd</td>
              <td><strong>$52.50</strong></td>
            </tr>
            <tr>
              <td><strong>Queen (90×95″)</strong></td>
              <td>98″ × 103″</td>
              <td>8 1/4 yd (Horiz.)</td>
              <td>$103.13</td>
              <td>2 7/8 yd</td>
              <td><strong>$57.50</strong></td>
            </tr>
            <tr>
              <td><strong>King (108×96″)</strong></td>
              <td>116″ × 104″</td>
              <td>8 3/4 yd (Vert.)</td>
              <td>$109.38</td>
              <td>3 1/4 yd</td>
              <td><strong>$65.00</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>3 Golden Rules for Piecing 42-Inch Backing Panels</h2>
      <ol>
        <li><strong>Trim every millimeter of selvage first:</strong> Leave zero tightly woven selvage threads or loom pinholes inside your seam, or the backing will draw up puckered after washing.</li>
        <li><strong>Use a 1/2-inch seam pressed wide open:</strong> Shorten your stitch length slightly to <code>2.0 mm</code> so the open seam stays rock-solid under longarm roller tension.</li>
        <li><strong>Square up AFTER sewing panels together:</strong> Long panels always shift by 1/2 inch during sewing; cut your panels 1 inch generous and square all four outer corners cleanly on the floor or large table once pressed.</li>
      </ol>
    `,
    faqs: [
      {
        q: "Can I use a flat bed sheet as a cheap quilt backing?",
        a: "Avoid high-thread-count (300+ TC) percale or microfiber bed sheets! Their dense weave causes quilting needles to punch holes rather than slip between fibers, leading to skipped stitches, thread shredding, and tough hand-needle resistance. Stick to 100% quilting cotton (roughly 68×68 to 75×75 square weave) or dedicated 108-inch cotton widebacks."
      },
      {
        q: "What is an 'Afterthought Strip' on a pieced quilt back?",
        a: "Inserting a 6-inch to 10-inch pieced strip of leftover quilt top blocks off-center between your backing panels creates a modern two-sided designer look—and often rescues a backing that is 5 inches too narrow without buying extra yardage!"
      },
      {
        q: "How much usable width does a 108-inch wideback actually have?",
        a: "Once trimmed of selvages (and if pre-washed in warm water), most 108-inch widebacks yield 104 to 106 inches of true usable width."
      }
    ],
    relatedCalculators: ["quilt-backing-calculator", "quilt-pricing-cost-calculator", "quilt-binding-calculator"]
  },

  /* ========================================================================
     GUIDE 3: HST CUTTING CHART (2, 4 & 8-AT-A-TIME)
     ======================================================================== */
  {
    slug: "hst-cutting-chart-2-4-8-at-a-time",
    category: "Triangle Math",
    readTime: "7 min read",
    shortTitle: "HST Cutting Chart: 2, 4 & Magic 8-at-a-Time",
    h1: "Half-Square Triangle (HST) Cutting Chart: 2, 4 & Magic 8-at-a-Time",
    seoTitle: "Half-Square Triangle (HST) Cutting Chart – 2, 4 & 8-at-a-Time PDF",
    metaDescription:
      "Complete printable Half-Square Triangle (HST) cutting chart from 1-inch to 8-inch finished units for 2-at-a-time, 4-at-a-time, and Magic 8-at-a-time methods.",
    lead:
      "Compare exact textbook (+7/8″) and trim-friendly (+1″) starting square measurements across every popular HST batch-piecing method in American patchwork.",
    primaryCalcSlug: "hst-calculator",
    primaryCalcLabel: "Open Interactive HST & QST Yardage Calculator",
    contentHtml: `
      <h2>Choosing the Right Batch HST Method for Your Pattern</h2>
      <p>
        Not all Half-Square Triangle shortcuts behave equally under your iron. When a pattern needs 64 matching background-and-navy triangles, picking the right method saves hours while protecting straight-of-grain stability:
      </p>
      <ul>
        <li><strong>2-at-a-Time Method (Best for Scrappy Pairs &amp; Charm Packs):</strong> Every outer edge stays on the stable straight grain. Cut two contrasting squares at <code>Finished + 1″</code>, mark one diagonal, stitch 1/4″ on both sides, slice down the middle, and trim to <code>Finished + 1/2″</code>.</li>
        <li><strong>Magic 8-at-a-Time Method (Best for 8+ Matching Units &amp; Layer Cakes):</strong> Just like 2-at-a-time, <em>every outer edge stays on straight grain</em>! Cut two large squares at <code>(2 × Finished) + 2″</code>, mark an X across both diagonals, stitch 1/4″ on both sides of both lines (4 seams), and cut vertically, horizontally, and diagonally into 8 crisp units.</li>
        <li><strong>4-at-a-Time Method (No Marking Required, Bias Warning!):</strong> Fast because you simply sew 1/4″ around the four outer edges of two squares and slice an X—<em>however</em>, all four finished edges land on the stretchy 45-degree bias. Only use 4-at-a-time when you heavily starch your fabric beforehand!</li>
      </ul>

      <h2>Complete Printable HST Cutting Chart (1″ to 8″ Finished Units)</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Finished HST</th>
              <th>Trim Unit To</th>
              <th>2-at-a-Time (Exact +7/8″)</th>
              <th>2-at-a-Time (Trim +1″)</th>
              <th>4-at-a-Time (Bias Cut)</th>
              <th>Magic 8 (Trim +2″)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>1″</strong></td><td>1 1/2″</td><td>1 7/8″</td><td><strong>2″</strong></td><td>2 3/8″</td><td><strong>4″</strong></td></tr>
            <tr><td><strong>1 1/2″</strong></td><td>2″</td><td>2 3/8″</td><td><strong>2 1/2″</strong></td><td>3 1/8″</td><td><strong>5″ (Charm!)</strong></td></tr>
            <tr><td><strong>2″</strong></td><td>2 1/2″</td><td>2 7/8″</td><td><strong>3″</strong></td><td>3 3/4″</td><td><strong>6″</strong></td></tr>
            <tr><td><strong>2 1/2″</strong></td><td>3″</td><td>3 3/8″</td><td><strong>3 1/2″</strong></td><td>4 1/2″</td><td><strong>7″</strong></td></tr>
            <tr><td><strong>3″</strong></td><td>3 1/2″</td><td>3 7/8″</td><td><strong>4″</strong></td><td>5 1/8″</td><td><strong>8″</strong></td></tr>
            <tr><td><strong>3 1/2″</strong></td><td>4″</td><td>4 3/8″</td><td><strong>4 1/2″</strong></td><td>5 7/8″</td><td><strong>9″</strong></td></tr>
            <tr><td><strong>4″</strong></td><td>4 1/2″</td><td>4 7/8″</td><td><strong>5″ (Charm!)</strong></td><td>6 5/8″</td><td><strong>10″ (Layer!)</strong></td></tr>
            <tr><td><strong>4 1/2″</strong></td><td>5″</td><td>5 3/8″</td><td><strong>5 1/2″</strong></td><td>7 1/4″</td><td><strong>11″</strong></td></tr>
            <tr><td><strong>5″</strong></td><td>5 1/2″</td><td>5 7/8″</td><td><strong>6″</strong></td><td>8″</td><td><strong>12″</strong></td></tr>
            <tr><td><strong>6″</strong></td><td>6 1/2″</td><td>6 7/8″</td><td><strong>7″</strong></td><td>9 3/8″</td><td><strong>14″</strong></td></tr>
            <tr><td><strong>8″</strong></td><td>8 1/2″</td><td>8 7/8″</td><td><strong>9″</strong></td><td>12 1/4″</td><td><strong>18″ (FQ!)</strong></td></tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "Should I press HST seams open or to the dark side?",
        a: "When joining four or eight HSTs at a dense Pinwheel center, pressing seams open eliminates bulky four-layer fabric lumps so the center lies totally flat. When joining HSTs into simple rows or Chevron columns, pressing toward the darker fabric lets adjoining seams 'nest' and lock together snugly by feel."
      },
      {
        q: "Why do my trimmed HST corners have tiny 'dog ears' poking out?",
        a: "Dog ears are the 45-degree seam allowance tips extending past perpendicular edges. When you use our Trim-Friendly (+1\") sizing and square up all four sides (or snip corners with a slotted HST ruler), dog ears are trimmed off automatically, making alignment effortless."
      },
      {
        q: "Can I chain-piece dozens of 2-at-a-time HST pairs without cutting thread?",
        a: "Yes! Feed every marked pair down the right side of the diagonal line one after another like flags on a string, snip them apart or flip the entire chain around, and sew right back down the other side of the line!"
      }
    ],
    relatedCalculators: ["hst-calculator", "flying-geese-calculator", "quilt-block-palette-planner"]
  },

  /* ========================================================================
     GUIDE 4: FAT QUARTER & YARDAGE CUTTING YIELD CHART
     ======================================================================== */
  {
    slug: "fat-quarter-cutting-yield-chart",
    category: "Cutting Charts",
    readTime: "6 min read",
    shortTitle: "Fat Quarter, 1/2 Yard & 1 Yard Square Cutting Yield Chart",
    h1: "How Many Squares in a Fat Quarter, Half Yard & 1 Yard? (Complete Yield Chart)",
    seoTitle: "How Many Squares in a Fat Quarter & 1 Yard? – Complete Yield Chart",
    metaDescription:
      "Find out exactly how many 2.5\", 3.5\", 4.5\", 5\", 6.5\", and 10\" squares you can cut from a Fat Quarter (18\"×21\"), Fat Eighth, 1/4 yard, 1/2 yard, and 1 yard.",
    lead:
      "Never buy an extra Fat Quarter by guesswork again. Compare exact square cutting yields across Fat Eighths, Fat Quarters, regular quarter-yard strips, half yards, and full 42-inch WOF yards.",
    primaryCalcSlug: "fabric-cutting-calculator",
    primaryCalcLabel: "Open Custom Rectangle & Square Cutting Optimizer",
    contentHtml: `
      <h2>Why Usable Fat Quarter Width Is 21 Inches (Not 22 Inches)</h2>
      <p>
        Technically, slicing a 44-inch bolt down the center fold creates an <code>18″ × 22″</code> Fat Quarter. In real cutting room life, however, one short side still carries a <strong>0.5-inch to 0.75-inch printed selvage edge</strong>, and rotary squaring removes another quarter-inch! Smart American pattern writers always calculate Fat Quarter yields based on <strong>18″ × 21″ (or 18″ × 20.5″ if pre-washed)</strong> so your final column of squares never dips into printed selvage dots.
      </p>

      <h2>Master Square Cutting Yield Table (2″ to 10.5″ Cut Squares)</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Cut Square Size</th>
              <th>Fat Eighth (9×21″)</th>
              <th>Reg. 1/4 Yd (9×42″)</th>
              <th>Fat Quarter (18×21″)</th>
              <th>1/2 Yard (18×42″)</th>
              <th>3/4 Yard (27×42″)</th>
              <th>1 Full Yard (36×42″)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>2″ × 2″</strong></td><td>40</td><td>84</td><td><strong>90</strong></td><td>189</td><td>273</td><td><strong>378</strong></td></tr>
            <tr><td><strong>2 1/2″ × 2 1/2″</strong></td><td>24</td><td>48</td><td><strong>56</strong></td><td>112</td><td>160</td><td><strong>224</strong></td></tr>
            <tr><td><strong>3″ × 3″</strong></td><td>21</td><td>42</td><td><strong>42</strong></td><td>84</td><td>126</td><td><strong>168</strong></td></tr>
            <tr><td><strong>3 1/2″ × 3 1/2″</strong></td><td>12</td><td>24</td><td><strong>30</strong></td><td>60</td><td>84</td><td><strong>120</strong></td></tr>
            <tr><td><strong>4″ × 4″</strong></td><td>10</td><td>20</td><td><strong>20</strong></td><td>40</td><td>60</td><td><strong>90</strong></td></tr>
            <tr><td><strong>4 1/2″ × 4 1/2″</strong></td><td>8</td><td>18</td><td><strong>16</strong></td><td>36</td><td>54</td><td><strong>72</strong></td></tr>
            <tr><td><strong>5″ × 5″</strong></td><td>4</td><td>8</td><td><strong>12</strong></td><td>24</td><td>40</td><td><strong>56</strong></td></tr>
            <tr><td><strong>5 1/2″ × 5 1/2″</strong></td><td>3</td><td>7</td><td><strong>9</strong></td><td>21</td><td>28</td><td><strong>42</strong></td></tr>
            <tr><td><strong>6″ × 6″</strong></td><td>3</td><td>7</td><td><strong>9</strong></td><td>21</td><td>28</td><td><strong>42</strong></td></tr>
            <tr><td><strong>6 1/2″ × 6 1/2″</strong></td><td>3</td><td>6</td><td><strong>6</strong></td><td>12</td><td>24</td><td><strong>30</strong></td></tr>
            <tr><td><strong>8 1/2″ × 8 1/2″</strong></td><td>2</td><td>4</td><td><strong>4</strong></td><td>8</td><td>12</td><td><strong>16</strong></td></tr>
            <tr><td><strong>10″ × 10″</strong></td><td>0</td><td>0</td><td><strong>2</strong></td><td>4</td><td>8</td><td><strong>12</strong></td></tr>
          </tbody>
        </table>
      </div>

      <div class="tip-callout">
        <strong>Spot the 5-Inch Square Surprise!</strong> Look at the <code>5″ × 5″</code> row above: a regular <code>9″ × 42″</code> quarter-yard off the bolt only gives you <strong>8 Charm squares</strong> (because 9 inches isn't tall enough for two rows of 5″!), whereas an <code>18″ × 21″</code> Fat Quarter gives you <strong>12 Charm squares</strong>—50% more usable blocks from the exact same quarter-yard price!
      </div>
    `,
    faqs: [
      {
        q: "How do I cut 12 five-inch squares cleanly from one Fat Quarter?",
        a: "Lay your 18\" × 21\" Fat Quarter horizontally with the 18-inch side vertical and the 21-inch side horizontal. True up the left edge, cut four vertical strips measuring 5 inches wide (using 20 inches of the 21-inch width), then sub-cut each 5\" × 18\" strip into three 5\" × 5\" squares (using 15 inches of height, leaving a neat 3\" × 20\" bonus scrap strip!)."
      },
      {
        q: "What if my pre-washed Fat Quarter shrank to 17.5\" × 20\"?",
        a: "At 17.5\" × 20\", you can still easily cut twelve 5-inch squares (3 × 5\" = 15\" tall; 4 × 5\" = 20\" wide)—just be very careful to take only a hair-thin 1/8-inch straightening trim before slicing your four 5-inch strips."
      },
      {
        q: "When is a regular 1/4-yard strip better than a Fat Quarter?",
        a: "A regular 9\" × 42\" quarter-yard strip beats a Fat Quarter for long narrow borders, sashing strips, binding, and 4.5-inch squares (where 9\" × 42\" yields 18 squares vs. only 16 from a Fat Quarter!)."
      }
    ],
    relatedCalculators: ["fabric-cutting-calculator", "precut-yardage-converter", "hst-calculator"]
  },

  /* ========================================================================
     GUIDE 5: QUILT BINDING YARDAGE & STRIP CHART
     ======================================================================== */
  {
    slug: "quilt-binding-yardage-strip-chart",
    category: "Yardage Cheat Sheets",
    readTime: "6 min read",
    shortTitle: "Quilt Binding Yardage Chart (2.25\" vs. 2.5\" Strips)",
    h1: "Quilt Binding Yardage & Strip Chart for Every Bed Size (2.25″ vs. 2.5″)",
    seoTitle: "Quilt Binding Yardage Chart – 2.25\" & 2.5\" Strips & Continuous Bias",
    metaDescription:
      "Fast printable quilt binding yardage chart for Baby, Throw, Twin, Full, Queen, and King quilts comparing 2.25-inch vs. 2.5-inch double-fold strips and bias squares.",
    lead:
      "Keep this one-glance binding table taped beside your sewing machine so you always buy the right binding cut and slice the exact number of Width-of-Fabric strips.",
    primaryCalcSlug: "quilt-binding-calculator",
    primaryCalcLabel: "Open Custom Quilt Binding & Continuous Bias Calculator",
    contentHtml: `
      <h2>2 1/4″ vs. 2 1/2″ Double-Fold Binding: Which Width Fits Your Quilt?</h2>
      <p>
        Both <code>2 1/4″</code> and <code>2 1/2″</code> double-fold strips are universally accepted across American quilt guilds, yet each excels in different finishing scenarios:
      </p>
      <ul>
        <li><strong>Choose 2 1/4″ Strips</strong> for low-loft 100% cotton or 80/20 batting when stitching to the front with a true 1/4″ seam and hand-slipstitching to the back. The binding folds tightly over the edge so it feels completely filled with batting—a benchmark that quilt show judges check by pinching the outer rim!</li>
        <li><strong>Choose 2 1/2″ Strips</strong> when machine-binding both sides, using thick wool or high-loft poly batting, attaching flannel/Minky backing, or using leftover 2.5-inch Jelly Roll strips.</li>
      </ul>

      <h2>Master Double-Fold Quilt Binding Reference Table (42″ Usable WOF)</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Quilt Category</th>
              <th>Quilt Top Size</th>
              <th>Total Linear Binding (+12″)</th>
              <th>WOF Strips to Cut</th>
              <th>Buy for 2 1/4″ Strips</th>
              <th>Buy for 2 1/2″ Strips</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Place Mat / Runner</strong></td><td>16″ × 42″</td><td>128″</td><td>4 strips</td><td><strong>1/4 yd</strong> (9″)</td><td><strong>3/8 yd</strong> (10″)</td></tr>
            <tr><td><strong>Baby / Crib</strong></td><td>36″ × 52″</td><td>188″</td><td>5 strips</td><td><strong>3/8 yd</strong> (11.25″)</td><td><strong>3/8 yd</strong> (12.5″)</td></tr>
            <tr><td><strong>Toddler / Large Crib</strong></td><td>42″ × 56″</td><td>208″</td><td>6 strips</td><td><strong>3/8 yd</strong> (13.5″)</td><td><strong>1/2 yd</strong> (15″)</td></tr>
            <tr><td><strong>Couch Throw</strong></td><td>60″ × 72″</td><td>276″</td><td>7 strips</td><td><strong>1/2 yd</strong> (15.75″)</td><td><strong>1/2 yd</strong> (17.5″)</td></tr>
            <tr><td><strong>Twin</strong></td><td>68″ × 86″</td><td>320″</td><td>9 strips</td><td><strong>5/8 yd</strong> (20.25″)</td><td><strong>5/8 yd</strong> (22.5″)</td></tr>
            <tr><td><strong>Full / Double</strong></td><td>84″ × 90″</td><td>360″</td><td>10 strips</td><td><strong>5/8 yd</strong> (22.5″)</td><td><strong>3/4 yd</strong> (25″)</td></tr>
            <tr><td><strong>Queen</strong></td><td>90″ × 95″</td><td>382″</td><td>10 strips</td><td><strong>5/8 yd</strong> (22.5″)</td><td><strong>3/4 yd</strong> (25″)</td></tr>
            <tr><td><strong>King</strong></td><td>108″ × 96″</td><td>420″</td><td>11 strips</td><td><strong>3/4 yd</strong> (24.75″)</td><td><strong>7/8 yd</strong> (27.5″)</td></tr>
            <tr><td><strong>California King</strong></td><td>104″ × 104″</td><td>428″</td><td>11 strips</td><td><strong>3/4 yd</strong> (24.75″)</td><td><strong>7/8 yd</strong> (27.5″)</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Foolproof 45-Degree Diagonal Closing Join (No Math Guessing!)</h2>
      <p>
        To join your beginning and ending binding tails seamlessly on the quilt edge: stop sewing 12 inches before your start point. Fold the starting tail back cleanly, overlap the ending tail past that fold by an exact piece of scrap binding strip (<strong>2 1/4″ overlap for 2 1/4″ binding, or 2 1/2″ overlap for 2 1/2″ binding</strong>), snip straight off, unfold both strips right-sides together at 90 degrees, and stitch corner-to-corner diagonally! Test-lay flat on the quilt edge before trimming the 1/4-inch triangle seam allowance.
      </p>
    `,
    faqs: [
      {
        q: "How do I get crisp 90-degree mitered binding corners every single time?",
        a: "Stop stitching exactly 1/4 inch BEFORE reaching the raw corner of the quilt (mark a pin dot 1/4\" from the edge and backstitch one stitch). Remove from the needle, fold the binding strip straight UP at a 45-degree diagonal away from the quilt, then fold it straight DOWN flush with the next raw edge and start stitching right from the top fold."
      },
      {
        q: "Should I press diagonal binding joining seams open before folding the binding in half?",
        a: "Yes! Pressing the little 45-degree joining seams open before pressing the long binding strip in half lengthwise cuts the seam thickness in half so it feeds effortlessly under your walking foot."
      },
      {
        q: "Is 1/2 yard always safe to buy for Throw quilt binding?",
        a: "Yes—1/2 yard equals 18 vertical inches off the bolt, which easily yields seven 2.5-inch strips (7 × 2.5\" = 17.5\") or eight 2.25-inch strips (8 × 2.25\" = 18\"), covering any throw up to 64\" × 76\"."
      }
    ],
    relatedCalculators: ["quilt-binding-calculator", "quilt-backing-calculator", "precut-yardage-converter"]
  },

  /* ========================================================================
     GUIDE 6: PRE-CUT FABRIC DIMENSIONS GUIDE
     ======================================================================== */
  {
    slug: "precut-fabric-dimensions-guide",
    category: "Fabric Knowledge",
    readTime: "6 min read",
    shortTitle: "Pre-Cut Fabric Dimensions: Jelly Roll, Charm Pack & Layer Cake",
    h1: "US Pre-Cut Quilting Fabric Dimensions Guide (All Brand Names Compared)",
    seoTitle: "Pre-Cut Fabric Sizes Chart – Jelly Roll, Charm Pack & Layer Cake Guide",
    metaDescription:
      "Complete reference to American pre-cut fabric bundles—Jelly Rolls, Rolie Polies, Charm Packs, Layer Cakes, Ten Squares, Jolly Bars, Fat Quarters, and Honey Buns.",
    lead:
      "Confused when one pattern asks for a Rolie Polie while another calls for a Design Roll or Bali Pop? Translate every US fabric manufacturer's bundle name and exact inch dimension here.",
    primaryCalcSlug: "precut-yardage-converter",
    primaryCalcLabel: "Open Pre-Cut to Yardage & Square Yield Converter",
    contentHtml: `
      <h2>Why Different Quilt Brands Use Different Names for the Exact Same Size</h2>
      <p>
        When Moda Fabrics popularized pre-cut coordinated designer collections across American quilt shops in the mid-2000s, they trademarked bakery-inspired names: <strong>Jelly Roll®</strong>, <strong>Charm Pack®</strong>, <strong>Layer Cake®</strong>, <strong>Honey Bun®</strong>, and <strong>Turnovers®</strong>. Because those names are registered trademarks, every other US fabric house (Robert Kaufman, Riley Blake, Hoffman, FreeSpirit, Andover, Benartex) created its own brand nickname for the exact same standard dimensions!
      </p>

      <h2>Complete Cross-Brand US Pre-Cut Bundle Dictionary &amp; Size Chart</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Exact Cut Dimensions</th>
              <th>Moda Fabrics Name</th>
              <th>Riley Blake / Robert Kaufman / Other Names</th>
              <th>Pieces Per Pack</th>
              <th>Total Yardage Equiv.</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>2 1/2″ × 2 1/2″</strong></td>
              <td>Mini Charm Pack</td>
              <td> Moda Candy / 2.5″ Bit Pack</td>
              <td>42 squares</td>
              <td>1/4 Yard</td>
            </tr>
            <tr>
              <td><strong>5″ × 5″</strong></td>
              <td>Charm Pack</td>
              <td>5″ Stacker (RBD) / 5″ Karat / Charmers</td>
              <td>42 squares</td>
              <td>3/4 Yard</td>
            </tr>
            <tr>
              <td><strong>10″ × 10″</strong></td>
              <td>Layer Cake</td>
              <td>10″ Stacker (RBD) / Ten Squares (RK) / Patio Pack</td>
              <td>42 squares</td>
              <td>2 7/8 Yards</td>
            </tr>
            <tr>
              <td><strong>5″ × 10″</strong></td>
              <td>Jolly Bar</td>
              <td>Half-Layer Brick Pack</td>
              <td>42 rectangles</td>
              <td>1 3/8 Yards</td>
            </tr>
            <tr>
              <td><strong>1 1/2″ × 42″</strong></td>
              <td>Honey Bun</td>
              <td>Skinny Strips / 1.5″ Design Roll</td>
              <td>40 strips</td>
              <td>1 5/8 Yards</td>
            </tr>
            <tr>
              <td><strong>2 1/2″ × 42″</strong></td>
              <td>Jelly Roll</td>
              <td>Rolie Polie (RBD) / Roll Up (RK) / Bali Pop (Hoffman)</td>
              <td>40 strips</td>
              <td>2 3/4 Yards</td>
            </tr>
            <tr>
              <td><strong>6″ Half-Sq Triangles</strong></td>
              <td>Turnovers</td>
              <td>Pre-Cut 6″ Triangle Stack</td>
              <td>80 triangles</td>
              <td>1 1/2 Yards</td>
            </tr>
            <tr>
              <td><strong>9″ × 21″ (or 22″)</strong></td>
              <td>Fat Eighth Bundle</td>
              <td>F8 Collector Bundle</td>
              <td>8 to 40 cuts</td>
              <td>1/8 yd per piece</td>
            </tr>
            <tr>
              <td><strong>18″ × 21″ (or 22″)</strong></td>
              <td>Fat Quarter Bundle</td>
              <td>FQ Collector Tower</td>
              <td>12 to 40 cuts</td>
              <td>1/4 yd per piece</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>How Many Pre-Cut Packs Make a Throw or Queen Quilt?</h2>
      <ul>
        <li><strong>Charm Packs (5″ squares):</strong> 1 pack makes a Baby top (with sashing/border); 3 to 4 packs make a generous Throw; 7 to 8 packs make a Queen quilt.</li>
        <li><strong>Jelly Rolls (2.5″ strips):</strong> 1 single 40-strip Jelly Roll (famous for the 1,600-inch Jelly Roll Race quilt!) finishes at roughly <code>50″ × 64″</code>—add a 4-inch fabric border for a full <code>58″ × 72″</code> couch throw; 2 Jelly Rolls make a Queen top.</li>
        <li><strong>Layer Cakes (10″ squares):</strong> 1 single 42-piece Layer Cake arranged 6 × 7 finishes at <code>57″ × 66.5″</code> right out of the wrapper; 2 Layer Cakes easily cover a Queen bed!</li>
      </ul>
    `,
    faqs: [
      {
        q: "Do Batik Jelly Rolls (like Hoffman Bali Pops) have pinked edges?",
        a: "Usually no! Because Indonesian batik fabrics have a super-tight high-thread-count weave that resists fraying, most batik 2.5-inch strip rolls are rotary straight-cut rather than zig-zag pinked, making accurate 1/4-inch seam alignment extra easy."
      },
      {
        q: "Why do some Charm Packs have duplicate prints inside?",
        a: "Standard designer fabric collections usually contain 28 to 36 skus (prints), whereas a Charm Pack or Layer Cake always contains 42 squares—so manufacturers include two squares of 6 to 12 versatile blender prints to round out the stack to 42."
      },
      {
        q: "What is a Moda Jolly Bar?",
        a: "A Jolly Bar is a 42-piece stack of 5\" × 10\" rectangles (literally a Layer Cake sliced neatly in half) packaged with a free exclusive pattern tucked right under the paper band."
      }
    ],
    relatedCalculators: ["precut-yardage-converter", "fabric-cutting-calculator", "quilt-size-block-calculator"]
  }
];
