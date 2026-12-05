const fs = require("fs");
const path = require("path");

const outDir = path.join(__dirname, "www");
fs.mkdirSync(outDir, { recursive: true });

const allowedExts = new Set([
  ".html", ".htm", ".css", ".js", ".json",
  ".jpg", ".jpeg", ".png", ".webp",
  ".mp3", ".wav", ".ogg"
]);

const ignoreDirs = new Set([".git", ".github", "node_modules", "android", "www"]);

function copyAssets(srcDir, destDir) {
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    if (ignoreDirs.has(entry.name)) continue;
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);

    if (entry.isDirectory()) {
      copyAssets(srcPath, destPath);
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      if (allowedExts.has(ext)) {
        fs.mkdirSync(path.dirname(destPath), { recursive: true });
        fs.copyFileSync(srcPath, destPath);
      }
    }
  }
}

copyAssets(__dirname, outDir);
console.log("Successfully prepared www/ folder with HTML, images, and audio.");
