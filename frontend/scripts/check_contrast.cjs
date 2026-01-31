const fs = require("fs");
const path = require("path");

function hexToRgb(hex) {
  if (!hex) return null;
  hex = hex.replace("#", "").trim();
  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((c) => c + c)
      .join("");
  }
  const int = parseInt(hex, 16);
  return { r: (int >> 16) & 255, g: (int >> 8) & 255, b: int & 255 };
}

function srgbToLin(v) {
  v = v / 255;
  return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function luminance(rgb) {
  const r = srgbToLin(rgb.r);
  const g = srgbToLin(rgb.g);
  const b = srgbToLin(rgb.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA, hexB) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  if (!a || !b) return null;
  const L1 = luminance(a);
  const L2 = luminance(b);
  const light = Math.max(L1, L2);
  const dark = Math.min(L1, L2);
  return (light + 0.05) / (dark + 0.05);
}

function extractVars(css, selector) {
  // Locate the selector block and extract CSS variables within it using brace matching
  const result = {};
  const idx = css.indexOf(selector);
  if (idx === -1) return result;
  const start = css.indexOf("{", idx);
  if (start === -1) return result;
  let depth = 0;
  let end = -1;
  for (let i = start; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") {
      depth--;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }
  if (end === -1) return result;
  const body = css.slice(start + 1, end);
  const varRegex = /--([a-zA-Z0-9-_]+)\s*:\s*([^;]+);/g;
  let gm;
  while ((gm = varRegex.exec(body))) {
    result[`--${gm[1].trim()}`] = gm[2].trim();
  }
  return result;
}

function normalizeColor(value) {
  if (!value) return null;
  const v = value.split("/*")[0].trim();
  if (v.startsWith("var(")) return null;
  const rgba = v.match(/rgba?\(([^)]+)\)/i);
  if (rgba) {
    const parts = rgba[1].split(",").map((p) => p.trim());
    const r = parseInt(parts[0]);
    const g = parseInt(parts[1]);
    const b = parseInt(parts[2]);
    return (
      "#" +
      ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()
    );
  }
  if (/^#([A-F0-9]{8})$/i.test(v)) {
    return `#${v.replace("#", "").slice(0, 6).toUpperCase()}`;
  }
  return v.toUpperCase();
}

function run() {
  const cssPath = path.join(__dirname, "..", "src", "index.css");
  const css = fs.readFileSync(cssPath, "utf8");

  const rootVars = extractVars(css, ":root");
  const darkVars = extractVars(css, ".dark");

  // Suggest adjusted primary color (darker) so white foreground meets 4.5:1
  const origPrimary = normalizeColor(rootVars["--primary"]);
  if (origPrimary) {
    function rgbToHsl(r, g, b) {
      r /= 255;
      g /= 255;
      b /= 255;
      const max = Math.max(r, g, b),
        min = Math.min(r, g, b);
      let h,
        s,
        l = (max + min) / 2;
      if (max === min) {
        h = s = 0;
      } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
          case r:
            h = (g - b) / d + (g < b ? 6 : 0);
            break;
          case g:
            h = (b - r) / d + 2;
            break;
          case b:
            h = (r - g) / d + 4;
            break;
        }
        h /= 6;
      }
      return [h * 360, s, l];
    }
    function hslToRgb(h, s, l) {
      h /= 360;
      let r, g, b;
      if (s === 0) r = g = b = l;
      else {
        const hue2rgb = (p, q, t) => {
          if (t < 0) t += 1;
          if (t > 1) t -= 1;
          if (t < 1 / 6) return p + (q - p) * 6 * t;
          if (t < 1 / 2) return q;
          if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
          return p;
        };
        const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        const p = 2 * l - q;
        r = hue2rgb(p, q, h + 1 / 3);
        g = hue2rgb(p, q, h);
        b = hue2rgb(p, q, h - 1 / 3);
      }
      return {
        r: Math.round(r * 255),
        g: Math.round(g * 255),
        b: Math.round(b * 255),
      };
    }

    const rgb = hexToRgb(origPrimary);
    if (rgb) {
      const [h, s, l] = rgbToHsl(rgb.r, rgb.g, rgb.b);
      let candidate = null;
      for (let dec = 0; dec <= 60; dec += 1) {
        const nl = Math.max(0, l - dec / 100);
        const c = hslToRgb(h, s, nl);
        const hex =
          "#" +
          ((1 << 24) + (c.r << 16) + (c.g << 8) + c.b)
            .toString(16)
            .slice(1)
            .toUpperCase();
        const cr = contrastRatio("#FFFFFF", hex);
        if (cr >= 4.5) {
          candidate = { hex, cr };
          break;
        }
      }
      if (candidate) {
        console.log(
          `Suggested darker primary for white text accessibility: ${candidate.hex} (white ratio ${candidate.cr.toFixed(2)})`,
        );
        console.log(
          "Recommendation: update --primary in frontend/src/index.css (both :root and .dark) or use a darker --primary-foreground for small text on primary backgrounds.",
        );
      } else {
        console.log(
          "No darker primary candidate found by simple lightness adjustment; consider switching primary-foreground to a darker color instead.",
        );
      }
    }
  }

  const pairs = [
    ["--foreground", "--background", "Body text on background"],
    ["--card-foreground", "--card", "Card text on card background"],
    ["--primary-foreground", "--primary", "Text on primary color"],
    ["--muted-foreground", "--muted", "Muted text on muted background"],
    [
      "--secondary-foreground",
      "--secondary",
      "Secondary text on secondary background",
    ],
    ["--popover-foreground", "--popover", "Popover text on popover background"],
    ["--accent-foreground", "--accent", "Accent foreground on accent bg"],
  ];

  console.log("\nContrast report for theme tokens in frontend/src/index.css\n");

  function reportFor(vars, name) {
    console.log(`--- ${name} ---`);
    for (const [fgKey, bgKey, label] of pairs) {
      const fg = normalizeColor(vars[fgKey]);
      const bg = normalizeColor(vars[bgKey]);
      if (!fg || !bg) {
        console.log(`${label}: missing value (${fgKey} ${bgKey})`);
        continue;
      }
      const ratio = contrastRatio(fg, bg);
      const passNormal = ratio >= 4.5;
      const passLarge = ratio >= 3.0;
      console.log(
        `${label}: ${fg} on ${bg} — ratio ${ratio.toFixed(2)} — normal ${passNormal ? "PASS" : "FAIL"} | large text ${passLarge ? "PASS" : "FAIL"}`,
      );
    }
    console.log("");
  }

  reportFor(rootVars, "Light theme ( :root )");
  reportFor(darkVars, "Dark theme ( .dark )");
}

run();
