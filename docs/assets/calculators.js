/* ==========================================================================
   Quilt Math Hub — Interactive US Quilting Calculator & SVG Diagram Engine
   Supports fractional inches ("80 1/2", "3/8", "2-1/4"), 1/8-yard rounding,
   live SVG cutting diagrams, Saved Cutting List (localStorage), and Print PDF.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "qmh_saved_cutting_list_v1";

  /* ------------------------------------------------------------------------
     1. US Imperial Fractional Inch & Yardage Math Utilities
     ------------------------------------------------------------------------ */
  function parseInches(raw, fallback = 0) {
    if (typeof raw === "number" && Number.isFinite(raw)) return Math.max(0, raw);
    if (!raw) return fallback;
    const cleaned = String(raw)
      .trim()
      .replace(/[″"”']/g, "")
      .replace(/-/g, " ")
      .replace(/\s+/g, " ");

    // Mixed fraction: "80 1/2"
    const mixedMatch = cleaned.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
    if (mixedMatch) {
      const whole = parseFloat(mixedMatch[1]);
      const num = parseFloat(mixedMatch[2]);
      const den = parseFloat(mixedMatch[3]);
      if (den > 0) return whole + num / den;
    }

    // Simple fraction: "3/8"
    const fracMatch = cleaned.match(/^(\d+)\s*\/\s*(\d+)$/);
    if (fracMatch) {
      const num = parseFloat(fracMatch[1]);
      const den = parseFloat(fracMatch[2]);
      if (den > 0) return num / den;
    }

    const numVal = parseFloat(cleaned);
    return Number.isFinite(numVal) && numVal >= 0 ? numVal : fallback;
  }

  function gcd(a, b) {
    return b ? gcd(b, a % b) : a;
  }

  function formatFraction(value, denom = 8, unitSymbol = "″") {
    if (!Number.isFinite(value) || value <= 0) return "0" + unitSymbol;
    const roundedTicks = Math.round(value * denom);
    const whole = Math.floor(roundedTicks / denom);
    const rem = roundedTicks % denom;
    if (rem === 0) return `${whole}${unitSymbol}`;
    const div = gcd(rem, denom);
    const n = rem / div;
    const d = denom / div;
    const fracStr = `${n}/${d}`;
    return whole > 0 ? `${whole} ${fracStr}${unitSymbol}` : `${fracStr}${unitSymbol}`;
  }

  function formatYardsEighths(inchesTotal) {
    if (!Number.isFinite(inchesTotal) || inchesTotal <= 0) return "0 yd";
    const exactYards = inchesTotal / 36;
    const eighths = Math.ceil(exactYards * 8 - 1e-6);
    const whole = Math.floor(eighths / 8);
    const rem = eighths % 8;
    if (rem === 0) return `${whole} yd`;
    const div = gcd(rem, 8);
    const frac = `${rem / div}/${8 / div}`;
    return whole > 0 ? `${whole} ${frac} yd` : `${frac} yd`;
  }

  function ceilYardsEighthsDecimal(inchesTotal) {
    if (!Number.isFinite(inchesTotal) || inchesTotal <= 0) return 0;
    return Math.ceil((inchesTotal / 36) * 8 - 1e-6) / 8;
  }

  function formatUSD(amount) {
    if (!Number.isFinite(amount) || amount < 0) return "$0.00";
    return "$" + amount.toFixed(2);
  }

  /* ------------------------------------------------------------------------
     2. Navigation, Saved Cutting List Badge & Toast Notification
     ------------------------------------------------------------------------ */
  function getSavedList() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveToCuttingList(entry) {
    const list = getSavedList();
    list.unshift({
      id: "cut_" + Date.now(),
      savedAt: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      ...entry
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 30)));
    } catch (_) {}
    updateSavedBadge();
    showToast("Saved to your Cutting List!");
  }

  function updateSavedBadge() {
    const badge = document.getElementById("saved-count-badge");
    if (badge) {
      badge.textContent = String(getSavedList().length);
    }
  }

  function showToast(msg) {
    let toast = document.getElementById("qmh-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "qmh-toast";
      toast.className = "toast-banner no-print";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function initHeaderNav() {
    const mobileBtn = document.getElementById("mobile-menu-toggle");
    const primaryNav = document.getElementById("primary-navigation");
    const dropWrap = document.getElementById("calc-dropdown-wrap");
    const dropBtn = document.getElementById("calc-dropdown-btn");

    if (mobileBtn && primaryNav) {
      mobileBtn.addEventListener("click", () => {
        const open = primaryNav.classList.toggle("is-open");
        mobileBtn.setAttribute("aria-expanded", String(open));
      });
    }

    if (dropWrap && dropBtn) {
      dropBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = dropWrap.classList.toggle("is-open");
        dropBtn.setAttribute("aria-expanded", String(open));
      });
      document.addEventListener("click", (e) => {
        if (!dropWrap.contains(e.target)) {
          dropWrap.classList.remove("is-open");
          dropBtn.setAttribute("aria-expanded", "false");
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && dropWrap.classList.contains("is-open")) {
          dropWrap.classList.remove("is-open");
          dropBtn.setAttribute("aria-expanded", "false");
          dropBtn.focus();
        }
      });
    }
    updateSavedBadge();
  }

  /* ------------------------------------------------------------------------
     3. Query Param Hydration (Deep-Linking Across Tools ?w=90&l=95)
     ------------------------------------------------------------------------ */
  function hydrateFromQuery() {
    const params = new URLSearchParams(window.location.search);
    params.forEach((val, key) => {
      const el = document.querySelector(`[data-qparam="${key}"]`);
      if (el && val) {
        el.value = val;
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Individual Calculator Engines + Live SVG Renderers
     ------------------------------------------------------------------------ */
  const ENGINES = {
    /* ==== 1. QUILT BACKING & BATTING CALCULATOR ==== */
    backing(root) {
      const w = parseInches(root.querySelector("#bk-width").value, 60);
      const l = parseInches(root.querySelector("#bk-length").value, 72);
      const wof = parseInches(root.querySelector("#bk-wof").value, 42);
      const overage = parseInches(root.querySelector("#bk-overage").value, 4);
      const seam = parseInches(root.querySelector("#bk-seam").value, 0.5);
      const dir = root.querySelector("#bk-dir").value;
      const price = parseInches(root.querySelector("#bk-price").value, 12.5);

      const reqW = w + overage * 2;
      const reqL = l + overage * 2;
      const effWof = Math.max(12, wof - seam * 2);

      // Vertical seams: panels run top-to-bottom (each panel length = reqL)
      const vPanels = reqW <= wof ? 1 : Math.ceil((reqW - seam * 2) / effWof);
      const vInches = vPanels * reqL;

      // Horizontal seams: panels run left-to-right (each panel length = reqW)
      const hPanels = reqL <= wof ? 1 : Math.ceil((reqL - seam * 2) / effWof);
      const hInches = hPanels * reqW;

      let chosen = "vertical";
      if (dir === "horizontal") chosen = "horizontal";
      else if (dir === "vertical") chosen = "vertical";
      else chosen = hInches < vInches ? "horizontal" : "vertical";

      const bestInches = chosen === "horizontal" ? hInches : vInches;
      const bestPanels = chosen === "horizontal" ? hPanels : vPanels;
      const cutLen = chosen === "horizontal" ? reqW : reqL;
      const yardStr = formatYardsEighths(bestInches);
      const yardDec = ceilYardsEighthsDecimal(bestInches);
      const savedInches = Math.abs(vInches - hInches);

      const svg = `
        <svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Backing seam layout diagram">
          <rect x="20" y="16" width="195" height="175" rx="6" fill="#FAF7F2" stroke="${chosen === "vertical" ? "#B64B2B" : "#C8BFAF"}" stroke-width="${chosen === "vertical" ? "2.5" : "1.5"}"/>
          ${Array.from({ length: Math.min(vPanels, 4) - 1 }, (_, i) => {
            const x = 20 + ((i + 1) * 195) / Math.min(vPanels, 4);
            return `<line x1="${x}" y1="16" x2="${x}" y2="191" stroke="#2C4C7E" stroke-width="2" stroke-dasharray="6 4"/>`;
          }).join("")}
          <rect x="36" y="32" width="163" height="143" fill="rgba(182,75,43,0.10)" stroke="#1B2537" stroke-width="1.5"/>
          <rect x="44" y="84" width="147" height="44" rx="4" fill="rgba(255,255,255,0.92)"/>
          <text x="117" y="101" text-anchor="middle" font-size="11" font-weight="700" fill="#1B2537">Vertical (${vPanels === 1 ? "No Seam" : (vPanels - 1) + " seam"})</text>
          <text x="117" y="119" text-anchor="middle" font-size="13" font-weight="700" fill="#B64B2B">${formatYardsEighths(vInches)}</text>
          <text x="117" y="208" text-anchor="middle" font-size="11" fill="#455168">${vPanels} cut(s) &times; ${formatFraction(reqL)} long</text>

          <rect x="245" y="16" width="195" height="175" rx="6" fill="#FAF7F2" stroke="${chosen === "horizontal" ? "#B64B2B" : "#C8BFAF"}" stroke-width="${chosen === "horizontal" ? "2.5" : "1.5"}"/>
          ${Array.from({ length: Math.min(hPanels, 4) - 1 }, (_, i) => {
            const y = 16 + ((i + 1) * 175) / Math.min(hPanels, 4);
            return `<line x1="245" y1="${y}" x2="440" y2="${y}" stroke="#2C4C7E" stroke-width="2" stroke-dasharray="6 4"/>`;
          }).join("")}
          <rect x="261" y="32" width="163" height="143" fill="rgba(44,76,126,0.10)" stroke="#1B2537" stroke-width="1.5"/>
          <rect x="269" y="84" width="147" height="44" rx="4" fill="rgba(255,255,255,0.92)"/>
          <text x="342" y="101" text-anchor="middle" font-size="11" font-weight="700" fill="#1B2537">Horizontal (${hPanels === 1 ? "No Seam" : (hPanels - 1) + " seam"})</text>
          <text x="342" y="119" text-anchor="middle" font-size="13" font-weight="700" fill="#2C4C7E">${formatYardsEighths(hInches)}</text>
          <text x="342" y="208" text-anchor="middle" font-size="11" fill="#455168">${hPanels} cut(s) &times; ${formatFraction(reqW)} long</text>
        </svg>`;

      return {
        heroLabel: `Recommended Backing to Buy (${chosen === "horizontal" ? "Horizontal Layout" : "Vertical Layout"})`,
        heroValue: yardStr,
        heroSub: `Est. Cost: ${formatUSD(yardDec * price)} at ${formatUSD(price)}/yd (${Math.ceil(bestInches)}″ total length)`,
        metrics: [
          { key: "Minimum Backing & Batting Size", val: `${formatFraction(reqW)} × ${formatFraction(reqL)}` },
          { key: "Full-Width WOF Panels", val: `${bestPanels} panel(s) @ ${formatFraction(wof)} WOF` },
          { key: "Vertical vs. Horizontal", val: `${formatYardsEighths(vInches)} vs. ${formatYardsEighths(hInches)}` },
          { key: "Orientation Fabric Savings", val: savedInches >= 4 ? `Saves ${formatYardsEighths(savedInches)}` : "Equal yardage" }
        ],
        diagramTitle: `Seam Orientation Comparison (Quilt Top ${formatFraction(w)} × ${formatFraction(l)} + ${formatFraction(overage)} margin/side)`,
        svg,
        steps: [
          `Buy <strong>${yardStr}</strong> of ${formatFraction(wof)} usable-width backing fabric (and a batting piece at least <strong>${formatFraction(reqW)} × ${formatFraction(reqL)}</strong>).`,
          bestPanels === 1
            ? `Your ${formatFraction(wof)} wideback covers the full ${formatFraction(reqW)} × ${formatFraction(reqL)} backing in <strong>one seamless piece</strong>—simply trim to ${formatFraction(cutLen)} long.`
            : `Trim selvages and cut <strong>${bestPanels} lengths</strong> measuring <strong>${formatFraction(cutLen)}</strong> each.`,
          bestPanels === 1
            ? `Press thoroughly and load onto your domestic basting table or longarm frame with ${formatFraction(overage)} overhang on all 4 sides.`
            : `Sew the ${bestPanels} panels together along the selvage edge using a <strong>${formatFraction(seam)} seam allowance</strong> pressed open, then trim backing to <strong>${formatFraction(reqW)} × ${formatFraction(reqL)}</strong>.`
        ],
        chains: [
          { label: `Calculate Binding for ${formatFraction(w)} × ${formatFraction(l)} →`, href: `/quilt-binding-calculator/?w=${encodeURIComponent(w)}&l=${encodeURIComponent(l)}` },
          { label: `Estimate Total Cost & Longarm Fee →`, href: `/quilt-pricing-cost-calculator/?w=${encodeURIComponent(w)}&l=${encodeURIComponent(l)}` }
        ],
        saveSummary: `Quilt Backing (${formatFraction(w)}×${formatFraction(l)} top, ${formatFraction(wof)} WOF): Buy ${yardStr} (${bestPanels} ${chosen} panel(s) × ${formatFraction(cutLen)})`
      };
    },

    /* ==== 2. QUILT BINDING (STRAIGHT & CONTINUOUS BIAS) ==== */
    binding(root) {
      const w = parseInches(root.querySelector("#bd-width").value, 60);
      const l = parseInches(root.querySelector("#bd-length").value, 72);
      const stripW = parseInches(root.querySelector("#bd-strip").value, 2.5);
      const wof = parseInches(root.querySelector("#bd-wof").value, 42);
      const extra = parseInches(root.querySelector("#bd-extra").value, 12);
      const method = root.querySelector("#bd-method").value;
      const price = parseInches(root.querySelector("#bd-price").value, 12.5);

      const perimeter = (w + l) * 2;
      const totalBindingLen = perimeter + extra;

      let yardInches = 0;
      let stripsCount = 0;
      let biasSquare = 0;
      let svg = "";
      let steps = [];

      if (method === "bias") {
        // Continuous bias square area = totalBindingLen * stripW + 4" seam waste allowance
        biasSquare = Math.ceil(Math.sqrt(totalBindingLen * stripW * 1.08) * 2) / 2;
        const squaresAcross = Math.max(1, Math.floor(wof / biasSquare));
        const rowsNeeded = Math.ceil(1 / squaresAcross);
        yardInches = Math.max(biasSquare + 2, rowsNeeded * biasSquare);
        stripsCount = Math.ceil(totalBindingLen / biasSquare);
        svg = `
          <svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Continuous bias binding square diagram">
            <rect x="45" y="18" width="154" height="154" fill="#FAF7F2" stroke="#1B2537" stroke-width="2"/>
            <line x1="45" y1="172" x2="199" y2="18" stroke="#B64B2B" stroke-width="2.5" stroke-dasharray="6 4"/>
            <line x1="75" y1="172" x2="199" y2="48" stroke="#2C4C7E" stroke-width="1.2"/>
            <line x1="105" y1="172" x2="199" y2="78" stroke="#2C4C7E" stroke-width="1.2"/>
            <line x1="45" y1="142" x2="169" y2="18" stroke="#2C4C7E" stroke-width="1.2"/>
            <text x="122" y="100" text-anchor="middle" font-size="13" font-weight="700" fill="#1B2537">${formatFraction(biasSquare)} Square</text>
            <text x="325" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="#B64B2B">Continuous Bias Tube</text>
            <text x="325" y="98" text-anchor="middle" font-size="12" fill="#455168">Yields ${Math.round(totalBindingLen)}″ of ${formatFraction(stripW)} bias tape</text>
            <text x="325" y="120" text-anchor="middle" font-size="12" fill="#2C4C7E">Ideal for scalloped &amp; curved edges</text>
          </svg>`;
        steps = [
          `Buy <strong>${formatYardsEighths(yardInches)}</strong> of ${formatFraction(wof)} fabric and cut one exact <strong>${formatFraction(biasSquare)} × ${formatFraction(biasSquare)} square</strong>.`,
          `Slice the square diagonally in half to form two large triangles, sew opposite edges right-sides together with a 1/4″ seam, and press open.`,
          `Mark parallel lines <strong>${formatFraction(stripW)} apart</strong>, offset by one strip width to form a continuous spiral tube, and cut along the line for <strong>${formatFraction(totalBindingLen)}</strong> of seamless bias binding.`
        ];
      } else {
        const usablePerStrip = Math.max(20, wof - stripW); // subtract 45-deg diagonal miter join loss
        stripsCount = Math.ceil(totalBindingLen / usablePerStrip);
        yardInches = stripsCount * stripW;
        svg = `
          <svg viewBox="0 0 460 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Straight grain WOF binding strip diagram">
            <rect x="25" y="20" width="410" height="130" rx="4" fill="#FAF7F2" stroke="#1B2537" stroke-width="1.8"/>
            ${Array.from({ length: Math.min(stripsCount, 8) }, (_, i) => {
              const y = 20 + ((i + 1) * 130) / Math.min(stripsCount + 1, 9);
              return `<line x1="25" y1="${y}" x2="435" y2="${y}" stroke="#B64B2B" stroke-width="1.6" stroke-dasharray="5 3"/>`;
            }).join("")}
            <text x="230" y="170" text-anchor="middle" font-size="12" font-weight="600" fill="#1B2537">Cut ${stripsCount} strips &times; ${formatFraction(stripW)} tall across ${formatFraction(wof)} Width of Fabric (45&deg; mitered joins)</text>
          </svg>`;
        steps = [
          `Buy <strong>${formatYardsEighths(yardInches)}</strong> of fabric (minimum cut height ${formatFraction(yardInches)}).`,
          `Sub-cut <strong>${stripsCount} horizontal strips</strong> measuring <strong>${formatFraction(stripW)} × ${formatFraction(wof)}</strong> across the Width of Fabric.`,
          `Join all ${stripsCount} strips end-to-end with <strong>45-degree diagonal seams</strong> to eliminate bulk, trim to 1/4″ seam allowance, press wrong-sides together lengthwise, and bind (${formatFraction(extra)} tail allowance included).`
        ];
      }

      const yardStr = formatYardsEighths(yardInches);
      const yardDec = ceilYardsEighthsDecimal(yardInches);

      return {
        heroLabel: method === "bias" ? "Continuous Bias Binding Fabric to Buy" : "Straight-Grain Binding Fabric to Buy",
        heroValue: yardStr,
        heroSub: `Est. Cost: ${formatUSD(yardDec * price)} | Total Binding Length: ${formatFraction(totalBindingLen)}`,
        metrics: [
          { key: "Quilt Perimeter", val: formatFraction(perimeter) },
          { key: "Total Length (incl. Join Tails)", val: formatFraction(totalBindingLen) },
          { key: method === "bias" ? "Starting Bias Square" : "WOF Strips to Cut", val: method === "bias" ? `${formatFraction(biasSquare)} × ${formatFraction(biasSquare)}` : `${stripsCount} strips @ ${formatFraction(stripW)}` },
          { key: "Exact Fabric Height", val: formatFraction(yardInches) }
        ],
        diagramTitle: method === "bias" ? "Continuous Bias Square Cutting Blueprint" : `Straight-Grain WOF Strip Map (${stripsCount} Strips)`,
        svg,
        steps,
        chains: [
          { label: `Calculate Backing for ${formatFraction(w)} × ${formatFraction(l)} →`, href: `/quilt-backing-calculator/?w=${encodeURIComponent(w)}&l=${encodeURIComponent(l)}` }
        ],
        saveSummary: `Quilt Binding (${formatFraction(w)}×${formatFraction(l)}, ${method}): Buy ${yardStr} (${method === "bias" ? formatFraction(biasSquare) + " square" : stripsCount + " strips × " + formatFraction(stripW)})`
      };
    },

    /* ==== 3. HST (2, 4, 8-AT-A-TIME) & QST MASTER CALCULATOR ==== */
    hst(root) {
      const fin = parseInches(root.querySelector("#hst-fin").value, 4);
      const qty = Math.max(1, Math.round(parseInches(root.querySelector("#hst-qty").value, 32)));
      const method = root.querySelector("#hst-method").value;
      const mode = root.querySelector("#hst-mode").value; // "trim" or "exact"
      const wof = parseInches(root.querySelector("#hst-wof").value, 42);
      const price = parseInches(root.querySelector("#hst-price").value, 12.5);

      const trimSize = fin + 0.5;
      let startSq = 0;
      let yieldPerBatch = 2;
      let methodTitle = "2-at-a-Time Half-Square Triangles";
      let svgInner = "";

      if (method === "2") {
        yieldPerBatch = 2;
        startSq = mode === "trim" ? fin + 1.0 : fin + 0.875;
        methodTitle = "2-at-a-Time HST";
        svgInner = `
          <rect x="155" y="20" width="150" height="150" fill="#F9ECE7" stroke="#1B2537" stroke-width="2"/>
          <line x1="155" y1="20" x2="305" y2="170" stroke="#1B2537" stroke-width="2"/>
          <line x1="165" y1="20" x2="305" y2="160" stroke="#B64B2B" stroke-width="1.8" stroke-dasharray="5 3"/>
          <line x1="155" y1="30" x2="295" y2="170" stroke="#B64B2B" stroke-width="1.8" stroke-dasharray="5 3"/>`;
      } else if (method === "4") {
        yieldPerBatch = 4;
        const raw = trimSize / 0.70710678;
        startSq = mode === "trim" ? Math.ceil((raw + 0.2) * 8) / 8 : Math.ceil(raw * 8) / 8;
        methodTitle = "4-at-a-Time HST (Bias Edges)";
        svgInner = `
          <rect x="155" y="20" width="150" height="150" fill="#E8EEF7" stroke="#1B2537" stroke-width="2"/>
          <rect x="165" y="30" width="130" height="130" fill="none" stroke="#B64B2B" stroke-width="1.8" stroke-dasharray="5 3"/>
          <line x1="155" y1="20" x2="305" y2="170" stroke="#1B2537" stroke-width="2"/>
          <line x1="305" y1="20" x2="155" y2="170" stroke="#1B2537" stroke-width="2"/>`;
      } else if (method === "8") {
        yieldPerBatch = 8;
        startSq = mode === "trim" ? fin * 2 + 2.0 : fin * 2 + 1.75;
        methodTitle = "8-at-a-Time 'Magic 8' HST";
        svgInner = `
          <rect x="155" y="20" width="150" height="150" fill="#F9ECE7" stroke="#1B2537" stroke-width="2"/>
          <line x1="155" y1="20" x2="305" y2="170" stroke="#2C4C7E" stroke-width="1.8"/>
          <line x1="305" y1="20" x2="155" y2="170" stroke="#2C4C7E" stroke-width="1.8"/>
          <line x1="164" y1="20" x2="305" y2="161" stroke="#B64B2B" stroke-width="1.6" stroke-dasharray="4 3"/>
          <line x1="155" y1="29" x2="296" y2="170" stroke="#B64B2B" stroke-width="1.6" stroke-dasharray="4 3"/>
          <line x1="296" y1="20" x2="155" y2="161" stroke="#B64B2B" stroke-width="1.6" stroke-dasharray="4 3"/>
          <line x1="305" y1="29" x2="164" y2="170" stroke="#B64B2B" stroke-width="1.6" stroke-dasharray="4 3"/>
          <line x1="230" y1="20" x2="230" y2="170" stroke="#1B2537" stroke-width="2"/>
          <line x1="155" y1="95" x2="305" y2="95" stroke="#1B2537" stroke-width="2"/>`;
      } else {
        // QST / Hourglass 2-at-a-time
        yieldPerBatch = 2;
        startSq = mode === "trim" ? fin + 1.5 : fin + 1.25;
        methodTitle = "Quarter-Square Triangles (QST / Hourglass)";
        svgInner = `
          <rect x="155" y="20" width="150" height="150" fill="#FAF7F2" stroke="#1B2537" stroke-width="2"/>
          <polygon points="155,20 230,95 305,20" fill="#B64B2B" opacity="0.75"/>
          <polygon points="155,170 230,95 305,170" fill="#B64B2B" opacity="0.75"/>
          <polygon points="155,20 230,95 155,170" fill="#2C4C7E" opacity="0.75"/>
          <polygon points="305,20 230,95 305,170" fill="#2C4C7E" opacity="0.75"/>`;
      }

      const batches = Math.ceil(qty / yieldPerBatch);
      const totalYield = batches * yieldPerBatch;
      const sqPerStrip = Math.max(1, Math.floor(wof / startSq));
      const stripsPerColor = Math.ceil(batches / sqPerStrip);
      const inchesPerColor = stripsPerColor * startSq;
      const yardPerColor = formatYardsEighths(inchesPerColor);
      const totalCost = ceilYardsEighthsDecimal(inchesPerColor) * 2 * price;

      const svg = `
        <svg viewBox="0 0 460 198" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${methodTitle} sewing and cutting lines">
          ${svgInner}
          <text x="230" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#1B2537">Start with ${formatFraction(startSq)} squares &rarr; Trim each unit to ${formatFraction(trimSize)} &rarr; Finishes at ${formatFraction(fin)}</text>
        </svg>`;

      return {
        heroLabel: `Starting Square Cut Size (${methodTitle})`,
        heroValue: `${formatFraction(startSq)} × ${formatFraction(startSq)}`,
        heroSub: `Buy ${yardPerColor} of Color A + ${yardPerColor} of Color B (Est. ${formatUSD(totalCost)} total)`,
        metrics: [
          { key: "Unfinished Trim-To Size", val: `${formatFraction(trimSize)} × ${formatFraction(trimSize)}` },
          { key: "Starting Squares per Color", val: `${batches} square(s) (${stripsPerColor} WOF strips)` },
          { key: "Total Units Yielded", val: `${totalYield} units (${totalYield - qty} extra)` },
          { key: "Squares per WOF Strip", val: `${sqPerStrip} squares / ${formatFraction(wof)} strip` }
        ],
        diagramTitle: `${methodTitle} Stitch (Dashed) & Cut (Solid) Guide`,
        svg,
        steps: [
          `Cut <strong>${stripsPerColor} strip(s)</strong> measuring <strong>${formatFraction(startSq)} × ${formatFraction(wof)}</strong> from Color A and Color B, then sub-cut into <strong>${batches} squares (${formatFraction(startSq)})</strong> of each color.`,
          method === "8"
            ? `Draw both diagonals on the wrong side of Color A squares, stitch 1/4″ on <strong>both sides of both diagonals</strong> (4 seams total), then slice vertically, horizontally, and along both marked diagonals to yield 8 HSTs per pair.`
            : method === "4"
            ? `Place squares right-sides together, stitch a <strong>1/4″ seam around all four outer edges</strong>, and cut diagonally corner-to-corner twice (handle bias outer edges gently with starch).`
            : method === "qst"
            ? `First sew pairs into 2-at-a-time HSTs and press toward dark fabric (do not trim yet). Pair two HSTs right-sides together with opposite colors facing and center seams nested, draw a perpendicular diagonal line, stitch 1/4″ on both sides, and slice apart into <strong>2 Hourglass QST units</strong>.`
            : `Draw 1 diagonal line corner-to-corner, stitch a scant 1/4″ seam on both sides of the line, and cut apart along the center line.`,
          `Press seams toward the darker fabric (or open) and square up every unit to exactly <strong>${formatFraction(trimSize)} × ${formatFraction(trimSize)}</strong> so it finishes at <strong>${formatFraction(fin)}</strong> in the quilt.`
        ],
        chains: [
          { label: `Plan Block Grid with ${formatFraction(fin)} Units →`, href: `/quilt-size-block-calculator/?b=${encodeURIComponent(fin)}` }
        ],
        saveSummary: `${methodTitle} (${qty} units @ ${formatFraction(fin)} finished): Cut ${batches} pairs of ${formatFraction(startSq)} squares (Buy ${yardPerColor}/color)`
      };
    },

    /* ==== 4. BORDERS, SASHING & CORNERSTONES CALCULATOR ==== */
    borders(root) {
      const cols = Math.max(1, Math.round(parseInches(root.querySelector("#br-cols").value, 5)));
      const rows = Math.max(1, Math.round(parseInches(root.querySelector("#br-rows").value, 6)));
      const blockFin = parseInches(root.querySelector("#br-block").value, 12);
      const sashFin = parseInches(root.querySelector("#br-sash").value, 2);
      const cornerstones = root.querySelector("#br-cornerstones").value === "yes";
      const b1Fin = parseInches(root.querySelector("#br-b1").value, 3);
      const b2Fin = parseInches(root.querySelector("#br-b2").value, 5);
      const style = root.querySelector("#br-style").value; // "butted" or "mitered"
      const wof = parseInches(root.querySelector("#br-wof").value, 42);

      // Sashing math (inner sashing between blocks)
      const sashCutW = sashFin > 0 ? sashFin + 0.5 : 0;
      const centerW = cols * blockFin + (cols - 1) * sashFin;
      const centerL = rows * blockFin + (rows - 1) * sashFin;

      let sashInches = 0;
      let cornerstoneCount = 0;
      let csInches = 0;

      if (sashFin > 0) {
        const vertSashCount = (cols - 1) * rows; // between columns
        if (cornerstones) {
          const horizSashCount = (rows - 1) * cols;
          const totalShortStrips = vertSashCount + horizSashCount;
          const shortCutLen = blockFin + 0.5;
          const perWof = Math.max(1, Math.floor(wof / shortCutLen));
          sashInches = Math.ceil(totalShortStrips / perWof) * sashCutW;

          cornerstoneCount = (cols - 1) * (rows - 1);
          const perWofCs = Math.max(1, Math.floor(wof / sashCutW));
          csInches = cornerstoneCount > 0 ? Math.ceil(cornerstoneCount / perWofCs) * sashCutW : 0;
        } else {
          // Vertical short strips + long continuous horizontal sashing rows
          const shortCutLen = blockFin + 0.5;
          const perWof = Math.max(1, Math.floor(wof / shortCutLen));
          const vertWofStrips = Math.ceil(vertSashCount / perWof);
          const horizTotalLinear = (rows - 1) * (centerW + 0.5);
          const horizWofStrips = Math.ceil(horizTotalLinear / (wof - 1));
          sashInches = (vertWofStrips + horizWofStrips) * sashCutW;
        }
      }

      function calcBorder(curW, curL, bFin) {
        if (bFin <= 0) return { nextW: curW, nextL: curL, strips: 0, inches: 0, cutW: 0 };
        const cutW = bFin + 0.5;
        let linear = 0;
        if (style === "mitered") {
          // Each side needs curSide + 2*bFin + 4" miter margin
          linear = 2 * (curL + 2 * bFin + 4) + 2 * (curW + 2 * bFin + 4);
        } else {
          // Side borders sewn first (curL), then top/bottom (curW + 2*bFin)
          linear = 2 * (curL + 0.5) + 2 * (curW + 2 * bFin + 0.5);
        }
        const strips = Math.ceil(linear / Math.max(24, wof - 1.5));
        return {
          nextW: curW + 2 * bFin,
          nextL: curL + 2 * bFin,
          strips,
          inches: strips * cutW,
          cutW
        };
      }

      const b1 = calcBorder(centerW, centerL, b1Fin);
      const b2 = calcBorder(b1.nextW, b1.nextL, b2Fin);
      const finalW = b2.nextW;
      const finalL = b2.nextL;

      const svg = `
        <svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quilt border and sashing layout diagram">
          <rect x="125" y="12" width="210" height="186" fill="${b2Fin > 0 ? "#2C4C7E" : "#FAF7F2"}" stroke="#1B2537" stroke-width="2"/>
          <rect x="141" y="28" width="178" height="154" fill="${b1Fin > 0 ? "#B64B2B" : "#FAF7F2"}" stroke="#1B2537" stroke-width="1.5"/>
          <rect x="155" y="42" width="150" height="126" fill="#FAF7F2" stroke="#1B2537" stroke-width="1.5"/>
          <g fill="#E8EEF7" stroke="#2C4C7E" stroke-width="1">
            <rect x="163" y="50" width="40" height="34"/><rect x="210" y="50" width="40" height="34"/><rect x="257" y="50" width="40" height="34"/>
            <rect x="163" y="90" width="40" height="34"/><rect x="210" y="90" width="40" height="34"/><rect x="257" y="90" width="40" height="34"/>
            <rect x="163" y="130" width="40" height="30"/><rect x="210" y="130" width="40" height="30"/><rect x="257" y="130" width="40" height="30"/>
          </g>
          <text x="398" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="#1B2537">${formatFraction(finalW)} &times; ${formatFraction(finalL)}</text>
          <text x="398" y="123" text-anchor="middle" font-size="11" fill="#455168">${style === "mitered" ? "45° Mitered" : "Butted Straight"}</text>
        </svg>`;

      return {
        heroLabel: "Finished Quilt Top Size (With Borders & Sashing)",
        heroValue: `${formatFraction(finalW)} × ${formatFraction(finalL)}`,
        heroSub: `Border 1: ${b1Fin > 0 ? formatYardsEighths(b1.inches) : "None"} | Border 2: ${b2Fin > 0 ? formatYardsEighths(b2.inches) : "None"}`,
        metrics: [
          { key: "Inner Sashing Fabric", val: sashFin > 0 ? `${formatYardsEighths(sashInches)} (cut ${formatFraction(sashCutW)})` : "No sashing" },
          { key: "Cornerstones", val: sashFin > 0 && cornerstones ? `${cornerstoneCount} sq (${formatYardsEighths(csInches)})` : "None" },
          { key: "Inner Border 1 Yardage", val: b1Fin > 0 ? `${formatYardsEighths(b1.inches)} (${b1.strips} strips @ ${formatFraction(b1.cutW)})` : "None" },
          { key: "Outer Border 2 Yardage", val: b2Fin > 0 ? `${formatYardsEighths(b2.inches)} (${b2.strips} strips @ ${formatFraction(b2.cutW)})` : "None" }
        ],
        diagramTitle: `Frame Architecture (${cols}×${rows} Grid of ${formatFraction(blockFin)} Blocks)`,
        svg,
        steps: [
          sashFin > 0
            ? `Cut inner sashing strips at <strong>${formatFraction(sashCutW)} wide</strong> (Buy <strong>${formatYardsEighths(sashInches)}</strong>)${cornerstones ? ` plus <strong>${cornerstoneCount} cornerstones</strong> cut at ${formatFraction(sashCutW)} square` : ""}. Assemble center top to <strong>${formatFraction(centerW)} × ${formatFraction(centerL)}</strong>.`
            : `Assemble your ${cols} × ${rows} block grid so the unfinished center measures ${formatFraction(centerW + 0.5)} × ${formatFraction(centerL + 0.5)}.`,
          b1Fin > 0
            ? `For Inner Border 1, cut <strong>${b1.strips} WOF strips</strong> at <strong>${formatFraction(b1.cutW)}</strong> (Buy <strong>${formatYardsEighths(b1.inches)}</strong>). Measure through the center of your quilt top before trimming border lengths to prevent wavy edges.`
            : `Skip Inner Border 1.`,
          b2Fin > 0
            ? `For Outer Border 2 (${style}), cut <strong>${b2.strips} WOF strips</strong> at <strong>${formatFraction(b2.cutW)}</strong> (Buy <strong>${formatYardsEighths(b2.inches)}</strong>) to bring your finished quilt top to <strong>${formatFraction(finalW)} × ${formatFraction(finalL)}</strong>.`
            : `Your finished quilt top is ready at <strong>${formatFraction(finalW)} × ${formatFraction(finalL)}</strong>.`
        ],
        chains: [
          { label: `Calculate Backing for ${formatFraction(finalW)} × ${formatFraction(finalL)} →`, href: `/quilt-backing-calculator/?w=${encodeURIComponent(finalW)}&l=${encodeURIComponent(finalL)}` },
          { label: `Calculate Binding →`, href: `/quilt-binding-calculator/?w=${encodeURIComponent(finalW)}&l=${encodeURIComponent(finalL)}` }
        ],
        saveSummary: `Borders & Sashing (${formatFraction(finalW)}×${formatFraction(finalL)} finished): Sash ${formatYardsEighths(sashInches)}, B1 ${formatYardsEighths(b1.inches)}, B2 ${formatYardsEighths(b2.inches)}`
      };
    },

    /* ==== 5. BLOCK-TO-QUILT BED SIZE & MATTRESS DROP ==== */
    quiltsize(root) {
      const mw = parseInches(root.querySelector("#qs-mw").value, 60);
      const ml = parseInches(root.querySelector("#qs-ml").value, 80);
      const drop = parseInches(root.querySelector("#qs-drop").value, 14);
      const tuck = parseInches(root.querySelector("#qs-tuck").value, 6);
      const block = Math.max(2, parseInches(root.querySelector("#qs-block").value, 12));
      const sash = parseInches(root.querySelector("#qs-sash").value, 0);
      const border = parseInches(root.querySelector("#qs-border").value, 3);

      const targetW = mw + drop * 2;
      const targetL = ml + drop + tuck;

      const innerAvailW = Math.max(block, targetW - border * 2);
      const innerAvailL = Math.max(block, targetL - border * 2);

      const cols = Math.max(1, Math.round((innerAvailW + sash) / (block + sash)));
      const rows = Math.max(1, Math.round((innerAvailL + sash) / (block + sash)));
      const totalBlocks = cols * rows;

      const actualW = cols * block + (cols - 1) * sash + border * 2;
      const actualL = rows * block + (rows - 1) * sash + border * 2;

      const svg = `
        <svg viewBox="0 0 460 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mattress drop and block layout preview">
          <rect x="135" y="16" width="190" height="168" rx="8" fill="#F9ECE7" stroke="#B64B2B" stroke-width="2"/>
          <rect x="163" y="34" width="134" height="122" rx="4" fill="#FFFFFF" stroke="#2C4C7E" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="230" y="92" text-anchor="middle" font-size="13" font-weight="700" fill="#1B2537">${cols} &times; ${rows} Blocks</text>
          <text x="230" y="112" text-anchor="middle" font-size="12" fill="#2C4C7E">(${totalBlocks} Total Blocks)</text>
          <text x="230" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#B64B2B">Finished Quilt: ${formatFraction(actualW)} &times; ${formatFraction(actualL)}</text>
        </svg>`;

      return {
        heroLabel: "Recommended Block Layout & Finished Quilt Size",
        heroValue: `${cols} × ${rows} Grid (${totalBlocks} Blocks)`,
        heroSub: `Actual Finished Size: ${formatFraction(actualW)} × ${formatFraction(actualL)} (Target: ${formatFraction(targetW)} × ${formatFraction(targetL)})`,
        metrics: [
          { key: "Target Width (Mattress + 2 Drops)", val: formatFraction(targetW) },
          { key: "Target Length (Mattress + Drop + Tuck)", val: formatFraction(targetL) },
          { key: "Cut Unfinished Block Size", val: `${formatFraction(block + 0.5)} × ${formatFraction(block + 0.5)}` },
          { key: "Actual Side Overhang Achieved", val: `${formatFraction((actualW - mw) / 2)} per side` }
        ],
        diagramTitle: `Mattress Overhang Blueprint (Dashed = ${formatFraction(mw)}×${formatFraction(ml)} Mattress)`,
        svg,
        steps: [
          `To cover a <strong>${formatFraction(mw)} × ${formatFraction(ml)}</strong> mattress with ${formatFraction(drop)} side drop and ${formatFraction(tuck)} pillow tuck, aim for roughly <strong>${formatFraction(targetW)} × ${formatFraction(targetL)}</strong>.`,
          `Construct <strong>${totalBlocks} blocks</strong> (${cols} across by ${rows} down) finishing at <strong>${formatFraction(block)}</strong> (unfinished size ${formatFraction(block + 0.5)}).`,
          `Add ${sash > 0 ? formatFraction(sash) + " finished sashing and " : ""}${border > 0 ? "a " + formatFraction(border) + " finished border around all four sides" : "no outer border"} for a final quilt measuring <strong>${formatFraction(actualW)} × ${formatFraction(actualL)}</strong>.`
        ],
        chains: [
          { label: `Calculate Backing for ${formatFraction(actualW)} × ${formatFraction(actualL)} →`, href: `/quilt-backing-calculator/?w=${encodeURIComponent(actualW)}&l=${encodeURIComponent(actualL)}` },
          { label: `Calculate Borders & Sashing Yardage →`, href: `/quilt-border-sashing-calculator/` }
        ],
        saveSummary: `Quilt Bed Layout (${cols}×${rows} = ${totalBlocks} blocks @ ${formatFraction(block)}): Finishes at ${formatFraction(actualW)} × ${formatFraction(actualL)}`
      };
    },

    /* ==== 6. PRE-CUT & FAT QUARTER YARDAGE CONVERTER ==== */
    precut(root) {
      const type = root.querySelector("#pc-type").value;
      const qty = Math.max(0.125, parseInches(root.querySelector("#pc-qty").value, 12));
      const cutSq = Math.max(1, parseInches(root.querySelector("#pc-sq").value, 5));

      const PRECUT_SPECS = {
        fq: { name: "Fat Quarter (18″ × 21″ usable)", w: 18, l: 21, area: 378 },
        fe: { name: "Fat Eighth (9″ × 21″ usable)", w: 9, l: 21, area: 189 },
        jelly: { name: "Jelly Roll Strip (2.5″ × 42″)", w: 2.5, l: 42, area: 105 },
        charm: { name: "Charm Square (5″ × 5″)", w: 5, l: 5, area: 25 },
        layer: { name: "Layer Cake Square (10″ × 10″)", w: 10, l: 10, area: 100 },
        yard: { name: "Standard Yardage (42″ WOF)", w: 36, l: 42, area: 1512 }
      };

      const spec = PRECUT_SPECS[type] || PRECUT_SPECS.fq;
      const totalSqIn = qty * spec.area;
      const equivYardInches = (totalSqIn / 1512) * 36;

      let squaresPerUnit = 0;
      if (type === "yard") {
        const totalLen = qty * 36;
        squaresPerUnit = Math.floor(totalLen / cutSq) * Math.floor(42 / cutSq);
      } else {
        squaresPerUnit = Math.floor(spec.w / cutSq) * Math.floor(spec.l / cutSq) * Math.floor(qty);
      }

      const equivFQs = (totalSqIn / 378).toFixed(1);
      const equivCharms = Math.floor(totalSqIn / 25);
      const equivJellyStrips = Math.floor(totalSqIn / 105);

      const svg = `
        <svg viewBox="0 0 460 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fat Quarter versus 1/4 Yard WOF comparison">
          <rect x="30" y="24" width="165" height="132" fill="#F9ECE7" stroke="#B64B2B" stroke-width="2"/>
          <text x="112" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="#1B2537">Fat Quarter</text>
          <text x="112" y="104" text-anchor="middle" font-size="12" fill="#B64B2B">18″ &times; 21″ (Chunky Cuts)</text>
          <rect x="225" y="64" width="210" height="52" fill="#E8EEF7" stroke="#2C4C7E" stroke-width="2"/>
          <text x="330" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#1B2537">Regular 1/4 Yard Strip</text>
          <text x="330" y="105" text-anchor="middle" font-size="11" fill="#2C4C7E">9″ &times; 42″ WOF</text>
        </svg>`;

      return {
        heroLabel: "Equivalent Standard Bolt Yardage (42″ WOF)",
        heroValue: formatYardsEighths(equivYardInches),
        heroSub: `Total Usable Fabric Area: ${Math.round(totalSqIn).toLocaleString("en-US")} sq. in.`,
        metrics: [
          { key: `Exact ${formatFraction(cutSq)} Squares Yielded`, val: `${squaresPerUnit} square(s)` },
          { key: "Equivalent Fat Quarters", val: `${equivFQs} FQs` },
          { key: "Equivalent 5″ Charm Squares", val: `~${equivCharms} squares` },
          { key: "Equivalent 2.5″ × 42″ Strips", val: `~${equivJellyStrips} strips` }
        ],
        diagramTitle: "Why Fat Quarters Yield More Large Squares Than Regular Quarter-Yard Strips",
        svg,
        steps: [
          `Your selection (${qty} × ${spec.name}) provides <strong>${Math.round(totalSqIn).toLocaleString("en-US")} usable square inches</strong> of cotton.`,
          `When substituting off-the-bolt yardage (42″ usable WOF), buy at least <strong>${formatYardsEighths(equivYardInches)}</strong>—add 1/4 yard extra if cutting pieces wider than 9 inches.`,
          `Sub-cutting into <strong>${formatFraction(cutSq)} squares</strong> yields <strong>${squaresPerUnit} clean pieces</strong> without piecing scraps.`
        ],
        chains: [
          { label: `Optimize Custom Rectangle Cuts →`, href: `/fabric-cutting-calculator/` }
        ],
        saveSummary: `Pre-Cut Conversion (${qty} × ${spec.name}): Equals ${formatYardsEighths(equivYardInches)} (${squaresPerUnit} × ${formatFraction(cutSq)} squares)`
      };
    },

    /* ==== 7. FABRIC PIECE YIELD & STRIP CUTTING OPTIMIZER ==== */
    cutting(root) {
      const fabW = Math.max(2, parseInches(root.querySelector("#fc-fw").value, 42));
      const fabL = Math.max(2, parseInches(root.querySelector("#fc-fl").value, 36));
      const pW = Math.max(0.5, parseInches(root.querySelector("#fc-pw").value, 4.5));
      const pL = Math.max(0.5, parseInches(root.querySelector("#fc-pl").value, 6.5));
      const needed = Math.max(1, Math.round(parseInches(root.querySelector("#fc-need").value, 48)));

      // Orientation A: pW across fabW, pL along fabL
      const aCols = Math.floor(fabW / pW);
      const aRows = Math.floor(fabL / pL);
      const aYield = aCols * aRows;

      // Orientation B: pL across fabW, pW along fabL
      const bCols = Math.floor(fabW / pL);
      const bRows = Math.floor(fabL / pW);
      const bYield = bCols * bRows;

      const bestIsB = bYield > aYield;
      const maxYield = bestIsB ? bYield : aYield;
      const bestCols = bestIsB ? bCols : aCols;
      const bestRows = bestIsB ? bRows : aRows;
      const stripHeight = bestIsB ? pW : pL;
      const subCutWidth = bestIsB ? pL : pW;

      const wastePct = maxYield > 0 ? Math.max(0, 100 - ((maxYield * pW * pL) / (fabW * fabL)) * 100).toFixed(1) : "100";

      // Bolt yardage for `needed` pieces using fabW as WOF
      const boltPerStripA = Math.max(1, Math.floor(fabW / pW));
      const boltInchesA = Math.ceil(needed / boltPerStripA) * pL;
      const boltPerStripB = Math.max(1, Math.floor(fabW / pL));
      const boltInchesB = Math.ceil(needed / boltPerStripB) * pW;
      const bestBoltInches = Math.min(boltInchesA, boltInchesB);

      const drawCols = Math.min(bestCols, 10);
      const drawRows = Math.min(bestRows, 6);
      const cellW = drawCols > 0 ? 340 / drawCols : 340;
      const cellH = drawRows > 0 ? 130 / drawRows : 130;

      const svg = `
        <svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Optimal nested fabric cutting grid">
          <rect x="55" y="18" width="350" height="140" fill="#F1ECE4" stroke="#1B2537" stroke-width="2"/>
          ${Array.from({ length: drawRows }, (_, r) =>
            Array.from({ length: drawCols }, (_, c) =>
              `<rect x="${55 + c * cellW}" y="${18 + r * cellH}" width="${cellW - 1.5}" height="${cellH - 1.5}" fill="#F9ECE7" stroke="#B64B2B" stroke-width="1"/>`
            ).join("")
          ).join("")}
          <text x="230" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#1B2537">Cut ${bestRows} strips &times; ${formatFraction(stripHeight)} tall, then sub-cut ${bestCols} pieces &times; ${formatFraction(subCutWidth)} wide (${wastePct}% scrap)</text>
        </svg>`;

      return {
        heroLabel: "Maximum Pieces Yielded From Your Fabric Cut",
        heroValue: `${maxYield} Pieces`,
        heroSub: `Yardage to Cut ${needed} Pieces @ ${formatFraction(fabW)} WOF: ${formatYardsEighths(bestBoltInches)}`,
        metrics: [
          { key: "Standard Orientation Yield", val: `${aYield} pcs (${aCols} × ${aRows})` },
          { key: "Rotated 90° Yield", val: `${bYield} pcs (${bCols} × ${bRows})` },
          { key: "Fabric Scrap / Waste", val: `${wastePct}% leftover` },
          { key: `Bolt Yardage for ${needed} Pcs`, val: formatYardsEighths(bestBoltInches) }
        ],
        diagramTitle: `Best Cutting Grid (${bestIsB ? "Rotated 90° Saves Fabric" : "Standard Alignment"})`,
        svg,
        steps: [
          `Orient your ${formatFraction(fabW)} × ${formatFraction(fabL)} fabric piece and slice <strong>${bestRows} strips</strong> measuring <strong>${formatFraction(stripHeight)} tall</strong>.`,
          `Rotate each strip and sub-cut every <strong>${formatFraction(subCutWidth)}</strong> to get ${bestCols} rectangles per strip (<strong>${maxYield} total pieces</strong>).`,
          `Need ${needed} pieces from bolt yardage (${formatFraction(fabW)} WOF)? Purchase <strong>${formatYardsEighths(bestBoltInches)}</strong>.`
        ],
        chains: [
          { label: `Convert Pre-Cuts & Fat Quarters →`, href: `/precut-yardage-converter/` }
        ],
        saveSummary: `Fabric Cutting (${formatFraction(pW)}×${formatFraction(pL)} patches): Yields ${maxYield} pcs from ${formatFraction(fabW)}×${formatFraction(fabL)} (Buy ${formatYardsEighths(bestBoltInches)} for ${needed} pcs)`
      };
    },

    /* ==== 8. NO-WASTE (4-AT-A-TIME) FLYING GEESE CALCULATOR ==== */
    flyinggeese(root) {
      const finW = Math.max(1, parseInches(root.querySelector("#fg-w").value, 6));
      const finH = finW / 2;
      const qty = Math.max(1, Math.round(parseInches(root.querySelector("#fg-qty").value, 24)));
      const method = root.querySelector("#fg-method").value; // "nowaste" or "trad"
      const mode = root.querySelector("#fg-mode").value; // "trim" or "exact"
      const wof = parseInches(root.querySelector("#fg-wof").value, 42);

      let gooseCut = "";
      let skyCut = "";
      let gooseInches = 0;
      let skyInches = 0;
      let totalMade = qty;

      if (method === "nowaste") {
        const sets = Math.ceil(qty / 4);
        totalMade = sets * 4;
        const lg = mode === "trim" ? finW + 1.5 : finW + 1.25;
        const sm = mode === "trim" ? finH + 1.0 : finH + 0.875;
        gooseCut = `${sets} large square(s) @ ${formatFraction(lg)} × ${formatFraction(lg)}`;
        skyCut = `${sets * 4} small squares @ ${formatFraction(sm)} × ${formatFraction(sm)}`;

        gooseInches = Math.ceil(sets / Math.max(1, Math.floor(wof / lg))) * lg;
        skyInches = Math.ceil((sets * 4) / Math.max(1, Math.floor(wof / sm))) * sm;
      } else {
        totalMade = qty;
        const rectW = finW + 0.5;
        const rectH = finH + 0.5;
        gooseCut = `${qty} rectangles @ ${formatFraction(rectW)} × ${formatFraction(rectH)}`;
        skyCut = `${qty * 2} squares @ ${formatFraction(rectH)} × ${formatFraction(rectH)}`;

        gooseInches = Math.ceil(qty / Math.max(1, Math.floor(wof / rectW))) * rectH;
        skyInches = Math.ceil((qty * 2) / Math.max(1, Math.floor(wof / rectH))) * rectH;
      }

      const svg = `
        <svg viewBox="0 0 460 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flying geese 4-at-a-time diagram">
          <rect x="48" y="22" width="140" height="140" fill="#B64B2B" opacity="0.85" stroke="#1B2537" stroke-width="2"/>
          <rect x="48" y="22" width="66" height="66" fill="#FAF7F2" stroke="#1B2537" stroke-width="1.5"/>
          <rect x="122" y="96" width="66" height="66" fill="#FAF7F2" stroke="#1B2537" stroke-width="1.5"/>
          <line x1="48" y1="22" x2="188" y2="162" stroke="#2C4C7E" stroke-width="2" stroke-dasharray="5 3"/>
          <polygon points="250,135 340,45 430,135" fill="#B64B2B" stroke="#1B2537" stroke-width="2"/>
          <polygon points="250,45 340,45 250,135" fill="#E8EEF7" stroke="#1B2537" stroke-width="2"/>
          <polygon points="430,45 340,45 430,135" fill="#E8EEF7" stroke="#1B2537" stroke-width="2"/>
          <text x="340" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#1B2537">Finishes ${formatFraction(finW)} &times; ${formatFraction(finH)} (Trim to ${formatFraction(finW + 0.5)} &times; ${formatFraction(finH + 0.5)})</text>
        </svg>`;

      return {
        heroLabel: `Center "Goose" & Corner "Sky" Cutting Sizes`,
        heroValue: `${formatYardsEighths(gooseInches)} Goose + ${formatYardsEighths(skyInches)} Sky`,
        heroSub: `Finished Size: ${formatFraction(finW)} wide × ${formatFraction(finH)} tall (${totalMade} units yielded)`,
        metrics: [
          { key: "Center Goose Cuts", val: gooseCut },
          { key: "Corner Sky Cuts", val: skyCut },
          { key: "Unfinished Trim-To Size", val: `${formatFraction(finW + 0.5)} × ${formatFraction(finH + 0.5)}` },
          { key: "Total Units Made", val: `${totalMade} Flying Geese` }
        ],
        diagramTitle: method === "nowaste" ? "No-Waste 4-at-a-Time Nesting Diagram (Zero Scrap Triangles!)" : "Traditional Stitch-and-Flip Flying Geese",
        svg,
        steps: [
          `From your center Goose fabric, cut <strong>${gooseCut}</strong> (Buy <strong>${formatYardsEighths(gooseInches)}</strong>).`,
          `From your background Sky fabric, cut <strong>${skyCut}</strong> (Buy <strong>${formatYardsEighths(skyInches)}</strong>).`,
          method === "nowaste"
            ? `Position two small Sky squares on opposite corners of the large Goose square (overlapping slightly in the center), stitch 1/4″ on both sides of the diagonal, cut apart, press up the wings, add the remaining two Sky squares to the final corners, stitch & slice to yield 4 units per set. Trim each to <strong>${formatFraction(finW + 0.5)} × ${formatFraction(finH + 0.5)}</strong>.`
            : `Stitch one Sky square diagonally on the left end of each rectangle, trim seam to 1/4″, press open, and repeat on the right end.`
        ],
        chains: [
          { label: `Calculate Sawtooth Star HSTs →`, href: `/hst-calculator/?fin=${encodeURIComponent(finH)}` }
        ],
        saveSummary: `Flying Geese (${totalMade} units @ ${formatFraction(finW)}×${formatFraction(finH)}): Goose ${formatYardsEighths(gooseInches)} (${gooseCut}), Sky ${formatYardsEighths(skyInches)}`
      };
    },

    /* ==== 9. QUILT PRICING, COST & LONGARM ESTIMATOR ==== */
    pricing(root) {
      const w = parseInches(root.querySelector("#pr-w").value, 60);
      const l = parseInches(root.querySelector("#pr-l").value, 72);
      const fabCost = parseInches(root.querySelector("#pr-fab").value, 95);
      const batCost = parseInches(root.querySelector("#pr-bat").value, 32);
      const rate = parseInches(root.querySelector("#pr-rate").value, 0.025);
      const hours = parseInches(root.querySelector("#pr-hrs").value, 14);
      const wage = parseInches(root.querySelector("#pr-wage").value, 22);
      const markup = parseInches(root.querySelector("#pr-markup").value, 20);

      const sqIn = w * l;
      const longarmFee = sqIn * rate;
      const materials = fabCost + batCost + longarmFee;
      const labor = hours * wage;
      const baseCost = materials + labor;
      const retail = baseCost * (1 + markup / 100);

      const totalForBar = Math.max(1, retail);
      const matW = Math.round(((fabCost + batCost) / totalForBar) * 380);
      const laW = Math.round((longarmFee / totalForBar) * 380);
      const labW = Math.round((labor / totalForBar) * 380);
      const profW = Math.max(0, 380 - matW - laW - labW);

      const svg = `
        <svg viewBox="0 0 460 135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quilt retail price cost breakdown bar">
          <rect x="40" y="28" width="${matW}" height="38" fill="#B64B2B"/>
          <rect x="${40 + matW}" y="28" width="${laW}" height="38" fill="#C1841F"/>
          <rect x="${40 + matW + laW}" y="28" width="${labW}" height="38" fill="#2C4C7E"/>
          <rect x="${40 + matW + laW + labW}" y="28" width="${profW}" height="38" fill="#376C52"/>
          <text x="40" y="92" font-size="11" font-weight="700" fill="#B64B2B">Materials: ${formatUSD(fabCost + batCost)}</text>
          <text x="165" y="92" font-size="11" font-weight="700" fill="#C1841F">Longarm: ${formatUSD(longarmFee)}</text>
          <text x="290" y="92" font-size="11" font-weight="700" fill="#2C4C7E">Labor: ${formatUSD(labor)}</text>
          <text x="40" y="114" font-size="11" font-weight="700" fill="#376C52">Studio Overhead &amp; Margin (${markup}%): ${formatUSD(retail - baseCost)}</text>
        </svg>`;

      return {
        heroLabel: "Recommended Custom Quilt Retail Price",
        heroValue: formatUSD(retail),
        heroSub: `Break-Even Cost (Materials + Longarm + Labor): ${formatUSD(baseCost)} (${formatUSD(retail / Math.max(1, sqIn))}/sq. in.)`,
        metrics: [
          { key: "Quilt Area (Square Inches)", val: `${Math.round(sqIn).toLocaleString("en-US")} sq. in.` },
          { key: `Longarm Fee (@ $${rate.toFixed(3)}/sq.in.)`, val: formatUSD(longarmFee) },
          { key: "Fabric + Batting + Thread", val: formatUSD(fabCost + batCost) },
          { key: `Direct Piecing Labor (${hours} hrs)`, val: formatUSD(labor) }
        ],
        diagramTitle: "Custom Commission Cost & Studio Margin Breakdown",
        svg,
        steps: [
          `At <strong>${Math.round(sqIn).toLocaleString("en-US")} square inches</strong>, professional longarm quilting at $${rate.toFixed(3)}/sq. in. adds <strong>${formatUSD(longarmFee)}</strong> (confirm if thread or batting is billed separately).`,
          `Collect a non-refundable <strong>50% materials deposit (${formatUSD(Math.max(materials, retail * 0.5))})</strong> before purchasing custom yardage.`,
          `Price custom Etsy or guild commissions at <strong>${formatUSD(retail)}</strong> so marketplace fees (6.5%–10%) never eat into your ${formatUSD(wage)}/hr sewing wage.`
        ],
        chains: [
          { label: `Verify Exact Backing Cost →`, href: `/quilt-backing-calculator/?w=${encodeURIComponent(w)}&l=${encodeURIComponent(l)}` }
        ],
        saveSummary: `Quilt Pricing (${formatFraction(w)}×${formatFraction(l)}, ${Math.round(sqIn)} sq.in.): Retail ${formatUSD(retail)} (Longarm ${formatUSD(longarmFee)}, Materials ${formatUSD(fabCost + batCost)}, Labor ${formatUSD(labor)})`
      };
    },

    /* ==== 10. INTERACTIVE QUILT BLOCK & COLOR PALETTE STUDIO ==== */
    planner(root) {
      const pattern = root.querySelector("#pl-pattern").value;
      const bSize = parseInches(root.querySelector("#pl-size").value, 12);
      const cols = Math.max(2, Math.min(10, Math.round(parseInches(root.querySelector("#pl-cols").value, 5))));
      const rows = Math.max(2, Math.min(12, Math.round(parseInches(root.querySelector("#pl-rows").value, 6))));
      const sash = parseInches(root.querySelector("#pl-sash").value, 1.5);
      const cBg = root.querySelector("#pl-c1").value || "#FAF7F2";
      const cPri = root.querySelector("#pl-c2").value || "#B64B2B";
      const cSec = root.querySelector("#pl-c3").value || "#2C4C7E";

      const totalBlocks = cols * rows;
      const finW = cols * bSize + (cols - 1) * sash;
      const finL = rows * bSize + (rows - 1) * sash;
      const blockArea = bSize * bSize * totalBlocks;

      // Approximate color share + 35% seam & cutting allowance
      const RATIOS = {
        sawtooth: { name: "Sawtooth Star", bg: 0.44, pri: 0.31, sec: 0.25 },
        ninepatch: { name: "Classic Nine-Patch", bg: 0.45, pri: 0.33, sec: 0.22 },
        churndash: { name: "Churn Dash", bg: 0.48, pri: 0.28, sec: 0.24 },
        pinwheel: { name: "Pinwheel Star", bg: 0.5, pri: 0.25, sec: 0.25 },
        logcabin: { name: "Courthouse Steps Cabin", bg: 0.38, pri: 0.36, sec: 0.26 }
      };
      const r = RATIOS[pattern] || RATIOS.sawtooth;

      const ydBg = formatYardsEighths(((blockArea * r.bg * 1.38) / 1512) * 36);
      const ydPri = formatYardsEighths(((blockArea * r.pri * 1.38) / 1512) * 36);
      const ydSec = formatYardsEighths(((blockArea * r.sec * 1.38) / 1512) * 36);
      const sashLinear = sash > 0 ? ((cols - 1) * rows * (bSize + 0.5) + (rows - 1) * (finW + 0.5)) : 0;
      const ydSash = sash > 0 ? formatYardsEighths(Math.ceil(sashLinear / 40) * (sash + 0.5)) : "0 yd";

      function drawBlockCells(x, y, s) {
        const u = s / 4;
        if (pattern === "ninepatch") {
          const t = s / 3;
          return `
            <rect x="${x}" y="${y}" width="${t}" height="${t}" fill="${cPri}"/>
            <rect x="${x + t}" y="${y}" width="${t}" height="${t}" fill="${cBg}"/>
            <rect x="${x + 2 * t}" y="${y}" width="${t}" height="${t}" fill="${cPri}"/>
            <rect x="${x}" y="${y + t}" width="${t}" height="${t}" fill="${cBg}"/>
            <rect x="${x + t}" y="${y + t}" width="${t}" height="${t}" fill="${cSec}"/>
            <rect x="${x + 2 * t}" y="${y + t}" width="${t}" height="${t}" fill="${cBg}"/>
            <rect x="${x}" y="${y + 2 * t}" width="${t}" height="${t}" fill="${cPri}"/>
            <rect x="${x + t}" y="${y + 2 * t}" width="${t}" height="${t}" fill="${cBg}"/>
            <rect x="${x + 2 * t}" y="${y + 2 * t}" width="${t}" height="${t}" fill="${cPri}"/>`;
        }
        if (pattern === "churndash") {
          const t = s / 3;
          return `
            <rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${cBg}"/>
            <polygon points="${x},${y + t} ${x + t},${y} ${x + t},${y + t}" fill="${cPri}"/>
            <polygon points="${x + 2 * t},${y} ${x + s},${y + t} ${x + 2 * t},${y + t}" fill="${cPri}"/>
            <polygon points="${x},${y + 2 * t} ${x + t},${y + s} ${x + t},${y + 2 * t}" fill="${cPri}"/>
            <polygon points="${x + s},${y + 2 * t} ${x + 2 * t},${y + s} ${x + 2 * t},${y + 2 * t}" fill="${cPri}"/>
            <rect x="${x + t}" y="${y}" width="${t}" height="${t / 2}" fill="${cSec}"/>
            <rect x="${x + t}" y="${y + s - t / 2}" width="${t}" height="${t / 2}" fill="${cSec}"/>
            <rect x="${x}" y="${y + t}" width="${t / 2}" height="${t}" fill="${cSec}"/>
            <rect x="${x + s - t / 2}" y="${y + t}" width="${t / 2}" height="${t}" fill="${cSec}"/>
            <rect x="${x + t}" y="${y + t}" width="${t}" height="${t}" fill="${cPri}" opacity="0.22"/>`;
        }
        if (pattern === "pinwheel") {
          const h = s / 2;
          return `
            <rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${cBg}"/>
            <polygon points="${x},${y} ${x + h},${y} ${x + h},${y + h}" fill="${cPri}"/>
            <polygon points="${x + s},${y} ${x + s},${y + h} ${x + h},${y + h}" fill="${cSec}"/>
            <polygon points="${x + s},${y + s} ${x + h},${y + s} ${x + h},${y + h}" fill="${cPri}"/>
            <polygon points="${x},${y + s} ${x},${y + h} ${x + h},${y + h}" fill="${cSec}"/>`;
        }
        if (pattern === "logcabin") {
          return `
            <rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${cSec}"/>
            <rect x="${x + u * 0.55}" y="${y + u * 0.55}" width="${s - u * 1.1}" height="${s - u * 1.1}" fill="${cBg}"/>
            <rect x="${x + u * 1.1}" y="${y + u * 1.1}" width="${s - u * 2.2}" height="${s - u * 2.2}" fill="${cPri}"/>`;
        }
        // Default: Sawtooth Star
        return `
          <rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${cBg}"/>
          <rect x="${x + u}" y="${y + u}" width="${2 * u}" height="${2 * u}" fill="${cPri}"/>
          <polygon points="${x + u},${y + u} ${x + 2 * u},${y} ${x + 2 * u},${y + u}" fill="${cSec}"/>
          <polygon points="${x + 2 * u},${y} ${x + 3 * u},${y + u} ${x + 2 * u},${y + u}" fill="${cSec}"/>
          <polygon points="${x + 3 * u},${y + u} ${x + 4 * u},${y + 2 * u} ${x + 3 * u},${y + 2 * u}" fill="${cSec}"/>
          <polygon points="${x + 4 * u},${y + 2 * u} ${x + 3 * u},${y + 3 * u} ${x + 3 * u},${y + 2 * u}" fill="${cSec}"/>
          <polygon points="${x + u},${y + 3 * u} ${x + 2 * u},${y + 4 * u} ${x + 2 * u},${y + 3 * u}" fill="${cSec}"/>
          <polygon points="${x + 2 * u},${y + 4 * u} ${x + 3 * u},${y + 3 * u} ${x + 2 * u},${y + 3 * u}" fill="${cSec}"/>
          <polygon points="${x + u},${y + u} ${x},${y + 2 * u} ${x + u},${y + 2 * u}" fill="${cSec}"/>
          <polygon points="${x},${y + 2 * u} ${x + u},${y + 3 * u} ${x + u},${y + 2 * u}" fill="${cSec}"/>`;
      }

      const previewCols = Math.min(cols, 5);
      const previewRows = Math.min(rows, 5);
      const gap = sash > 0 ? 4 : 0.8;
      const cell = Math.min(44, Math.floor((225 - gap * (previewRows - 1)) / previewRows));
      const gridW = previewCols * cell + (previewCols - 1) * gap;
      const gridH = previewRows * cell + (previewRows - 1) * gap;
      const startX = 240 - gridW / 2;
      const startY = 122 - gridH / 2;

      let gridSvg = "";
      for (let rr = 0; rr < previewRows; rr++) {
        for (let cc = 0; cc < previewCols; cc++) {
          gridSvg += drawBlockCells(startX + cc * (cell + gap), startY + rr * (cell + gap), cell);
        }
      }

      const svg = `
        <svg viewBox="0 0 460 246" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${r.name} live quilt top colorway preview">
          <rect x="24" y="54" width="96" height="96" stroke="#1B2537" stroke-width="1.5" fill="none"/>
          ${drawBlockCells(24, 54, 96)}
          <text x="72" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#1B2537">Single ${formatFraction(bSize)} Block</text>
          <rect x="${startX - 8}" y="${startY - 8}" width="${gridW + 16}" height="${gridH + 16}" fill="#FFFFFF" stroke="#1B2537" stroke-width="2"/>
          ${gridSvg}
          <text x="395" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#1B2537">${cols}&times;${rows} Top</text>
          <text x="395" y="136" text-anchor="middle" font-size="11" fill="#B64B2B">${formatFraction(finW)}&times;${formatFraction(finL)}</text>
        </svg>`;

      return {
        heroLabel: `${r.name} Quilt Top (${totalBlocks} Blocks)`,
        heroValue: `${formatFraction(finW)} × ${formatFraction(finL)}`,
        heroSub: `Fabric A: ${ydBg} | Fabric B: ${ydPri} | Fabric C: ${ydSec}`,
        metrics: [
          { key: "Fabric A (Background)", val: `${ydBg} (42″ WOF)` },
          { key: "Fabric B (Primary Star/Center)", val: `${ydPri} (42″ WOF)` },
          { key: "Fabric C (Points/Contrast)", val: `${ydSec} (42″ WOF)` },
          { key: "Inner Sashing Yardage", val: sash > 0 ? `${ydSash} (cut ${formatFraction(sash + 0.5)})` : "No sashing" }
        ],
        diagramTitle: `Live ${r.name} Colorway & Repeat Preview`,
        svg,
        steps: [
          `Purchase <strong>${ydBg}</strong> of Background (Fabric A), <strong>${ydPri}</strong> of Primary Accent (Fabric B), and <strong>${ydSec}</strong> of Contrast (Fabric C) — includes 1/4″ seam allowances and sub-cutting margin.`,
          `Piece <strong>${totalBlocks} ${r.name} blocks</strong> trimming each unfinished block to <strong>${formatFraction(bSize + 0.5)} × ${formatFraction(bSize + 0.5)}</strong>.`,
          `Join into ${rows} rows of ${cols} blocks${sash > 0 ? ` separated by ${formatFraction(sash)} finished sashing (${ydSash})` : ""} for a finished top of <strong>${formatFraction(finW)} × ${formatFraction(finL)}</strong>.`
        ],
        chains: [
          { label: `Send ${formatFraction(finW)} × ${formatFraction(finL)} to Backing Calculator →`, href: `/quilt-backing-calculator/?w=${encodeURIComponent(finW)}&l=${encodeURIComponent(finL)}` },
          { label: `Send to Binding Calculator →`, href: `/quilt-binding-calculator/?w=${encodeURIComponent(finW)}&l=${encodeURIComponent(finL)}` }
        ],
        saveSummary: `${r.name} Block Plan (${cols}×${rows} @ ${formatFraction(bSize)} = ${formatFraction(finW)}×${formatFraction(finL)}): Bg ${ydBg}, Pri ${ydPri}, Contrast ${ydSec}`
      };
    },

    /* ==== 11. ON-POINT (DIAGONAL SET) QUILT & SETTING TRIANGLES ==== */
    onpoint(root) {
      const fin = Math.max(2, parseInches(root.querySelector("#op-block").value, 10));
      const cols = Math.max(2, Math.round(parseInches(root.querySelector("#op-cols").value, 4)));
      const rows = Math.max(2, Math.round(parseInches(root.querySelector("#op-rows").value, 5)));
      const mode = root.querySelector("#op-mode").value; // "trim" or "exact"
      const wof = parseInches(root.querySelector("#op-wof").value, 42);

      const diag = fin * Math.SQRT2;
      const quiltW = cols * diag;
      const quiltL = rows * diag;

      const mainBlocks = cols * rows;
      const altBlocks = (cols - 1) * (rows - 1);
      const totalFullBlocks = mainBlocks + altBlocks;

      const sideTrianglesNeeded = (cols - 1) * 2 + (rows - 1) * 2;
      const sideSquaresToCut = Math.ceil(sideTrianglesNeeded / 4); // QSTs!
      const sideCutSizeRaw = diag + (mode === "trim" ? 1.5 : 1.25);
      const sideCutSize = Math.ceil(sideCutSizeRaw * 8) / 8;

      const cornerSquaresToCut = 2; // 4 corners = 2 squares sliced once (HSTs!)
      const cornerCutSizeRaw = fin / Math.SQRT2 + (mode === "trim" ? 1.125 : 0.875);
      const cornerCutSize = Math.ceil(cornerCutSizeRaw * 8) / 8;

      const sidePerWof = Math.max(1, Math.floor(wof / sideCutSize));
      const sideInches = Math.ceil(sideSquaresToCut / sidePerWof) * sideCutSize;
      const cornerInches = cornerCutSize; // 2 squares fit in 1 WOF row
      const totalSettingYardage = formatYardsEighths(sideInches + cornerInches);

      const svg = `
        <svg viewBox="0 0 460 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="On-point diagonal quilt block and setting triangle layout">
          <rect x="145" y="14" width="170" height="170" fill="#FAF7F2" stroke="#1B2537" stroke-width="2"/>
          <polygon points="230,14 272.5,56.5 230,99 187.5,56.5" fill="#B64B2B" stroke="#1B2537" stroke-width="1.4"/>
          <polygon points="187.5,56.5 230,99 187.5,141.5 145,99" fill="#B64B2B" stroke="#1B2537" stroke-width="1.4"/>
          <polygon points="272.5,56.5 315,99 272.5,141.5 230,99" fill="#B64B2B" stroke="#1B2537" stroke-width="1.4"/>
          <polygon points="230,99 272.5,141.5 230,184 187.5,141.5" fill="#B64B2B" stroke="#1B2537" stroke-width="1.4"/>
          <polygon points="145,14 230,14 187.5,56.5" fill="#2C4C7E" opacity="0.28"/>
          <polygon points="230,14 315,14 272.5,56.5" fill="#2C4C7E" opacity="0.28"/>
          <text x="72" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#2C4C7E">Side QST Sq:</text>
          <text x="72" y="110" text-anchor="middle" font-size="13" font-weight="700" fill="#1B2537">${formatFraction(sideCutSize)}</text>
          <text x="388" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#B64B2B">Corner Sq:</text>
          <text x="388" y="110" text-anchor="middle" font-size="13" font-weight="700" fill="#1B2537">${formatFraction(cornerCutSize)}</text>
          <text x="230" y="199" text-anchor="middle" font-size="11" font-weight="700" fill="#1B2537">Diagonal Block Span: ${formatFraction(diag)} &bull; Finished Top: ${formatFraction(quiltW)} &times; ${formatFraction(quiltL)}</text>
        </svg>`;

      return {
        heroLabel: "Finished On-Point Quilt Top Dimensions",
        heroValue: `${formatFraction(quiltW)} × ${formatFraction(quiltL)}`,
        heroSub: `Setting Triangles Fabric: ${totalSettingYardage} | Total Full Blocks: ${totalFullBlocks} (${mainBlocks} main + ${altBlocks} alternate)`,
        metrics: [
          { key: "Side Setting Squares (Cut 2× Diag → 4 QSTs)", val: `Cut ${sideSquaresToCut} sq @ ${formatFraction(sideCutSize)}` },
          { key: "Corner Setting Squares (Cut 1× Diag → 2 HSTs)", val: `Cut 2 sq @ ${formatFraction(cornerCutSize)}` },
          { key: "Side Triangles Needed", val: `${sideTrianglesNeeded} QSTs (yields ${sideSquaresToCut * 4})` },
          { key: "Diagonal Block Measurement", val: formatFraction(diag) }
        ],
        diagramTitle: "On-Point Diamond Grid & Straight-Grain Setting Triangles",
        svg,
        steps: [
          `Piece <strong>${mainBlocks} primary blocks</strong> plus <strong>${altBlocks} alternate interior blocks</strong> (${totalFullBlocks} blocks total), each finishing at <strong>${formatFraction(fin)}</strong> (unfinished ${formatFraction(fin + 0.5)}).`,
          `For straight-grain <strong>Side Setting Triangles</strong>, cut <strong>${sideSquaresToCut} large squares at ${formatFraction(sideCutSize)} × ${formatFraction(sideCutSize)}</strong> and slice each square diagonally TWICE (an X) to yield ${sideSquaresToCut * 4} Quarter-Square Triangles.`,
          `For straight-grain <strong>Corner Triangles</strong>, cut <strong>2 squares at ${formatFraction(cornerCutSize)} × ${formatFraction(cornerCutSize)}</strong> and slice each diagonally ONCE to yield 4 corners. Buy <strong>${totalSettingYardage}</strong> for all setting & corner triangles.`
        ],
        chains: [
          { label: `Calculate Backing for ${formatFraction(quiltW)} × ${formatFraction(quiltL)} →`, href: `/quilt-backing-calculator/?w=${encodeURIComponent(quiltW.toFixed(2))}&l=${encodeURIComponent(quiltL.toFixed(2))}` },
          { label: `Calculate Binding →`, href: `/quilt-binding-calculator/?w=${encodeURIComponent(quiltW.toFixed(2))}&l=${encodeURIComponent(quiltL.toFixed(2))}` }
        ],
        saveSummary: `On-Point Quilt (${cols}×${rows} @ ${formatFraction(fin)} = ${formatFraction(quiltW)}×${formatFraction(quiltL)}): ${totalFullBlocks} blocks, ${sideSquaresToCut} side sq @ ${formatFraction(sideCutSize)}, 2 corner sq @ ${formatFraction(cornerCutSize)} (Buy ${totalSettingYardage})`
      };
    },

    /* ==== 12. T-SHIRT & MEMORY QUILT + PELLON SF101 INTERFACING ==== */
    tshirt(root) {
      const cols = Math.max(2, Math.round(parseInches(root.querySelector("#ts-cols").value, 4)));
      const rows = Math.max(2, Math.round(parseInches(root.querySelector("#ts-rows").value, 5)));
      const panelFin = parseInches(root.querySelector("#ts-panel").value, 12);
      const sashFin = parseInches(root.querySelector("#ts-sash").value, 2);
      const borderFin = parseInches(root.querySelector("#ts-border").value, 3);
      const sfWidth = parseInches(root.querySelector("#ts-sf").value, 20);

      const shirts = cols * rows;
      const panelCut = panelFin + 0.5;
      const finW = cols * panelFin + (cols - 1) * sashFin + borderFin * 2;
      const finL = rows * panelFin + (rows - 1) * sashFin + borderFin * 2;

      // Fusible interfacing (cut 1" larger than finished graphic = panelFin + 1")
      const interSq = panelFin + 1;
      const interAcross = Math.max(1, Math.floor(sfWidth / interSq));
      const interInches = Math.ceil(shirts / interAcross) * interSq;
      const interYards = formatYardsEighths(interInches);

      // Sashing + Cornerstones
      const sashCutW = sashFin > 0 ? sashFin + 0.5 : 0;
      const sashShortCount = sashFin > 0 ? (cols - 1) * rows + (rows - 1) * cols : 0;
      const sashPerWof = sashFin > 0 ? Math.max(1, Math.floor(42 / panelCut)) : 1;
      const sashInches = sashFin > 0 ? Math.ceil(sashShortCount / sashPerWof) * sashCutW : 0;

      // Border
      const bCutW = borderFin > 0 ? borderFin + 0.5 : 0;
      const bLinear = borderFin > 0 ? 2 * (finL - 2 * borderFin) + 2 * finW : 0;
      const bInches = borderFin > 0 ? Math.ceil(bLinear / 40) * bCutW : 0;

      const svg = `
        <svg viewBox="0 0 460 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="T-shirt memory quilt layout and stabilizer diagram">
          <rect x="150" y="14" width="160" height="168" fill="#2C4C7E" stroke="#1B2537" stroke-width="2"/>
          <rect x="162" y="26" width="136" height="144" fill="#FAF7F2" stroke="#1B2537" stroke-width="1.2"/>
          ${Array.from({ length: 4 }, (_, r) =>
            Array.from({ length: 3 }, (_, c) =>
              `<rect x="${168 + c * 42}" y="${32 + r * 34}" width="38" height="30" rx="3" fill="#F9ECE7" stroke="#B64B2B" stroke-width="1.3"/>`
            ).join("")
          ).join("")}
          <text x="72" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#1B2537">${shirts} T-Shirts</text>
          <text x="72" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#B64B2B">Cut ${formatFraction(panelCut)} sq</text>
          <text x="388" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#1B2537">SF101 Interfacing</text>
          <text x="388" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="#2C4C7E">${interYards}</text>
        </svg>`;

      return {
        heroLabel: `Finished T-Shirt Quilt Size (${shirts} Shirt Panels)`,
        heroValue: `${formatFraction(finW)} × ${formatFraction(finL)}`,
        heroSub: `Fusible Interfacing (${formatFraction(sfWidth)} Bolt): Buy ${interYards} | Sashing: ${sashFin > 0 ? formatYardsEighths(sashInches) : "None"}`,
        metrics: [
          { key: "T-Shirts / Graphic Panels", val: `${shirts} panels (${cols} × ${rows})` },
          { key: "Trimmed Shirt Cut Size", val: `${formatFraction(panelCut)} × ${formatFraction(panelCut)}` },
          { key: `Fusible Interfacing (${formatFraction(sfWidth)} wide)`, val: interYards },
          { key: "Outer Border Yardage (42″ WOF)", val: borderFin > 0 ? formatYardsEighths(bInches) : "No border" }
        ],
        diagramTitle: `T-Shirt Memory Quilt Architecture (${cols}×${rows} Grid)`,
        svg,
        steps: [
          `Rough-cut ${shirts} T-shirt fronts/backs at least 15″–16″ square and fuse <strong>${formatFraction(interSq)} squares</strong> of lightweight woven fusible interfacing (e.g., Pellon SF101 — buy <strong>${interYards}</strong> of ${formatFraction(sfWidth)}-wide bolt) onto the wrong side before final rotary trimming!`,
          `Center your acrylic ruler over each stabilized graphic and trim cleanly to <strong>${formatFraction(panelCut)} × ${formatFraction(panelCut)}</strong>.`,
          `Join with ${sashFin > 0 ? formatFraction(sashCutW) + " cut sashing strips (" + formatYardsEighths(sashInches) + ")" : "direct 1/4″ seams"}${borderFin > 0 ? " and frame with a " + formatFraction(bCutW) + " cut border (" + formatYardsEighths(bInches) + ")" : ""} to finish at <strong>${formatFraction(finW)} × ${formatFraction(finL)}</strong>.`
        ],
        chains: [
          { label: `Calculate Backing for ${formatFraction(finW)} × ${formatFraction(finL)} →`, href: `/quilt-backing-calculator/?w=${encodeURIComponent(finW)}&l=${encodeURIComponent(finL)}` },
          { label: `Price This Custom T-Shirt Quilt →`, href: `/quilt-pricing-cost-calculator/?w=${encodeURIComponent(finW)}&l=${encodeURIComponent(finL)}` }
        ],
        saveSummary: `T-Shirt Quilt (${shirts} shirts @ ${formatFraction(panelFin)} = ${formatFraction(finW)}×${formatFraction(finL)}): Buy ${interYards} SF101 interfacing (${formatFraction(sfWidth)} bolt), ${formatYardsEighths(sashInches)} sashing`
      };
    },

    /* ==== 13. FLANNEL RAG QUILT YARDAGE & FRINGE CALCULATOR ==== */
    rag(root) {
      const targetW = parseInches(root.querySelector("#rg-w").value, 50);
      const targetL = parseInches(root.querySelector("#rg-l").value, 64);
      const finSq = Math.max(3, parseInches(root.querySelector("#rg-sq").value, 8));
      const seam = parseInches(root.querySelector("#rg-seam").value, 0.5);
      const wof = parseInches(root.querySelector("#rg-wof").value, 40);

      const cols = Math.max(2, Math.round(targetW / finSq));
      const rows = Math.max(2, Math.round(targetL / finSq));
      const totalBlocks = cols * rows;
      const actualW = cols * finSq;
      const actualL = rows * finSq;

      const outerCut = finSq + seam * 2; // Top & Back flannel squares
      const innerCut = finSq - 0.5; // Batting square 1/2" inside stitch line so never caught in fringe!

      const outerPerStrip = Math.max(1, Math.floor(wof / outerCut));
      const outerInchesOneSide = Math.ceil(totalBlocks / outerPerStrip) * outerCut;
      const topFlannelYds = formatYardsEighths(outerInchesOneSide);
      const backFlannelYds = formatYardsEighths(outerInchesOneSide);
      const combinedFlannelYds = formatYardsEighths(outerInchesOneSide * 2);

      const innerPerStrip = Math.max(1, Math.floor(wof / innerCut));
      const innerInches = Math.ceil(totalBlocks / innerPerStrip) * innerCut;
      const battingFlannelYds = formatYardsEighths(innerInches);

      const svg = `
        <svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3-layer rag quilt square and batting margin diagram">
          <rect x="155" y="18" width="150" height="150" fill="#F9ECE7" stroke="#B64B2B" stroke-width="2" stroke-dasharray="4 2"/>
          <rect x="172" y="35" width="116" height="116" fill="none" stroke="#1B2537" stroke-width="2"/>
          <rect x="182" y="45" width="96" height="96" fill="#E8EEF7" stroke="#2C4C7E" stroke-width="1.5"/>
          <line x1="182" y1="45" x2="278" y2="141" stroke="#2C4C7E" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="278" y1="45" x2="182" y2="141" stroke="#2C4C7E" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="230" y="183" text-anchor="middle" font-size="11" font-weight="700" fill="#1B2537">Outer Flannel: ${formatFraction(outerCut)} sq &bull; Inner Batting: ${formatFraction(innerCut)} sq (X-quilted)</text>
        </svg>`;

      return {
        heroLabel: `Flannel Yardage (${cols}×${rows} = ${totalBlocks} Rag Blocks)`,
        heroValue: `${topFlannelYds} Top + ${backFlannelYds} Back`,
        heroSub: `Finished Size: ${formatFraction(actualW)} × ${formatFraction(actualL)} | Inner Middle Layer: ${battingFlannelYds}`,
        metrics: [
          { key: "Top & Back Flannel Cut Size", val: `${totalBlocks} pairs @ ${formatFraction(outerCut)} sq` },
          { key: "Inner Batting Square Cut Size", val: `${totalBlocks} sq @ ${formatFraction(innerCut)} sq` },
          { key: "Single-Fabric Total (Top + Back)", val: combinedFlannelYds },
          { key: "Exposed Fringe Seam Width", val: formatFraction(seam) }
        ],
        diagramTitle: "3-Layer Rag Block Sandwich (Batting Hidden Inside Fringe Seam)",
        svg,
        steps: [
          `Pre-wash Question: Do <strong>NOT</strong> pre-wash cotton flannel if you want lush shrinkage bloom, OR pre-wash only to check bleeding—then cut <strong>${totalBlocks} top squares</strong> and <strong>${totalBlocks} backing squares</strong> at <strong>${formatFraction(outerCut)} × ${formatFraction(outerCut)}</strong>.`,
          `Cut <strong>${totalBlocks} middle batting (or flannel) squares</strong> smaller at <strong>${formatFraction(innerCut)} × ${formatFraction(innerCut)}</strong>, center each inside a top/back pair, and stitch an X corner-to-corner.`,
          `Join blocks <strong>wrong-sides together</strong> with all raw seam allowances sticking out on the FRONT using a <strong>${formatFraction(seam)} seam</strong>, stitch a ${formatFraction(seam)} outer border seam, clip fringe every 1/4″ (stopping 1/8″ shy of stitches!), and wash/dry to bloom.`
        ],
        chains: [
          { label: `Price Your Rag Quilt →`, href: `/quilt-pricing-cost-calculator/?w=${encodeURIComponent(actualW)}&l=${encodeURIComponent(actualL)}` }
        ],
        saveSummary: `Rag Quilt (${cols}×${rows} = ${totalBlocks} blocks, ${formatFraction(actualW)}×${formatFraction(actualL)}): Cut ${formatFraction(outerCut)} flannel (${topFlannelYds} top + ${backFlannelYds} back) & ${formatFraction(innerCut)} inner batting (${battingFlannelYds})`
      };
    },

    /* ==== 14. HEXAGON & ENGLISH PAPER PIECING (EPP) CALCULATOR ==== */
    hexagon(root) {
      const side = Math.max(0.5, parseInches(root.querySelector("#hx-side").value, 1));
      const qw = parseInches(root.querySelector("#hx-w").value, 50);
      const ql = parseInches(root.querySelector("#hx-l").value, 64);
      const baste = parseInches(root.querySelector("#hx-baste").value, 0.375);
      const wof = parseInches(root.querySelector("#hx-wof").value, 42);

      const ptToPt = 2 * side;
      const flatToFlat = Math.sqrt(3) * side;

      // Honeycomb tessellation step horizontally = 1.5 * side; vertically = flatToFlat
      const cols = Math.ceil(qw / (1.5 * side)) + 1;
      const rows = Math.ceil(ql / flatToFlat) + 1;
      const totalHexies = cols * rows;

      const cutSquare = Math.ceil((ptToPt + baste * 2) * 8) / 8;
      const perWof = Math.max(1, Math.floor(wof / cutSquare));
      const totalInches = Math.ceil(totalHexies / perWof) * cutSquare;
      const totalYards = formatYardsEighths(totalInches);

      const charmsNeeded = cutSquare <= 5 ? Math.ceil(totalHexies / (Math.floor(5 / cutSquare) ** 2)) : 0;

      const svg = `
        <svg viewBox="0 0 460 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="English paper piecing hexagon geometry">
          <polygon points="105,35 155,35 180,78 155,121 105,121 80,78" fill="#F9ECE7" stroke="#B64B2B" stroke-width="2.2"/>
          <polygon points="113,47 147,47 164,78 147,109 113,109 96,78" fill="#FFFFFF" stroke="#1B2537" stroke-width="1.8" stroke-dasharray="4 2"/>
          <g fill="#E8EEF7" stroke="#2C4C7E" stroke-width="1.5">
            <polygon points="270,40 296,40 309,62 296,84 270,84 257,62"/>
            <polygon points="309,62 335,62 348,84 335,106 309,106 296,84" fill="#F9ECE7"/>
            <polygon points="270,84 296,84 309,106 296,128 270,128 257,106"/>
            <polygon points="348,40 374,40 387,62 374,84 348,84 335,62"/>
            <polygon points="348,84 374,84 387,106 374,128 348,128 335,106"/>
          </g>
          <text x="130" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#1B2537">${formatFraction(side)} Side Paper Template</text>
          <text x="325" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#2C4C7E">Cut ${formatFraction(cutSquare)} Fabric Squares</text>
        </svg>`;

      return {
        heroLabel: `Total Hexagons Needed (~${formatFraction(qw)} × ${formatFraction(ql)})`,
        heroValue: `${totalHexies.toLocaleString("en-US")} Hexies`,
        heroSub: `Combined Scrappy Yardage: ${totalYards} (Cut ${formatFraction(cutSquare)} squares)`,
        metrics: [
          { key: "Point-to-Point Paper Width", val: formatFraction(ptToPt) },
          { key: "Flat-to-Flat Paper Height", val: `${flatToFlat.toFixed(2)}″` },
          { key: "Fabric Square to Baste", val: `${formatFraction(cutSquare)} × ${formatFraction(cutSquare)}` },
          { key: "5″ Charm Squares Equivalent", val: charmsNeeded > 0 ? `${charmsNeeded} Charm sq (${Math.ceil(charmsNeeded / 42)} packs)` : "Use Layer Cakes / Yardage" }
        ],
        diagramTitle: "EPP Paper Template (Inner) & Basting Seam Allowance (Outer)",
        svg,
        steps: [
          `Order or punch <strong>${totalHexies.toLocaleString("en-US")} hexagon paper templates</strong> sized by <strong>${formatFraction(side)} side length</strong> (note: US EPP papers are always sold by single side length, NOT total width!).`,
          `Cut <strong>${totalHexies.toLocaleString("en-US")} fabric squares measuring ${formatFraction(cutSquare)} × ${formatFraction(cutSquare)}</strong> (Buy <strong>${totalYards}</strong> total across your print assortment) and snip corners lightly if desired.`,
          `Glue-baste or thread-baste the ${formatFraction(baste)} allowance around each paper template and whipstitch edges together into Grandmother's Flower Garden rosettes or honeycomb rows.`
        ],
        chains: [
          { label: `Calculate Backing for ${formatFraction(qw)} × ${formatFraction(ql)} →`, href: `/quilt-backing-calculator/?w=${encodeURIComponent(qw)}&l=${encodeURIComponent(ql)}` }
        ],
        saveSummary: `Hexagon EPP Quilt (${totalHexies} hexies @ ${formatFraction(side)} side for ${formatFraction(qw)}×${formatFraction(ql)}): Cut ${formatFraction(cutSquare)} fabric squares (Buy ${totalYards})`
      };
    },

    /* ==== 15. LOG CABIN BLOCK STRIP & YARDAGE CALCULATOR ==== */
    logcabin(root) {
      const centerFin = Math.max(1, parseInches(root.querySelector("#lc-center").value, 2.5));
      const logFin = Math.max(0.5, parseInches(root.querySelector("#lc-log").value, 1.5));
      const rounds = Math.max(1, Math.min(5, Math.round(parseInches(root.querySelector("#lc-rounds").value, 3))));
      const blocks = Math.max(1, Math.round(parseInches(root.querySelector("#lc-blocks").value, 20)));
      const wof = parseInches(root.querySelector("#lc-wof").value, 42);

      const blockFin = centerFin + 2 * rounds * logFin;
      const centerCut = centerFin + 0.5;
      const logCutW = logFin + 0.5;

      let lightLinearPerBlock = 0;
      let darkLinearPerBlock = 0;
      const roundDetails = [];

      let curW = centerFin;
      let curH = centerFin;
      for (let r = 1; r <= rounds; r++) {
        // Light 1 (top): matches curW
        const l1 = curW + 0.5;
        curH += logFin;
        // Light 2 (right): matches new curH
        const l2 = curH + 0.5;
        curW += logFin;
        // Dark 1 (bottom): matches new curW
        const d1 = curW + 0.5;
        curH += logFin;
        // Dark 2 (left): matches new curH
        const d2 = curH + 0.5;
        curW += logFin;

        lightLinearPerBlock += l1 + l2;
        darkLinearPerBlock += d1 + d2;
        roundDetails.push(`Round ${r}: Light (${formatFraction(l1)}, ${formatFraction(l2)}) &bull; Dark (${formatFraction(d1)}, ${formatFraction(d2)})`);
      }

      const centerPerWof = Math.max(1, Math.floor(wof / centerCut));
      const centerInches = Math.ceil(blocks / centerPerWof) * centerCut;

      // Add 10% sub-cutting strip end buffer
      const lightStrips = Math.ceil((lightLinearPerBlock * blocks * 1.1) / (wof - 1));
      const darkStrips = Math.ceil((darkLinearPerBlock * blocks * 1.1) / (wof - 1));
      const lightInches = lightStrips * logCutW;
      const darkInches = darkStrips * logCutW;

      const svg = `
        <svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Log Cabin block spiral construction diagram">
          <rect x="155" y="20" width="150" height="150" fill="#2C4C7E" stroke="#1B2537" stroke-width="2"/>
          <polygon points="155,20 305,20 278,47 182,143 155,170" fill="#FAF7F2"/>
          <rect x="180" y="45" width="100" height="100" fill="#2C4C7E" opacity="0.85" stroke="#1B2537" stroke-width="1.4"/>
          <polygon points="180,45 280,45 256,69 204,121 180,145" fill="#F1ECE4"/>
          <rect x="208" y="73" width="44" height="44" fill="#B64B2B" stroke="#1B2537" stroke-width="1.8"/>
          <text x="230" y="185" text-anchor="middle" font-size="11" font-weight="700" fill="#1B2537">Finishes ${formatFraction(blockFin)} &times; ${formatFraction(blockFin)} (${rounds} Rounds around ${formatFraction(centerFin)} Hearth)</text>
        </svg>`;

      return {
        heroLabel: `Finished Log Cabin Block Size (${blocks} Blocks)`,
        heroValue: `${formatFraction(blockFin)} × ${formatFraction(blockFin)}`,
        heroSub: `Light Strips: ${formatYardsEighths(lightInches)} (${lightStrips} WOF) | Dark Strips: ${formatYardsEighths(darkInches)} (${darkStrips} WOF)`,
        metrics: [
          { key: "Center Hearth Squares", val: `${blocks} sq @ ${formatFraction(centerCut)} (${formatYardsEighths(centerInches)})` },
          { key: "Cut Log Strip Width", val: `${formatFraction(logCutW)} wide` },
          { key: "Light Fabrics Total", val: `${formatYardsEighths(lightInches)} (${lightStrips} strips)` },
          { key: "Dark Fabrics Total", val: `${formatYardsEighths(darkInches)} (${darkStrips} strips)` }
        ],
        diagramTitle: "Traditional Light / Dark Diagonal Split Log Cabin",
        svg,
        steps: [
          `Cut <strong>${blocks} center chimney squares</strong> at <strong>${formatFraction(centerCut)} × ${formatFraction(centerCut)}</strong> (Buy <strong>${formatYardsEighths(centerInches)}</strong>).`,
          `Cut <strong>${lightStrips} Light WOF strips</strong> (${formatYardsEighths(lightInches)}) and <strong>${darkStrips} Dark WOF strips</strong> (${formatYardsEighths(darkInches)}) all measuring <strong>${formatFraction(logCutW)} wide</strong>.`,
          `Piece clockwise around the center square (${roundDetails.join(" | ")}), squaring after each round so every block trims to <strong>${formatFraction(blockFin + 0.5)}</strong> unfinished.`
        ],
        chains: [
          { label: `Arrange ${formatFraction(blockFin)} Blocks on a Bed →`, href: `/quilt-size-block-calculator/?b=${encodeURIComponent(blockFin)}` }
        ],
        saveSummary: `Log Cabin (${blocks} blocks @ ${formatFraction(blockFin)} finished, ${rounds} rounds): Hearth ${formatYardsEighths(centerInches)}, Light ${formatYardsEighths(lightInches)}, Dark ${formatYardsEighths(darkInches)}`
      };
    },

    /* ==== 16-20. WHOLE-QUILT ALL-IN-ONE SHOPPING LIST ENGINE ==== */
    wholequilt(root) {
      const w = Math.max(18, parseInches(root.querySelector("#wq-w").value, 90));
      const l = Math.max(18, parseInches(root.querySelector("#wq-l").value, 96));
      const borderFin = parseInches(root.querySelector("#wq-border").value, 4);
      const style = root.querySelector("#wq-style").value; // "simple", "star", "scrappy"
      const backWof = parseInches(root.querySelector("#wq-backwof").value, 42);
      const bindW = parseInches(root.querySelector("#wq-bind").value, 2.5);
      const price = parseInches(root.querySelector("#wq-price").value, 12.75);

      const centerW = Math.max(12, w - borderFin * 2);
      const centerL = Math.max(12, l - borderFin * 2);
      const centerArea = centerW * centerL;

      // Piecing seam/trim waste factor by complexity
      const wasteFactor = style === "star" ? 1.44 : style === "scrappy" ? 1.38 : 1.28;
      const bgRatio = style === "star" ? 0.52 : style === "scrappy" ? 0.40 : 0.45;
      const featRatio = 1 - bgRatio;

      const bgInches = ((centerArea * bgRatio * wasteFactor) / 1512) * 36;
      const featInches = ((centerArea * featRatio * wasteFactor) / 1512) * 36;

      // Border (42" WOF)
      let borderInches = 0;
      let borderStrips = 0;
      if (borderFin > 0) {
        const bCut = borderFin + 0.5;
        const bLinear = 2 * (centerL + 0.5) + 2 * (w + 0.5);
        borderStrips = Math.ceil(bLinear / 40.5);
        borderInches = borderStrips * bCut;
      }

      // Backing (+4" per side = +8")
      const backReqW = w + 8;
      const backReqL = l + 8;
      const effBackWof = Math.max(20, backWof - 1);
      const vPanels = backReqW <= backWof ? 1 : Math.ceil((backReqW - 1) / effBackWof);
      const hPanels = backReqL <= backWof ? 1 : Math.ceil((backReqL - 1) / effBackWof);
      const backInches = Math.min(vPanels * backReqL, hPanels * backReqW);
      const backLayout = hPanels * backReqW < vPanels * backReqL ? `${hPanels} horiz. panel(s)` : `${vPanels} vert. panel(s)`;

      // Binding
      const perim = (w + l) * 2 + 12;
      const bindStrips = Math.ceil(perim / (42 - bindW));
      const bindInches = bindStrips * bindW;

      // Total 42" cotton + backing cost
      const topTotalYd = ceilYardsEighthsDecimal(bgInches) + ceilYardsEighthsDecimal(featInches) + ceilYardsEighthsDecimal(borderInches) + ceilYardsEighthsDecimal(bindInches);
      const backPricePerYd = backWof >= 100 ? price * 1.55 : price;
      const estFabricDollars = topTotalYd * price + ceilYardsEighthsDecimal(backInches) * backPricePerYd;

      // Recommended packaged batting label
      let battingPkg = "King (120″ × 120″)";
      if (backReqW <= 45 && backReqL <= 60) battingPkg = "Crib (45″ × 60″)";
      else if (backReqW <= 72 && backReqL <= 90) battingPkg = "Twin (72″ × 90″)";
      else if (backReqW <= 81 && backReqL <= 96) battingPkg = "Full (81″ × 96″)";
      else if (backReqW <= 90 && backReqL <= 108) battingPkg = "Queen (90″ × 108″)";

      const svg = `
        <svg viewBox="0 0 460 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Complete whole-quilt layers shopping blueprint">
          <rect x="125" y="12" width="210" height="175" rx="5" fill="#E8EEF7" stroke="#2C4C7E" stroke-width="1.8" stroke-dasharray="5 3"/>
          <rect x="140" y="25" width="180" height="149" fill="${borderFin > 0 ? "#2C4C7E" : "#FAF7F2"}" stroke="#1B2537" stroke-width="2"/>
          <rect x="154" y="39" width="152" height="121" fill="#FAF7F2" stroke="#B64B2B" stroke-width="2"/>
          <text x="230" y="92" text-anchor="middle" font-size="13" font-weight="700" fill="#1B2537">Finished Top: ${formatFraction(w)} &times; ${formatFraction(l)}</text>
          <text x="230" y="112" text-anchor="middle" font-size="11" fill="#B64B2B">Center: ${formatFraction(centerW)} &times; ${formatFraction(centerL)}</text>
          <text x="230" y="130" text-anchor="middle" font-size="11" fill="#2C4C7E">Backing/Batting: ${formatFraction(backReqW)} &times; ${formatFraction(backReqL)}</text>
          <text x="230" y="199" text-anchor="middle" font-size="11" font-weight="700" fill="#1B2537">Complete 5-Part Fabric Shopping List &bull; Est. Fabric Budget: ${formatUSD(estFabricDollars)}</text>
        </svg>`;

      return {
        heroLabel: `Complete Quilt Shop Fabric List (${formatFraction(w)} × ${formatFraction(l)})`,
        heroValue: `${formatYardsEighths(bgInches + featInches + borderInches + bindInches)} Top/Bind + ${formatYardsEighths(backInches)} Back`,
        heroSub: `Est. Total Fabric Cost: ${formatUSD(estFabricDollars)} | Min. Packaged Batting: ${battingPkg}`,
        metrics: [
          { key: "Background Cotton (42″ WOF)", val: formatYardsEighths(bgInches) },
          { key: "Feature / Print Cotton (42″ WOF)", val: formatYardsEighths(featInches) },
          { key: `Outer Border (${borderFin > 0 ? borderStrips + " strips" : "None"})`, val: borderFin > 0 ? formatYardsEighths(borderInches) : "0 yd" },
          { key: `Backing (${formatFraction(backWof)} WOF) + Binding`, val: `${formatYardsEighths(backInches)} + ${formatYardsEighths(bindInches)}` }
        ],
        diagramTitle: "Whole-Quilt Cutaway Blueprint (Center + Border + +8″ Backing Overhang)",
        svg,
        steps: [
          `<strong>Quilt Top Patchwork (${formatFraction(centerW)} × ${formatFraction(centerL)} center):</strong> Buy <strong>${formatYardsEighths(bgInches)}</strong> of Background cotton and <strong>${formatYardsEighths(featInches)}</strong> of Feature prints (or equivalent Fat Quarters).`,
          borderFin > 0
            ? `<strong>Outer Border (${formatFraction(borderFin)} finished):</strong> Buy <strong>${formatYardsEighths(borderInches)}</strong> and slice ${borderStrips} WOF strips at ${formatFraction(borderFin + 0.5)} wide.`
            : `<strong>Outer Border:</strong> None selected—patchwork extends full ${formatFraction(w)} × ${formatFraction(l)}.`,
          `<strong>Finishing Sandwich:</strong> Buy <strong>${formatYardsEighths(backInches)}</strong> of ${formatFraction(backWof)} backing (${backLayout}), a <strong>${battingPkg}</strong> batting (min. ${formatFraction(backReqW)} × ${formatFraction(backReqL)}), and <strong>${formatYardsEighths(bindInches)}</strong> for ${bindStrips} binding strips @ ${formatFraction(bindW)}.`
        ],
        chains: [
          { label: `Fine-Tune Seam Direction in Backing Tool →`, href: `/quilt-backing-calculator/?w=${encodeURIComponent(w)}&l=${encodeURIComponent(l)}` },
          { label: `Estimate Longarm Quilting Fee →`, href: `/quilt-pricing-cost-calculator/?w=${encodeURIComponent(w)}&l=${encodeURIComponent(l)}` }
        ],
        saveSummary: `Whole Quilt Shopping List (${formatFraction(w)}×${formatFraction(l)}): Bg ${formatYardsEighths(bgInches)}, Prints ${formatYardsEighths(featInches)}, Border ${formatYardsEighths(borderInches)}, Backing ${formatYardsEighths(backInches)} (${formatFraction(backWof)} WOF), Binding ${formatYardsEighths(bindInches)}`
      };
    }
  };

  /* ------------------------------------------------------------------------
     5. Bind Workbench UI, Presets, Print & Saved Projects Page
     ------------------------------------------------------------------------ */
  function initCalculatorWorkbench() {
    const root = document.querySelector("[data-calc-engine]");
    if (!root) return;
    const engineKey = root.getAttribute("data-calc-engine");
    const runEngine = ENGINES[engineKey];
    if (!runEngine) return;

    hydrateFromQuery();

    let latestOutput = null;

    function update() {
      latestOutput = runEngine(root);
      const heroLbl = document.getElementById("res-hero-label");
      const heroVal = document.getElementById("res-hero-value");
      const heroSub = document.getElementById("res-hero-sub");
      const metricsBox = document.getElementById("res-metrics");
      const diagTitle = document.getElementById("res-diagram-title");
      const diagSvg = document.getElementById("res-diagram-svg");
      const stepsBox = document.getElementById("res-steps");
      const chainsBox = document.getElementById("res-chains");

      if (heroLbl) heroLbl.textContent = latestOutput.heroLabel;
      if (heroVal) heroVal.textContent = latestOutput.heroValue;
      if (heroSub) heroSub.textContent = latestOutput.heroSub;
      if (metricsBox) {
        metricsBox.innerHTML = latestOutput.metrics
          .map((m) => `<div class="metric-item"><span class="metric-item__key">${m.key}</span><span class="metric-item__val">${m.val}</span></div>`)
          .join("");
      }
      if (diagTitle) diagTitle.textContent = latestOutput.diagramTitle;
      if (diagSvg) diagSvg.innerHTML = latestOutput.svg;
      if (stepsBox) {
        stepsBox.innerHTML = latestOutput.steps.map((s) => `<li>${s}</li>`).join("");
      }
      if (chainsBox && latestOutput.chains) {
        chainsBox.innerHTML = latestOutput.chains
          .map((c) => `<a href="${c.href}">${c.label}</a>`)
          .join("");
      }
    }

    // Input & Select listeners
    root.querySelectorAll("input, select").forEach((el) => {
      el.addEventListener("input", update);
      el.addEventListener("change", update);
    });

    // Quick preset chips
    root.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        root.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        try {
          const map = JSON.parse(btn.getAttribute("data-preset"));
          Object.entries(map).forEach(([id, val]) => {
            const target = document.getElementById(id);
            if (target) target.value = val;
          });
          update();
        } catch (_) {}
      });
    });

    // Palette swatch buttons on Block Studio
    root.querySelectorAll("[data-palette]").forEach((btn) => {
      btn.addEventListener("click", () => {
        root.querySelectorAll("[data-palette]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const colors = btn.getAttribute("data-palette").split(",");
        if (colors.length === 3) {
          const c1 = document.getElementById("pl-c1");
          const c2 = document.getElementById("pl-c2");
          const c3 = document.getElementById("pl-c3");
          if (c1) c1.value = colors[0];
          if (c2) c2.value = colors[1];
          if (c3) c3.value = colors[2];
          update();
        }
      });
    });

    // Save to Cutting List
    const saveBtn = document.getElementById("btn-save-project");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        if (!latestOutput) return;
        saveToCuttingList({
          title: document.querySelector("h1") ? document.querySelector("h1").textContent : "Quilt Calculation",
          url: window.location.pathname + window.location.search,
          summary: latestOutput.saveSummary
        });
      });
    }

    // Print Cutting Worksheet
    const printBtn = document.getElementById("btn-print-sheet");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    // Copy Shareable Link
    const copyBtn = document.getElementById("btn-copy-summary");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (!latestOutput) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(latestOutput.saveSummary + " — " + window.location.href);
        }
        showToast("Copied cutting summary to clipboard!");
      });
    }

    update();
  }

  function initSavedProjectsPage() {
    const container = document.getElementById("saved-list-container");
    if (!container) return;

    function render() {
      const list = getSavedList();
      if (!list.length) {
        container.innerHTML = `
          <div class="panel">
            <h2>Your Cutting List Is Empty</h2>
            <p>Open any calculator, enter your quilt dimensions, and click <strong>Save to Cutting List</strong> to keep your yardage shopping list stored privately in your browser for your next trip to the quilt shop.</p>
            <a class="btn btn--primary" href="/calculators/">Open Quilting Calculators</a>
          </div>`;
        return;
      }

      container.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;flex-wrap:wrap;gap:0.75rem;">
          <p style="margin:0;"><strong>${list.length} saved calculation(s)</strong> stored locally on this device.</p>
          <div style="display:flex;gap:0.5rem;">
            <button class="btn btn--secondary btn--sm" type="button" id="saved-print-all">Print Shopping List</button>
            <button class="btn btn--secondary btn--sm" type="button" id="saved-clear-all">Clear All</button>
          </div>
        </div>
        ${list
          .map(
            (item) => `
          <div class="saved-item-card">
            <div>
              <strong style="font-size:1.05rem;"><a href="${item.url}">${item.title}</a></strong>
              <span style="font-size:0.78rem;color:#657086;margin-left:0.5rem;">Saved ${item.savedAt}</span>
              <p style="margin:0.35rem 0 0;font-family:var(--font-mono);font-size:0.9rem;color:#1B2537;">${item.summary}</p>
            </div>
            <button class="btn btn--secondary btn--sm" type="button" data-remove-id="${item.id}">Remove</button>
          </div>`
          )
          .join("")}`;

      container.querySelectorAll("[data-remove-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-remove-id");
          const filtered = getSavedList().filter((x) => x.id !== id);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
          updateSavedBadge();
          render();
        });
      });

      const clearBtn = document.getElementById("saved-clear-all");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          localStorage.removeItem(STORAGE_KEY);
          updateSavedBadge();
          render();
        });
      }

      const printAllBtn = document.getElementById("saved-print-all");
      if (printAllBtn) {
        printAllBtn.addEventListener("click", () => window.print());
      }
    }

    render();
  }

  function initContactForm() {
    const form = document.getElementById("qmh-contact-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const subj = encodeURIComponent(document.getElementById("cf-topic").value || "Quilt Math Question");
      const msg = encodeURIComponent(document.getElementById("cf-message").value || "");
      window.location.href = `mailto:hello@quiltmathhub.com?subject=${subj}&body=${msg}`;
      showToast("Opening your email app addressed to hello@quiltmathhub.com");
    });
  }

  function initQuickFilter() {
    const input = document.getElementById("qmh-quick-search");
    if (!input) return;
    const cards = Array.from(document.querySelectorAll(".tool-card"));
    const countEl = document.getElementById("qmh-search-count");

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      let shown = 0;
      cards.forEach((card) => {
        const match = !q || card.textContent.toLowerCase().includes(q);
        card.style.display = match ? "" : "none";
        if (match) shown++;
      });
      if (countEl) {
        countEl.textContent = q ? `Showing ${shown} matching tool(s) & chart(s)` : "";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderNav();
    initCalculatorWorkbench();
    initSavedProjectsPage();
    initContactForm();
    initQuickFilter();
  });
})();
