/**
 * Guides 7–12: Comprehensive US Quilting Reference Charts & Long-Form SEO Guides
 */
export const GUIDES_PART2 = [
  /* ========================================================================
     GUIDE 7: QUILT BORDER MITERED VS BUTTED GUIDE
     ======================================================================== */
  {
    slug: "quilt-border-mitered-butted-guide",
    category: "Borders & Framing",
    readTime: "6 min read",
    shortTitle: "How to Calculate & Sew Flat Quilt Borders (Mitered vs. Butted)",
    h1: "How to Calculate & Attach Flat Quilt Borders (Mitered vs. Butted Corners)",
    seoTitle: "How to Measure Quilt Borders – Mitered vs. Butted Yardage Formula",
    metaDescription:
      "Learn the 3-measurement center-averaging trick that stops wavy quilt borders forever, plus exact yardage formulas for straight-butted and 45-degree mitered borders.",
    lead:
      "Wavy, ruffled outer borders are the #1 issue longarm quilters see on incoming tops. Use the 3-point center measurement method to keep every border dead flat and square.",
    primaryCalcSlug: "quilt-border-sashing-calculator",
    primaryCalcLabel: "Open Border, Sashing & Cornerstone Yardage Calculator",
    contentHtml: `
      <h2>Why Sewing Unmeasured Border Strips Causes Wavy Quilt Edges</h2>
      <p>
        It feels tempting to stitch a long continuous border strip onto the side of your quilt top and simply trim it flush at the corner. Unfortunately, the outer perimeter of a pieced quilt top has been handled, pressed, and tugged far more than the interior—and feed dogs on domestic sewing machines push the bottom fabric layer slightly faster than the top layer. Sewing an unmeasured strip stretches that outer edge by an extra 1 to 2 inches, creating "lettuce-edge" waves that fold into tucks under a longarm needle!
      </p>

      <h2>The Guild-Standard 3-Measurement Center Averaging Method</h2>
      <ol>
        <li><strong>Measure Vertically in 3 Interior Spots:</strong> Lay your pressed quilt top flat on the floor or wide table. Measure the top-to-bottom length once right down the dead center, and once 6 inches in from the left and right interior block seams (never along the raw outer edge!).</li>
        <li><strong>Average Those 3 Numbers:</strong> If your three measurements read <code>72″</code>, <code>72 1/4″</code>, and <code>71 3/4″</code>, your true target length is <strong>72 inches</strong>.</li>
        <li><strong>Cut Both Side Borders to That Exact Length:</strong> Fold the border strip and quilt edge in half and quarters, pin at the ends and quarter marks, and stitch with the fuller layer down against the feed dogs so the feed dogs ease the fullness invisibly!</li>
        <li><strong>Repeat Horizontally After Pressing Side Borders Out:</strong> Measure across the center width (including the newly attached side borders) in three interior spots to cut your top and bottom strips.</li>
      </ol>

      <h2>Butted vs. 45-Degree Mitered Border Comparison Table</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Straight-Butted Borders</th>
              <th>45-Degree Mitered Borders</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Best Fabric Prints</strong></td>
              <td>Solids, blenders, tossed florals, plaids</td>
              <td>Directional stripes, ornate frame prints, multiple sewn border units</td>
            </tr>
            <tr>
              <td><strong>Extra Strip Length Required</strong></td>
              <td>Exact quilt side measurement</td>
              <td>Quilt side + (2 × Finished Border Width) + 4″ handling tail</td>
            </tr>
            <tr>
              <td><strong>Multiple Nested Borders</strong></td>
              <td>Sew inner border around all 4 sides first, then outer border</td>
              <td>Sew inner + outer border strips together into 1 wide unit first, then miter all layers in 1 seam!</td>
            </tr>
            <tr>
              <td><strong>Skill Level</strong></td>
              <td>Beginner-friendly (15 minutes)</td>
              <td>Intermediate (requires stopping needle 1/4″ from inner corner)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "Should I join multiple WOF border strips with straight or 45-degree seams?",
        a: "On busy patterned prints, a 45-degree diagonal join blends the seam across the print far more invisibly than a straight vertical seam. On solid fabrics, either straight or diagonal joins pressed open work great."
      },
      {
        q: "Which side goes on top when easing a slightly stretched quilt edge into a cut border?",
        a: "Always place the LONGER (slightly stretched) layer on the BOTTOM against the sewing machine feed dogs! Feed dogs naturally pull the bottom layer slightly faster than the presser foot moves the top layer, easing out up to 1/2 inch of fullness automatically."
      }
    ],
    relatedCalculators: ["quilt-border-sashing-calculator", "quilt-backing-calculator", "quilt-size-block-calculator"]
  },

  /* ========================================================================
     GUIDE 8: QST & HOURGLASS BLOCK CUTTING CHART
     ======================================================================== */
  {
    slug: "qst-hourglass-cutting-chart",
    category: "Triangle Math",
    readTime: "6 min read",
    shortTitle: "Quarter-Square Triangle (QST) & Hourglass Cutting Chart",
    h1: "Quarter-Square Triangle (QST) & Hourglass Unit Cutting Chart",
    seoTitle: "Quarter-Square Triangle (QST) Cutting Chart – Hourglass Block Math",
    metaDescription:
      "Printable Quarter-Square Triangle (QST) and Hourglass block cutting chart from 2-inch to 8-inch finished units—keeping every outer edge on stable straight grain.",
    lead:
      "Building Ohio Stars, Yankee Pride blocks, or setting triangles for an on-point quilt? Learn why adding 1 1/2 inches gives stress-free straight-grain QST units every time.",
    primaryCalcSlug: "hst-calculator",
    primaryCalcLabel: "Open QST & Half-Square Triangle Calculator",
    contentHtml: `
      <h2>Why Quarter-Square Triangles Keep On-Point Quilt Edges From Stretching</h2>
      <p>
        Whenever a triangle's long hypotenuse sits along the outside edge of a quilt block (as in <strong>Ohio Star points</strong>, <strong>Hourglass blocks</strong>, or <strong>side setting triangles</strong> on diagonal quilts), cutting a simple Half-Square Triangle puts stretchy 45-degree bias right on the block perimeter! By dividing a square twice diagonally into <strong>four Quarter-Square Triangles (QSTs)</strong>, that long outer edge lies on the rock-solid straight grain while the bias edges hide safely inside the X seams.
      </p>

      <div class="formula-box">
        <span class="formula-box__title">2-at-a-Time Hourglass / QST Formula (Finished = F)</span>
        Exact Textbook Starting Square = Finished Size + 1 1/4″<br>
        Trim-Friendly Oversized Starting Square = Finished Size + 1 1/2″ (Trim finished unit to F + 1/2″)<br>
        On-Point Side Setting Triangles (Cut 1 Square into 4) = (Finished Block × 1.414) + 1 1/4″
      </div>

      <h2>Printable QST / Hourglass Cutting Table (2″ to 8″ Finished)</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Finished QST Size</th>
              <th>Square Unit Trim-To</th>
              <th>Exact Starting Sq (+1 1/4″)</th>
              <th>Trim-Friendly Sq (+1 1/2″)</th>
              <th>Yield Per Pair of Squares</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>2″ × 2″</strong></td><td>2 1/2″ × 2 1/2″</td><td>3 1/4″</td><td><strong>3 1/2″</strong></td><td>2 Hourglass QSTs</td></tr>
            <tr><td><strong>2 1/2″ × 2 1/2″</strong></td><td>3″ × 3″</td><td>3 3/4″</td><td><strong>4″</strong></td><td>2 Hourglass QSTs</td></tr>
            <tr><td><strong>3″ × 3″</strong> (9″ Ohio Star)</td><td>3 1/2″ × 3 1/2″</td><td>4 1/4″</td><td><strong>4 1/2″</strong></td><td>2 Hourglass QSTs</td></tr>
            <tr><td><strong>3 1/2″ × 3 1/2″</strong></td><td>4″ × 4″</td><td>4 3/4″</td><td><strong>5″ (Charm!)</strong></td><td>2 Hourglass QSTs</td></tr>
            <tr><td><strong>4″ × 4″</strong> (12″ Ohio Star)</td><td>4 1/2″ × 4 1/2″</td><td>5 1/4″</td><td><strong>5 1/2″</strong></td><td>2 Hourglass QSTs</td></tr>
            <tr><td><strong>4 1/2″ × 4 1/2″</strong></td><td>5″ × 5″</td><td>5 3/4″</td><td><strong>6″</strong></td><td>2 Hourglass QSTs</td></tr>
            <tr><td><strong>5″ × 5″</strong></td><td>5 1/2″ × 5 1/2″</td><td>6 1/4″</td><td><strong>6 1/2″</strong></td><td>2 Hourglass QSTs</td></tr>
            <tr><td><strong>6″ × 6″</strong></td><td>6 1/2″ × 6 1/2″</td><td>7 1/4″</td><td><strong>7 1/2″</strong></td><td>2 Hourglass QSTs</td></tr>
            <tr><td><strong>8″ × 8″</strong></td><td>8 1/2″ × 8 1/2″</td><td>9 1/4″</td><td><strong>9 1/2″</strong></td><td>2 Hourglass QSTs</td></tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "How do you sew 2-at-a-time Hourglass QST units without handling tiny loose triangles?",
        a: "First make two regular Half-Square Triangles from one Pair of starting squares (press seams toward the dark fabric, do NOT trim yet!). Next, place those two HSTs right-sides together with opposite colors facing each other so the center seams nest tightly, draw a diagonal line perpendicular to the existing seam, stitch 1/4\" on both sides of the line, cut apart, and trim both Hourglass blocks to F + 1/2\"!"
      },
      {
        q: "How do I spin the center intersection of an Hourglass block so it lies super flat?",
        a: "Pop out the 2 tiny stitches held inside the 1/4-inch seam allowance right where the seams cross at the center X, then press the four seam segments in a pinwheel circle—zero center lump!"
      }
    ],
    relatedCalculators: ["hst-calculator", "flying-geese-calculator", "quilt-block-palette-planner"]
  },

  /* ========================================================================
     GUIDE 9: FLYING GEESE NO-WASTE CUTTING CHART
     ======================================================================== */
  {
    slug: "flying-geese-no-waste-cutting-chart",
    category: "Triangle Math",
    readTime: "6 min read",
    shortTitle: "No-Waste 4-at-a-Time Flying Geese Cutting Chart",
    h1: "Flying Geese Quilt Math: No-Waste 4-at-a-Time Printable Cutting Chart",
    seoTitle: "Flying Geese Cutting Chart – No-Waste 4-at-a-Time Formula & Sizes",
    metaDescription:
      "Master the No-Waste 4-at-a-Time Flying Geese method with exact (+1 1/4\" / +7/8\") and oversized trim-down (+1 1/2\" / +1\") cutting charts for every block size.",
    lead:
      "Four crisp Flying Geese from five simple squares—with zero wasted scrap triangles and straight-of-grain outer edges on every single piece.",
    primaryCalcSlug: "flying-geese-calculator",
    primaryCalcLabel: "Open Interactive Flying Geese Yardage Calculator",
    contentHtml: `
      <h2>Step-by-Step: How 1 Large Square + 4 Small Squares Become 4 Geese</h2>
      <ol>
        <li><strong>Draw Diagonals on All 4 Small "Sky" Squares:</strong> Mark a single corner-to-corner pencil line on the wrong side of your four smaller squares.</li>
        <li><strong>Nest Two Small Squares on Opposite Corners of the Large "Goose" Square:</strong> Place right-sides together so the marked pencil lines form one continuous diagonal across the large square (the inner tips of the two small squares will overlap in the middle by roughly 3/8″—do NOT pull them apart!).</li>
        <li><strong>Stitch &amp; Slice into Two Heart-Shaped Units:</strong> Sew a 1/4″ seam on both sides of the diagonal line, slice right down the pencil line, and press both small triangle wings upward.</li>
        <li><strong>Add the Remaining Two Sky Squares:</strong> Place one small square into the remaining corner of each heart unit with the marked line pointing up between the two open wings. Stitch 1/4″ on both sides of the line, slice apart, press open, and trim all 4 Flying Geese to <code>(Finished Height + 1/2″) × (Finished Width + 1/2″)</code>!</li>
      </ol>

      <h2>Complete No-Waste Flying Geese Chart (1″×2″ up to 6″×12″ Finished)</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Finished Size (H × W)</th>
              <th>Unfinished Trim Size</th>
              <th>Matching Sawtooth Star</th>
              <th>Oversized 1 Large Sq (+1.5″)</th>
              <th>Oversized 4 Small Sq (+1″)</th>
              <th>Exact 1 Large / 4 Small</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>1″ × 2″</strong></td><td>1 1/2″ × 2 1/2″</td><td>4″ Mini Star</td><td><strong>3 1/2″</strong></td><td><strong>2″</strong></td><td>3 1/4″ &amp; 1 7/8″</td></tr>
            <tr><td><strong>1 1/2″ × 3″</strong></td><td>2″ × 3 1/2″</td><td>6″ Star Block</td><td><strong>4 1/2″</strong></td><td><strong>2 1/2″</strong></td><td>4 1/4″ &amp; 2 3/8″</td></tr>
            <tr><td><strong>2″ × 4″</strong></td><td>2 1/2″ × 4 1/2″</td><td>8″ Star Block</td><td><strong>5 1/2″</strong></td><td><strong>3″</strong></td><td>5 1/4″ &amp; 2 7/8″</td></tr>
            <tr><td><strong>2 1/4″ × 4 1/2″</strong></td><td>2 3/4″ × 5″</td><td>9″ Star Block</td><td><strong>6″</strong></td><td><strong>3 1/4″</strong></td><td>5 3/4″ &amp; 3 1/8″</td></tr>
            <tr><td><strong>2 1/2″ × 5″</strong></td><td>3″ × 5 1/2″</td><td>10″ Star Block</td><td><strong>6 1/2″</strong></td><td><strong>3 1/2″</strong></td><td>6 1/4″ &amp; 3 3/8″</td></tr>
            <tr><td><strong>3″ × 6″</strong></td><td>3 1/2″ × 6 1/2″</td><td>12″ Star Block</td><td><strong>7 1/2″</strong></td><td><strong>4″</strong></td><td>7 1/4″ &amp; 3 7/8″</td></tr>
            <tr><td><strong>4″ × 8″</strong></td><td>4 1/2″ × 8 1/2″</td><td>16″ Star Block</td><td><strong>9 1/2″</strong></td><td><strong>5″</strong></td><td>9 1/4″ &amp; 4 7/8″</td></tr>
            <tr><td><strong>5″ × 10″</strong></td><td>5 1/2″ × 10 1/2″</td><td>20″ Medallion</td><td><strong>11 1/2″</strong></td><td><strong>6″</strong></td><td>11 1/4″ &amp; 5 7/8″</td></tr>
            <tr><td><strong>6″ × 12″</strong></td><td>6 1/2″ × 12 1/2″</td><td>24″ Barn Star</td><td><strong>13 1/2″</strong></td><td><strong>7″</strong></td><td>13 1/4″ &amp; 6 7/8″</td></tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "Why did my Flying Geese come out slightly smaller than expected with the +1 1/4\" / +7/8\" chart?",
        a: "Because you fold the fabric over two diagonal seams using 50wt cotton thread, even a hair-width fold bounce costs 1/16 inch per side! Switching to our Oversized (+1 1/2\" and +1\") columns eliminates that risk completely and lets you trim every unit to exact dimensions."
      },
      {
        q: "Where should the bottom diagonal seams exit on a perfectly trimmed Flying Geese unit?",
        a: "When properly trimmed, the two lower diagonal seams bisect the exact bottom-left and bottom-right raw corners (forming tiny 45-degree X marks right into the bottom corners), while the top point sits exactly 1/4 inch below the top raw edge!"
      }
    ],
    relatedCalculators: ["flying-geese-calculator", "hst-calculator", "quilt-block-palette-planner"]
  },

  /* ========================================================================
     GUIDE 10: SCANT 1/4-INCH SEAM ALLOWANCE GUIDE
     ======================================================================== */
  {
    slug: "scant-quarter-inch-seam-guide",
    category: "Precision Piecing",
    readTime: "5 min read",
    shortTitle: "Mastering the Scant 1/4-Inch Seam Allowance",
    h1: "Mastering the Scant 1/4-Inch Seam: Why Quilt Blocks Come Out 1/4″ Too Small",
    seoTitle: "Scant 1/4-Inch Seam Allowance Test – Fix Undersized Quilt Blocks",
    metaDescription:
      "Perform the 3-strip 6.5-inch quilt guild seam test in 3 minutes to calibrate your sewing machine's scant 1/4-inch seam allowance and keep 12-inch blocks exact.",
    lead:
      "If your 12 1/2-inch unfinished Nine-Patch or Log Cabin blocks keep shrinking to 12 1/8 inches, your cutting isn't to blame—thread thickness and fold-turn take-up are!",
    primaryCalcSlug: "quilt-block-palette-planner",
    primaryCalcLabel: "Open 12-Inch Block & Colorway Studio",
    contentHtml: `
      <h2>What Is a "Scant" 1/4-Inch Seam (And Why Does Thread Eat Fabric)?</h2>
      <p>
        If you stitch two <code>2 1/2″</code> fabric squares together using an exact mathematical <code>0.250″</code> needle distance from the raw edge, press the seam to one side, and lay an acrylic ruler across the top, your unit will NOT measure <code>4 1/2″</code>—it will measure roughly <strong>4 7/16″</strong>! Multiply that tiny 1/16-inch loss across six vertical seams inside an intricate star block, and your block finishes nearly <strong>3/8 inch too small</strong>.
      </p>
      <p>
        Where did the missing fabric go? Into the <strong>"turn of the cloth"</strong>: two layers of cotton plus the thickness of 50-weight sewing thread have to climb up and fold over the ridge of the stitch line. A <strong>scant 1/4-inch seam</strong> places the needle literally <strong>one to two thread-widths narrower</strong> than a full 1/4 inch (roughly <code>0.235″ to 0.242″</code>) so that once pressed flat, the finished exterior measurement equals exact mathematical perfection!
      </p>

      <h2>The 3-Minute Three-Strip Calibration Test</h2>
      <ol>
        <li><strong>Cut Three Exact Strips:</strong> Cut two dark strips and one light center strip each measuring exactly <strong>2 1/2″ × 5″</strong>.</li>
        <li><strong>Sew Together Side-by-Side:</strong> Stitch the light strip between the two dark strips using your machine's 1/4-inch patchwork foot, and press both seams toward the dark strips (just as you would in a Nine-Patch).</li>
        <li><strong>Measure ONLY the Center Light Strip:</strong> Lay your acrylic ruler across the front of the sewn unit. The center light strip has seams on both sides, so it must measure <strong>dead-on 2.00 inches wide</strong> (and the whole 3-strip unit must measure <strong>6 1/2 inches wide</strong>):
          <ul>
            <li>If the center strip is <strong>smaller than 2″</strong> (e.g. 1 15/16″): Your seam is too wide—shift your needle 1 click right or move your seam tape 1 hair inward.</li>
            <li>If the center strip is <strong>wider than 2″</strong> (e.g. 2 1/16″): Your seam is too skinny—shift your needle 1 click left so seams remain strong and won't pop open.</li>
          </ul>
        </li>
      </ol>
    `,
    faqs: [
      {
        q: "Does thread weight change my scant 1/4-inch seam calibration?",
        a: "Dramatically! Switching from thicker 40wt thread down to fine 50wt 2-ply cotton (like Aurifil 50wt or MasterPiece) immediately recovers nearly 1/32 inch per seam without touching your needle position because fine thread takes far less fold room."
      },
      {
        q: "Should I still sew a scant 1/4-inch seam if I press seams open?",
        a: "When pressing seams completely OPEN rather than to one side, there is almost zero fold-over ridge loss—so an exact 1/4-inch seam (rather than a scant seam) usually hits the target measurement right on the nose. Always run the 3-strip test using your preferred pressing style!"
      }
    ],
    relatedCalculators: ["quilt-block-palette-planner", "hst-calculator", "fabric-cutting-calculator"]
  },

  /* ========================================================================
     GUIDE 11: PREPARING A QUILT FOR A LONGARM QUILTER
     ======================================================================== */
  {
    slug: "preparing-quilt-for-longarm-quilter",
    category: "Longarm Prep",
    readTime: "6 min read",
    shortTitle: "Longarm Quilting Prep Checklist: Overages, Seams & Borders",
    h1: "How to Prepare Your Quilt Top & Backing for a Longarm Quilter (US Studio Checklist)",
    seoTitle: "How to Prepare a Quilt for a Longarm Quilter – 8-Point Checklist",
    metaDescription:
      "Save extra studio prep fees and avoid tucks on the frame with this 8-point US longarm quilting preparation checklist covering 4-inch overages, stay-stitching, and backing seams.",
    lead:
      "Follow this step-by-step intake checklist used by professional American longarm studios so your quilt loads square, stitches puckers-free, and avoids rush prep surcharges.",
    primaryCalcSlug: "quilt-backing-calculator",
    primaryCalcLabel: "Verify Your Exact +8″ Longarm Backing Size",
    contentHtml: `
      <h2>Why Longarm Frames Demand Specific Backing Preparation</h2>
      <p>
        Unlike domestic machine quilting where all three layers are pin-basted together as a single sandwich, a professional 12-foot or 14-foot longarm frame mounts your <strong>quilt backing and quilt top onto separate steel rollers under even tension</strong> while the batting floats flat between them. Canvas leader cloths attach along the top and bottom raw edges of your backing, while heavy spring clamps grip the left and right sides so the 18-inch throat of the machine head never collides with metal hardware.
      </p>

      <h2>The 8-Point Longarm Studio Drop-Off Checklist</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Prep Step</th>
              <th>What Your Longarm Quilter Needs</th>
              <th>Why It Matters on the Frame</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. +4″ Per Side Backing &amp; Batting</strong></td>
              <td>At least 8″ wider and 8″ longer than finished top</td>
              <td>Keeps side clamps &amp; top/bottom leader pins clear of the hopping foot</td>
            </tr>
            <tr>
              <td><strong>2. Square 90° Backing Corners</strong></td>
              <td>Opposite edges equal length; straight top/bottom cut</td>
              <td>Crooked backing rolls up tighter on one end, causing diagonal wrinkles</td>
            </tr>
            <tr>
              <td><strong>3. Selvages Removed From Seams</strong></td>
              <td>1/2″ backing seams pressed open, zero tight selvage</td>
              <td>Tight selvages create high tension bands and post-wash puckering</td>
            </tr>
            <tr>
              <td><strong>4. Victory Stay-Stitching</strong></td>
              <td>Stitch 1/8″ around outer perimeter of pieced borders</td>
              <td>Prevents outer pieced seams from popping open while stretched on rollers</td>
            </tr>
            <tr>
              <td><strong>5. Snip Dark Loose Threads</strong></td>
              <td>Clip stray dark threads behind light background fabrics</td>
              <td>Dark thread tails shadow visibly right through white cotton once quilted!</td>
            </tr>
            <tr>
              <td><strong>6. Do NOT Baste Layers Together</strong></td>
              <td>Keep top, batting, and backing folded separately</td>
              <td>Each layer attaches independently to different rollers on the frame</td>
            </tr>
            <tr>
              <td><strong>7. Mark Top Edge With Safety Pin</strong></td>
              <td>Pin a paper note reading "TOP" on directional tops/backs</td>
              <td>Ensures directional prints and ombre fades load right-side up</td>
            </tr>
            <tr>
              <td><strong>8. Remove Buttons &amp; 3D Beads</strong></td>
              <td>Add embellishments AFTER longarming</td>
              <td>Hard buttons shatter titanium longarm needles and knock out timing</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: "What is 'Victory Stitching' around the edge of a quilt top?",
        a: "Whenever your quilt has pieced blocks or piano-key strips extending right to the raw outer edge (with no solid outer border), stitching a quick 1/8-inch stay-stitch lap around all four outer edges keeps those dozens of tiny perpendicular seams from splitting open while your quilter smooths the top on the frame."
      },
      {
        q: "Should I trim my backing and batting after getting my quilt back from the longarm studio?",
        a: "Unless you paid for the studio's binding service, most longarmers return your quilted sandwich untrimmed so the extra perimeter stabilizes the edges during shipping—square up flush with the raw edge of your quilt top right before stitching on your binding!"
      }
    ],
    relatedCalculators: ["quilt-backing-calculator", "quilt-pricing-cost-calculator", "quilt-binding-calculator"]
  },

  /* ========================================================================
     GUIDE 12: HOW TO PRICE HANDMADE QUILTS FOR SALE IN THE US
     ======================================================================== */
  {
    slug: "how-to-price-handmade-quilts-us",
    category: "Quilt Business",
    readTime: "7 min read",
    shortTitle: "How to Price Handmade Quilts for Sale in the US (Etsy & Commissions)",
    h1: "How to Price Handmade Quilts for Sale in the US (Worksheets & Real Market Rates)",
    seoTitle: "How to Price Handmade Quilts for Sale – US Commission Formula",
    metaDescription:
      "Stop underpricing your patchwork! Learn practical US handmade quilt pricing formulas for Etsy, craft fairs, T-shirt quilts, and custom memory commissions.",
    lead:
      "Selling handmade quilts profitably in the United States means matching your construction speed to the right market tier—and accounting for every hidden dollar of batting, longarming, and marketplace fees.",
    primaryCalcSlug: "quilt-pricing-cost-calculator",
    primaryCalcLabel: "Open Interactive Quilt Cost & Retail Margin Calculator",
    contentHtml: `
      <h2>The 3 Distinct Price Tiers in the American Handmade Quilt Market</h2>
      <p>
        New sellers often get discouraged seeing imported factory "quilts" at big-box department stores for $89 while bespoke studio quilts command $1,200+. In reality, successful US independent quiltmakers thrive by clearly positioning their work inside one of three transparent tiers:
      </p>
      <ol>
        <li><strong>Tier 1 — Fast Pre-Cut Gift &amp; Baby Quilts ($175 – $350):</strong> Built from Layer Cakes, Jelly Rolls, or large modern blocks in 4 to 7 total sewing hours and quilted domestically with straight-line walking-foot texture.</li>
        <li><strong>Tier 2 — Custom Memory &amp; Graduation T-Shirt Quilts ($325 – $695):</strong> High steady year-round US demand (high school graduation season April–June and Christmas October–December!). Uses Tricot fusible interfacing stabilization and computerized edge-to-edge longarm quilting.</li>
        <li><strong>Tier 3 — Bespoke Bed &amp; Heirloom Wedding Commissions ($850 – $2,200+):</strong> Custom palette consultation, intricate star/curved piecing, premium 108-inch backing, wool/cotton blend batting, and professional longarming.</li>
      </ol>

      <h2>Typical Cost Sheet Breakdown: 60″ × 72″ Custom American Throw Quilt</h2>
      <div class="table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Expense Line Item</th>
              <th>Shop / Studio Reality</th>
              <th>Dollar Cost (USD)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Quilt Top Cotton (4.5 yds @ $12.75)</strong></td><td> Quilt-shop quality 100% cotton</td><td>$57.38</td></tr>
            <tr><td><strong>Backing (3 7/8 yds 42″ or 2 yds 108″)</strong></td><td>Includes +8″ longarm margin</td><td>$42.00</td></tr>
            <tr><td><strong>Binding (1/2 yd) + 80/20 Batting</strong></td><td>Throw size packaged or roll cut</td><td>$36.50</td></tr>
            <tr><td><strong>Thread, Rotary Blade &amp; Starch Share</strong></td><td>Consumables per project</td><td>$11.00</td></tr>
            <tr><td><strong>Edge-to-Edge Longarm (4,320 sq.in. @ $0.025)</strong></td><td>Computerized pantograph</td><td>$108.00</td></tr>
            <tr><td><strong>Hard Materials Subtotal</strong></td><td><em>Out-of-pocket cash before labor!</em></td><td><strong>$254.88</strong></td></tr>
            <tr><td><strong>Skilled Labor (12 hrs @ $22.00/hr)</strong></td><td>Cutting, piecing, pressing &amp; binding</td><td>$264.00</td></tr>
            <tr><td><strong>Etsy / Card Processing &amp; Overhead (15%)</strong></td><td>Covers 6.5% transaction + 3% processing + shipping box</td><td>$77.83</td></tr>
            <tr><td><strong>Sustainable Retail Price</strong></td><td><strong>Profitable Custom Studio Quote</strong></td><td><strong>$596.71 (~$595)</strong></td></tr>
          </tbody>
        </table>
      </div>

      <div class="tip-callout">
        <strong>Always Include a Sewn Care Label:</strong> Under US consumer textile best practices (and to protect your reputation when gifting or selling), stitch a custom cotton care label into a back binding corner specifying: <em>"Machine wash cold gentle cycle with Color Catchers; tumble dry low or flat dry."</em>
      </div>
    `,
    faqs: [
      {
        q: "How much do T-shirt quilt makers charge per T-shirt block in the US?",
        a: "Most thriving American T-shirt quilt studios price transparently per shirt panel—typically $22 to $32 per shirt (all-inclusive of fusible interfacing, sashing, batting, backing, edge-to-edge longarm quilting, and machine binding), so a 20-shirt graduation throw prices cleanly around $480 to $600."
      },
      {
        q: "How can I lower retail price on craft-fair quilts without cutting my hourly wage?",
        a: "Buy background muslin/solids and 80/20 batting by the wholesale bolt/roll (cutting material costs by 35% to 45%), design around high-impact strip-pieced or 8-at-a-time HST blocks, and quilt simple organic wavy walking-foot lines in-house on 36\"×52\" baby quilts."
      }
    ],
    relatedCalculators: ["quilt-pricing-cost-calculator", "quilt-backing-calculator", "quilt-binding-calculator"]
  }
];
