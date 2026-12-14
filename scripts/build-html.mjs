// Zero-dependency bundler: compiles all 3 books (data/) + src/ into a single 100% offline HTML file.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const css = fs.readFileSync(path.join(root, "src", "styles.css"), "utf8");
const refData = fs.readFileSync(path.join(root, "data", "reference-data.js"), "utf8");
const bookPrimer = fs.readFileSync(path.join(root, "data", "book-primer.js"), "utf8");
const bookCodex = fs.readFileSync(path.join(root, "data", "book-codex.js"), "utf8");
const bookBestiary = fs.readFileSync(path.join(root, "data", "book-bestiary.js"), "utf8");
const appJs = fs.readFileSync(path.join(root, "src", "app.js"), "utf8");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Nightingale Dungeon — Three-Volume Field Library</title>
  <style>
${css}
  </style>
</head>
<body>
  <div class="desk-bar">
    <div id="shelf-switcher" class="shelf-switcher"></div>
    <div class="desk-controls">
      <div class="search-wrap">
        <input id="quick-search" class="desk-search" type="text" placeholder="Search all volumes… (Ctrl+K)" oninput="App.doSearch()" onfocus="App.doSearch()" />
        <div id="search-results" class="search-results"></div>
      </div>
      <button id="btn-index" class="desk-btn" onclick="App.toggleIndex()">Hide Index</button>
      <button id="btn-bookmark" class="desk-btn" onclick="App.toggleBookmark()">☆ Bookmark</button>
      <button id="theme-btn" class="desk-btn" onclick="App.toggleTheme()">Candlelit</button>
      <button id="btn-update" class="desk-btn" style="display:none;" onclick="App.checkUpdate()">Update</button>
    </div>
  </div>

  <div id="bookmark-strip" class="bookmark-strip"></div>

  <div class="book-stage">
    <aside id="index-rail" class="index-rail" aria-label="Chapter Index">
      <div id="index-rail-header" class="index-rail-header"></div>
      <div id="index-rail-list" class="index-rail-list"></div>
    </aside>
    <div id="leather-cover" class="leather-cover binding-primer">
      <div class="silk-ribbon" aria-hidden="true"></div>
      <div id="book-spreads"></div>
    </div>
  </div>

  <script>
${refData}
${bookPrimer}
${bookCodex}
${bookBestiary}
${appJs}
  </script>
</body>
</html>
`;

const distDir = path.join(root, "dist");
fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(path.join(root, "nightingale_handbook.html"), html, "utf8");
fs.writeFileSync(path.join(distDir, "nightingale_handbook.html"), html, "utf8");
fs.writeFileSync(path.join(distDir, "index.html"), html, "utf8");

const sizeKb = (Buffer.byteLength(html, "utf8") / 1024).toFixed(1);
console.log(`Built 3-volume dist/nightingale_handbook.html & dist/index.html (${sizeKb} KB)`);
