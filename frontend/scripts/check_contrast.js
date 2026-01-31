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
  const regex = new RegExp(`${selector}\\s*\\{([\\s\\S]*?)\\}`, "i");
  const m = css.match(regex);
  const result = {};
  if (!m) return result;
  const body = m[1];
  const varRegex = /--([a-zA-Z0-9-_]+)\s*:\s*([^;]+);/g;
  let gm;
  while ((gm = varRegex.exec(body))) {
    result[`--${gm[1].trim()}`] = gm[2].trim();
  }
  return result;
}

function normalizeColor(value) {
  if (!value) return null;
  // strip rgba() or var() or comments
  const v = value.split("/*")[0].trim();
  if (v.startsWith("var(")) return null;
  // handle rgba(...) -> convert to hex approx by ignoring alpha if alpha=1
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
  // hex or named color
  // If 8-digit hex with alpha (e.g. #RRGGBBAA), drop the alpha
  if (/^#([A-F0-9]{8})$/i.test(v)) {
    return `#${v.replace("#", "").slice(0, 6).toUpperCase()}`;
  }
  return v.toUpperCase();
}

function run() {
  const cssPath = path.join(__dirname, "..", "src", "index.css");
  const css = fs.readFileSync(cssPath, "utf8");

  const rootVars = extractVars(css, ":root");
  const darkVars = extractVars(css, "\\.dark");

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
