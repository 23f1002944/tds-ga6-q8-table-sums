const { chromium } = require("playwright");

const SEEDS = [87, 88, 89, 90, 91, 92, 93, 94, 95, 96];
const URL = (seed) => `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  let total = 0;

  for (const seed of SEEDS) {
    await page.goto(URL(seed), { waitUntil: "networkidle" });
    await page.waitForSelector("table td");
    const cells = await page.$$eval("table td", (els) =>
      els.map((e) => e.textContent.trim())
    );
    const sum = cells.reduce((acc, c) => {
      const v = parseFloat(c);
      return Number.isFinite(v) ? acc + v : acc;
    }, 0);
    console.log(`Seed ${seed}: ${cells.length} cells, sum = ${sum}`);
    total += sum;
  }

  await browser.close();
  console.log(`TOTAL SUM: ${total}`);
})();
