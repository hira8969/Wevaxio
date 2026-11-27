import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { describe, it } from 'node:test';

const tokensCss = await readFile(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
const css = await readFile(new URL('../src/index.css', import.meta.url), 'utf8');
const productsPage = await readFile(new URL('../src/pages/ProductsPage.tsx', import.meta.url), 'utf8');
const homePage = await readFile(new URL('../src/pages/HomePage.tsx', import.meta.url), 'utf8');
const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8');
const siteHeader = await readFile(new URL('../src/components/layout/SiteHeader.tsx', import.meta.url), 'utf8');
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const tailwindConfig = await readFile(new URL('../tailwind.config.ts', import.meta.url), 'utf8');

describe('WEVAXIO restored original theme system', () => {
  it('supports dual dark/light theme via ThemeProvider, ThemeToggle, and .dark tokens', () => {
    assert.match(app, /ThemeProvider/);
    assert.match(app, /useTheme/);
    assert.match(html, /<html[^>]*\bdark\b/i);
    assert.match(html, /name="theme-color"\s+content="#050508"/i);
    assert.match(siteHeader, /<ThemeToggle/);
    assert.match(tokensCss, /:root\s*\{[^}]*--wvx-canvas:\s*#f8fafc/s);
    assert.match(tokensCss, /\.dark\s*\{[^}]*--wvx-canvas:\s*#050508/s);
    assert.match(tokensCss, /--wvx-accent:\s*#2563eb/);
    assert.match(tokensCss, /--wvx-accent:\s*#38bdf8/);
    assert.match(tailwindConfig, /darkMode:\s*\['class'\]/);
  });

  it('uses original Electric Blue / Space Violet actions and neutral surface product cards', () => {
    assert.match(productsPage, /className="[^"]*product-card surface-panel[^"]*"/);
    assert.match(homePage, /className="[^"]*product-card surface-panel[^"]*"/);
    assert.match(css, /\.wvx-btn-primary\s*\{[^}]*#2563eb[^}]*#7c3aed[^}]*#a855f7/s);
    assert.match(css, /\.product-card\s*\{[^}]*var\(--wvx-surface-gradient\)/s);
    assert.match(css, /\.product-card-title\s*\{[^}]*var\(--wvx-text\)/s);
    assert.match(css, /\.product-card-feature-icon\s*\{[^}]*var\(--wvx-accent\)/s);
    assert.doesNotMatch(tokensCss, /#FF6A00|#E85D04|#FF914D|#FFB77A|#F7F5F2/i);
    assert.doesNotMatch(css, /#FF6A00|#E85D04|#11100f|#fff0e3|#ffb77a/i);
  });
});
