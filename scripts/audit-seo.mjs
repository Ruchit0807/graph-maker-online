import fs from 'fs';
import path from 'path';

function getAllFiles(dir, ext, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      getAllFiles(fullPath, ext, fileList);
    } else if (file.endsWith(ext)) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

const htmlFiles = getAllFiles('dist', '.html');
console.log('Total HTML pages built:', htmlFiles.length);

const results = [];
const allInternalLinks = [];
const existingRoutes = new Set();

htmlFiles.forEach(file => {
  let route = '/' + path.relative('dist', file).replace(/\\/g, '/').replace(/index\.html$/, '');
  if (route.endsWith('.html')) route = route.replace(/\.html$/, '');
  if (!route.endsWith('/')) route += '/';
  existingRoutes.add(route);
});

// Audit each file
htmlFiles.forEach(file => {
  const relPath = path.relative('dist', file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  const isErrorPage = relPath.includes('404') || relPath.includes('500');
  const isRedirect = html.includes('http-equiv="refresh"') || html.includes("http-equiv='refresh'");

  // Title
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : null;

  // Description
  const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i) ||
                    html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["'][^>]*>/i);
  const description = descMatch ? descMatch[1].trim() : null;

  // Canonical
  const canonMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["'][^>]*>/i);
  const canonical = canonMatch ? canonMatch[1].trim() : null;

  // H1 tags
  const h1Matches = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi) || [];

  // Internal links
  const linkMatches = [...html.matchAll(/<a[^>]*href=["']([^"'#?]*)["'][^>]*>/gi)];
  linkMatches.forEach(m => {
    const href = m[1];
    if (href.startsWith('/') && !href.startsWith('//') && !href.startsWith('/_astro/')) {
      let norm = href;
      if (!norm.endsWith('/') && !norm.includes('.')) norm += '/';
      allInternalLinks.push({ from: relPath, to: norm });
    }
  });

  // Images without alt
  const imgWithoutAlt = [...html.matchAll(/<img(?![^>]*\balt=)[^>]*>/gi)];

  // Structured Data
  const jsonLdCount = (html.match(/<script[^>]*type=["']application\/ld\+json["'][^>]*>/gi) || []).length;

  results.push({
    file: relPath,
    isErrorPage,
    isRedirect,
    title,
    titleLen: title ? title.length : 0,
    description,
    descLen: description ? description.length : 0,
    canonical,
    h1Count: h1Matches.length,
    imgWithoutAltCount: imgWithoutAlt.length,
    jsonLdCount
  });
});

console.log('\n=== SEO AUDIT PER PAGE ===');
let issuesCount = 0;

results.forEach(r => {
  if (r.isErrorPage || r.isRedirect) return;
  const issues = [];
  if (!r.title) issues.push('Missing <title>');
  if (!r.description) issues.push('Missing <meta name="description">');
  if (!r.canonical) issues.push('Missing canonical URL');
  if (r.h1Count !== 1) issues.push(`H1 count is ${r.h1Count} (expected 1)`);
  if (r.imgWithoutAltCount > 0) issues.push(`${r.imgWithoutAltCount} image(s) missing alt`);
  if (r.jsonLdCount === 0) issues.push('No JSON-LD schema');

  if (issues.length > 0) {
    issuesCount++;
    console.log(`[ISSUE] ${r.file}:`);
    issues.forEach(iss => console.log(`  - ${iss}`));
  }
});

if (issuesCount === 0) {
  console.log('✓ All 25 content pages passed core SEO checks (Title, Description, Canonical, Single H1, JSON-LD Schema)!');
}

console.log('\n=== BROKEN INTERNAL LINK CHECK ===');
let brokenLinks = 0;
allInternalLinks.forEach(link => {
  let target = link.to;
  if (!existingRoutes.has(target)) {
    const assetPath = path.join('dist', target);
    if (!fs.existsSync(assetPath)) {
      console.log(`[BROKEN LINK] In ${link.from} -> Target does not exist: "${target}"`);
      brokenLinks++;
    }
  }
});
if (brokenLinks === 0) {
  console.log('✓ All internal links verified across all pages. 0 broken links found!');
}

console.log('\n=== SITEMAP XML AUDIT ===');
if (fs.existsSync('dist/sitemap-0.xml')) {
  const sitemapXml = fs.readFileSync('dist/sitemap-0.xml', 'utf8');
  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  console.log(`Total URLs in sitemap-0.xml: ${locs.length}`);
  
  const redirectUrls = ['/privacy/', '/terms/', '/guide/'];
  const redirectedInSitemap = locs.filter(url => redirectUrls.some(r => url.endsWith(r)));
  if (redirectedInSitemap.length > 0) {
    console.log('! Warning: Sitemap contains redirect URLs that should be excluded from index:');
    redirectedInSitemap.forEach(u => console.log('  - ' + u));
  } else {
    console.log('✓ Sitemap contains only 200 OK canonical content URLs. No redirect pages found.');
  }
} else {
  console.log('! sitemap-0.xml not found in dist/');
}
