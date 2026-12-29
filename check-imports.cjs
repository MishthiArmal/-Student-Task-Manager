const fs = require("fs");
const path = require("path");

const root = process.cwd();
const src = path.join(root, "src");

const extensions = [
  ".js", ".jsx", ".ts", ".tsx",
  ".mjs", ".cjs", ".json",
  ".css", ".scss", ".sass",
  ".svg", ".png", ".jpg",
  ".jpeg", ".webp", ".gif"
];

function getFiles(dir) {
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir, { withFileTypes: true })
    .flatMap(item => {
      const full = path.join(dir, item.name);

      if (item.isDirectory()) {
        return getFiles(full);
      }

      return [full];
    });
}

function findActualPath(candidate) {
  const parsed = path.parse(candidate);
  let current = parsed.root;
  const differences = [];

  const parts = candidate
    .slice(parsed.root.length)
    .split(path.sep)
    .filter(Boolean);

  for (const part of parts) {
    let entries;

    try {
      entries = fs.readdirSync(current);
    } catch {
      return null;
    }

    let actual = entries.find(name => name === part);

    if (!actual) {
      actual = entries.find(
        name => name.toLowerCase() === part.toLowerCase()
      );

      if (!actual) return null;

      differences.push(`${part} → ${actual}`);
    }

    current = path.join(current, actual);
  }

  try {
    if (!fs.statSync(current).isFile()) return null;
  } catch {
    return null;
  }

  return { current, differences };
}

function resolveImport(base) {
  let candidates;

  if (path.extname(base)) {
    candidates = [base];
  } else {
    candidates = [
      ...extensions.map(ext => base + ext),
      ...extensions.map(ext => path.join(base, "index" + ext))
    ];
  }

  const results = candidates
    .map(findActualPath)
    .filter(Boolean);

  return results.find(r => r.differences.length === 0)
    || results[0]
    || null;
}

const sourceFiles = getFiles(src).filter(file =>
  [".js", ".jsx", ".ts", ".tsx"].includes(path.extname(file))
);

const issues = [];

const importRegex =
  /\b(?:import|export)\s+(?:[^'";]*?\s+from\s*)?['"]([^'"]+)['"]|\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g;

for (const file of sourceFiles) {
  const content = fs.readFileSync(file, "utf8");

  for (const match of content.matchAll(importRegex)) {
    const specifier = match[1] || match[2];

    if (!specifier.startsWith("./") &&
        !specifier.startsWith("../")) {
      continue;
    }

    const line = content.slice(0, match.index).split("\n").length;
    const base = path.resolve(path.dirname(file), specifier);
    const result = resolveImport(base);

    if (!result) {
      issues.push(
        `MISSING: ${path.relative(root, file)}:${line} → ${specifier}`
      );
    } else if (result.differences.length > 0) {
      issues.push(
        `CASE MISMATCH: ${path.relative(root, file)}:${line}\n` +
        `   Import: ${specifier}\n` +
        `   Actual: ${result.differences.join(", ")}`
      );
    }
  }
}

console.log("\n========== IMPORT CHECK REPORT ==========\n");

if (issues.length === 0) {
  console.log("No relative import path issues found.");
} else {
  issues.forEach((issue, index) => {
    console.log(`${index + 1}. ${issue}\n`);
  });
}

console.log("==========================================");