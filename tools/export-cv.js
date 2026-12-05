// Export the CV from the Brain (HTML source) to PDF, into the Brain and into public/.
// Usage: npm run cv   (or: node tools/export-cv.js <path-to-resume.html>)
const { chromium } = require('playwright');
const { pathToFileURL } = require('url');
const path = require('path');
const fs = require('fs');

const src = process.argv[2] || 'D:/Farid-Brain/me/cv/resume-en.html';
const name = 'Farid_Benabdallah_Resume_EN.pdf';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(pathToFileURL(src).href);
  const brainPdf = path.join(path.dirname(src), name);
  await page.pdf({ path: brainPdf, format: 'A4', preferCSSPageSize: true, printBackground: true });
  await browser.close();
  fs.copyFileSync(brainPdf, path.join(__dirname, '..', 'public', name));
  console.log('Wrote', brainPdf, 'and public/' + name);
})();
