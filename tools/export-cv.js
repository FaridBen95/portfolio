// Export the CV from the Brain (HTML source) to two PDFs, into the Brain and into public/:
//   Farid_Benabdallah_Resume_EN.pdf      no photo (remote, Europe, US)
//   Farid_Benabdallah_Resume_EN_UAE.pdf  with photo (UAE / Gulf; linked from the site)
// Usage: npm run cv   (or: node tools/export-cv.js <path-to-resume.html>)
const { chromium } = require('playwright');
const { pathToFileURL } = require('url');
const path = require('path');
const fs = require('fs');

const src = process.argv[2] || 'D:/Farid-Brain/me/cv/resume-en.html';
const versions = [
  ['Farid_Benabdallah_Resume_EN.pdf', ''],
  ['Farid_Benabdallah_Resume_EN_UAE.pdf', '#photo'],
];

(async () => {
  const browser = await chromium.launch();
  for (const [name, hash] of versions) {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(src).href + hash);
    await page.waitForLoadState('load');
    const out = path.join(path.dirname(src), name);
    await page.pdf({ path: out, format: 'A4', preferCSSPageSize: true, printBackground: true });
    fs.copyFileSync(out, path.join(__dirname, '..', 'public', name));
    console.log('Wrote', name);
    await page.close();
  }
  await browser.close();
})();
