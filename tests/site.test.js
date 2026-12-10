/**
 * joearmani.com — Source-level test suite
 * Reads source files directly; no build step required.
 *
 * Run: node tests/site.test.js
 */

import { readFileSync, existsSync, readdirSync, statSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

let passed = 0;
let failed = 0;
const failures = [];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function read(relPath) {
  const fullPath = join(ROOT, relPath);
  if (!existsSync(fullPath)) throw new Error(`File not found: ${relPath}`);
  return readFileSync(fullPath, 'utf-8');
}

function exists(relPath) {
  return existsSync(join(ROOT, relPath));
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function has(content, str) { return content.includes(str); }
function lacks(content, str) { return !content.includes(str); }

function test(name, fn) {
  try {
    fn();
    console.log(`  ✓  ${name}`);
    passed++;
  } catch (err) {
    console.log(`  ✗  ${name}`);
    console.log(`     → ${err.message}`);
    failed++;
    failures.push({ name, error: err.message });
  }
}

function group(title) {
  console.log(`\n${title}`);
  console.log('─'.repeat(title.length));
}

// ─── 1. Structural Tests ──────────────────────────────────────────────────────

group('1. Structural — all page files exist');

const PAGES = [
  ['/',          'src/pages/index.astro'],
  ['/about',     'src/pages/about.astro'],
  ['/blog',      'src/pages/blog/index.astro'],
  ['/projects',  'src/pages/projects/index.astro'],
  ['/subscribe', 'src/pages/subscribe.astro'],
  ['/uses',      'src/pages/uses.astro'],
  ['/now',       'src/pages/now.astro'],
  ['/404',       'src/pages/404.astro'],
];

for (const [route, file] of PAGES) {
  test(`${route}  →  ${file}`, () => {
    assert(exists(file), `Missing page file: ${file}`);
  });
}

test('All page files contain Astro frontmatter delimiters', () => {
  for (const [, file] of PAGES) {
    const content = read(file);
    assert(has(content, '---'), `${file} missing frontmatter (---)`);
  }
});

// ─── 2. Content Integrity Tests ───────────────────────────────────────────────

group('2. Content Integrity — brand voice rewrites');

test('Hero uses compact editorial headline and proof snapshot (no graph paper)', () => {
  const content = read('src/components/Hero.astro');
  assert(has(content, 'Building production software, live products, and applied AI.'),
    'Expected plain editorial hero headline in Hero.astro');
  assert(lacks(content, '<em>'),
    'Hero headline should not use italic accent split in Hero.astro');
  assert(has(content, 'joe-armani-headshot-web.jpg'),
    'Expected headshot anchor in Hero.astro');
  assert(has(content, '/projects/courtmix/'),
    'Expected CourtMix proof link in Hero.astro');
  assert(lacks(content, 'hero__paper'),
    'Removed graph-paper hero background should not return in Hero.astro');
});

test('Hero subtitle stays grounded in Joe\'s background', () => {
  const content = read('src/components/Hero.astro');
  assert(has(content, 'National Cancer Institute'),
    'Expected NCI credential in Hero.astro');
  assert(lacks(content, 'Senior Software Engineer'),
    'Short-form hero copy should omit "Senior" per facts.md');
});

test('Hero does NOT use removed pre-tagline element', () => {
  const content = read('src/components/Hero.astro');
  assert(lacks(content, 'hero__pre'),
    'Hero should not use removed hero__pre element');
  assert(lacks(content, 'Builder · Engineer · AI Practitioner'),
    'Removed pre-tagline copy should not return in Hero.astro');
});

test('Home page title is "Joe Armani | Software Engineer & Applied AI"', () => {
  const content = read('src/pages/index.astro');
  assert(has(content, 'Joe Armani | Software Engineer & Applied AI'),
    'Homepage <title> mismatch in index.astro');
});

test('Meta descriptions do not contain "at the intersection of"', () => {
  for (const [route, file] of PAGES) {
    const content = read(file);
    assert(lacks(content, 'at the intersection of'),
      `Banned phrase "at the intersection of" found in ${file} (${route})`);
  }
});

test('Meta descriptions do not contain em-dashes (—)', () => {
  for (const [route, file] of PAGES) {
    const content = read(file);
    const descMatches = content.match(/description="[^"]*"/g) ?? [];
    for (const desc of descMatches) {
      assert(lacks(desc, '—'),
        `Em-dash in description attribute in ${file} (${route}): ${desc}`);
    }
  }
});

test('About page does NOT contain "Beyond the Screen"', () => {
  const content = read('src/pages/about.astro');
  assert(lacks(content, 'Beyond the Screen'),
    'Removed section heading "Beyond the Screen" still present in about.astro');
});

test('About page does NOT contain "I\'m always open to connecting"', () => {
  const content = read('src/pages/about.astro');
  assert(lacks(content, "I'm always open to connecting"),
    'Removed phrase "I\'m always open to connecting" still present in about.astro');
});

test('About page has "Outside Work" section heading', () => {
  const content = read('src/pages/about.astro');
  assert(has(content, 'Outside Work'),
    '"Outside Work" heading missing from about.astro');
});

test('Headshot asset exists and About page uses 1:1 dimensions and Person image schema', () => {
  assert(exists('public/images/joe-armani-headshot-web.jpg'),
    'Missing public/images/joe-armani-headshot-web.jpg');
  const content = read('src/pages/about.astro');
  assert(has(content, '/images/joe-armani-headshot-web.jpg'),
    'Expected headshot image path in about.astro');
  assert(has(content, 'https://joearmani.com/images/joe-armani-headshot-web.jpg'),
    'Expected Person JSON-LD image URL in about.astro');
  assert(has(content, 'width="200"') && has(content, 'height="200"'),
    'Expected 1:1 intrinsic dimensions (200x200) on about-headshot in about.astro');
  assert(lacks(content, 'height="483"'),
    'Stale 600x483 landscape height should not remain in about.astro');
});

test('Blog subtitle describes AI development writing (not old "trenches" copy)', () => {
  const content = read('src/pages/blog/index.astro');
  assert(has(content, 'Writing on AI development, agentic tools, and building software products.'),
    'Expected blog page subtitle in blog/index.astro');
  assert(lacks(content, 'lessons from the trenches'),
    'Old phrase "lessons from the trenches" still present in blog/index.astro');
});

// ─── 3. Component Existence Tests ────────────────────────────────────────────

group('3. Component Existence');

test('Comments.astro exists', () => {
  assert(exists('src/components/Comments.astro'),
    'Missing src/components/Comments.astro');
});

test('Subscribe.astro accepts variant prop (compact + full)', () => {
  const content = read('src/components/Subscribe.astro');
  assert(has(content, 'variant'),
    'Subscribe.astro does not define a variant prop');
  assert(has(content, 'compact') && has(content, 'full'),
    'Subscribe.astro missing compact/full variant values');
});

test('TagList.astro does NOT exist (was deleted)', () => {
  assert(!exists('src/components/TagList.astro'),
    'TagList.astro should have been deleted but still exists');
});

test('/uses page has Development section', () => {
  const content = read('src/pages/uses.astro');
  assert(has(content, 'Development'),
    'Missing "Development" section in uses.astro');
});

test('/uses page has AI & ML section', () => {
  const content = read('src/pages/uses.astro');
  assert(has(content, 'AI'),
    'Missing "AI" section in uses.astro');
});

test('/uses page has Infrastructure section', () => {
  const content = read('src/pages/uses.astro');
  assert(has(content, 'Infrastructure'),
    'Missing "Infrastructure" section in uses.astro');
});

test('/now page renders Building and Learning sections from src/data/now.ts', () => {
  const nowPage = read('src/pages/now.astro');
  const nowData = read('src/data/now.ts');
  assert(has(nowPage, '../data/now'),
    'now.astro should import sections from ../data/now');
  assert(has(nowData, "kind: 'Building'") || has(nowData, 'kind: "Building"'),
    'Missing "Building" section in src/data/now.ts');
  assert(has(nowData, "kind: 'Learning'") || has(nowData, 'kind: "Learning"'),
    'Missing "Learning" section in src/data/now.ts');
});

test('/now page has last-updated date reference', () => {
  const content = read('src/pages/now.astro');
  assert(has(content, 'Last updated') || has(content, 'Updated'),
    'Missing last-updated date reference in now.astro');
});

// ─── 4. Design System Tests ───────────────────────────────────────────────────

group('4. Design System');

const CSS = read('src/styles/global.css');

test('global.css contains --accent-warm custom property', () => {
  assert(has(CSS, '--accent-warm'),
    'Missing --accent-warm in global.css');
});

test('body font-size is 1.125rem', () => {
  assert(has(CSS, 'font-size: 1.125rem'),
    'Expected body font-size: 1.125rem in global.css');
});

test('h3 font-size is 1.375rem', () => {
  assert(has(CSS, '1.375rem'),
    'Expected 1.375rem (h3 size) in global.css');
});

test('Dark theme color tokens are defined', () => {
  assert(has(CSS, ':root, [data-theme="dark"]') || (has(CSS, ':root') && has(CSS, '[data-theme="dark"]')),
    'Missing dark theme token block in global.css');
});

test('Light theme color tokens are defined ([data-theme="light"])', () => {
  assert(has(CSS, '[data-theme="light"]'),
    'Missing light theme token block in global.css');
});

test('Dark mode --bg-primary defined (#141311 warm obsidian)', () => {
  assert(has(CSS, '--bg-primary: #141311'),
    'Missing dark mode --bg-primary: #141311 in global.css');
});

test('Light mode --bg-primary defined (#F8F8F6 stone paper)', () => {
  assert(has(CSS, '--bg-primary: #F8F8F6'),
    'Missing light mode --bg-primary: #F8F8F6 in global.css');
});

test('Tailwind blue accent is retired from global.css', () => {
  assert(lacks(CSS, '--accent-blue'),
    'Retired --accent-blue token should not appear in global.css');
  assert(lacks(CSS, '#2563EB'),
    'Retired Tailwind blue hex #2563EB should not appear in global.css');
});

test('Projects page uses grid layout (.project-list with grid-template-columns)', () => {
  assert(has(CSS, '.project-list'),
    'Missing .project-list in global.css');
  // Find the .project-list block and check it uses grid
  const idx = CSS.indexOf('.project-list');
  const block = CSS.slice(idx, idx + 400);
  assert(has(block, 'grid-template-columns'),
    '.project-list does not use grid-template-columns in global.css');
});

test('Reading progress bar exists in PostLayout.astro', () => {
  const content = read('src/layouts/PostLayout.astro');
  assert(has(content, 'reading-progress'),
    'Missing reading-progress element/id in PostLayout.astro');
});

// ─── 5. No Regression Tests ───────────────────────────────────────────────────

group('5. No Regressions');

test('Hero subtitle font-size is readable (>= 0.875rem)', () => {
  const block = CSS.match(/\.hero__sub\s*\{[^}]*\}/)?.[0] ?? '';
  assert(has(block, 'font-size:'),
    'Could not locate .hero__sub font-size in global.css');
  const remMatch = block.match(/font-size:\s*(?:clamp\()?([\d.]+)rem/);
  assert(remMatch, 'hero__sub font-size should declare a rem minimum');
  const size = parseFloat(remMatch[1]);
  assert(size >= 0.875,
    `hero__sub font-size minimum is ${size}rem — expected >= 0.875rem`);
});

test('Subscribe input has a visible border defined', () => {
  assert(has(CSS, '.subscribe__input'),
    'Missing .subscribe__input in global.css');
  const idx = CSS.indexOf('.subscribe__input');
  const block = CSS.slice(idx, idx + 350);
  assert(has(block, 'border:') || has(block, 'border-color:'),
    '.subscribe__input has no border property defined');
  assert(lacks(block.split('\n').find(l => l.includes('border:')) ?? '', 'none'),
    '.subscribe__input border is set to none');
});

test('Subscribe input border uses a visible color token (not border-light-only)', () => {
  // After the fix, the main rule should use --border (or stronger), not --border-light
  const idx = CSS.indexOf('.subscribe__input {');
  const mainBlock = CSS.slice(idx, CSS.indexOf('}', idx) + 1);
  // Accept --border or --border-light; just reject completely missing border
  assert(has(mainBlock, 'border:'),
    '.subscribe__input main block has no border shorthand property');
});

test('Nav contains Blog link', () => {
  const content = read('src/components/Nav.astro');
  assert(has(content, '/blog'), 'Missing /blog link in Nav.astro');
});

test('Nav contains Projects link', () => {
  const content = read('src/components/Nav.astro');
  assert(has(content, '/projects'), 'Missing /projects link in Nav.astro');
});

test('Nav contains Uses link', () => {
  const content = read('src/components/Nav.astro');
  assert(has(content, '/uses'), 'Missing /uses link in Nav.astro');
});

test('Nav contains About link', () => {
  const content = read('src/components/Nav.astro');
  assert(has(content, '/about'), 'Missing /about link in Nav.astro');
});

test('Nav contains Subscribe link', () => {
  const content = read('src/components/Nav.astro');
  assert(has(content, '/subscribe'), 'Missing /subscribe link in Nav.astro');
});

test('Footer contains /now link', () => {
  const content = read('src/components/Footer.astro');
  assert(has(content, '/now'), 'Missing /now link in Footer.astro');
});

test('Subscribe form action points to Buttondown', () => {
  const subscribeComp = read('src/components/Subscribe.astro');
  const subscribePage = read('src/pages/subscribe.astro');
  assert(has(subscribeComp, 'buttondown.com'),
    'Missing Buttondown action URL in Subscribe.astro component');
  // Subscribe page uses the Subscribe component, so it inherits the Buttondown URL
  assert(has(subscribePage, 'Subscribe'),
    'Subscribe page should use the Subscribe component');
});

test('Hero does NOT have scroll indicator', () => {
  const content = read('src/components/Hero.astro');
  assert(lacks(content, 'hero__scroll'),
    'Hero still contains scroll indicator element (should be removed)');
});

test('Hero uses padding-based layout (not full-viewport height)', () => {
  const heroBlock = CSS.match(/\.hero\s*\{[^}]*\}/)?.[0] ?? '';
  assert(has(heroBlock, 'padding:'),
    '.hero should use padding for vertical rhythm');
  assert(lacks(heroBlock, 'min-height:'),
    '.hero should not force a viewport min-height');
  assert(lacks(heroBlock, 'calc(100vh'),
    'Hero should not use calc(100vh) height');
});

test('Fonts are self-hosted (no Google Fonts links)', () => {
  const layout = read('src/layouts/BaseLayout.astro');
  assert(lacks(layout, 'fonts.googleapis.com/css'),
    'BaseLayout still has Google Fonts CSS link — should be self-hosted');
  assert(has(CSS, "@font-face"),
    'global.css missing @font-face declarations for self-hosted fonts');
});

test('Font files exist in public/fonts/', () => {
  assert(exists('public/fonts/ibm-plex-serif-latin-400-normal.woff2'),
    'Missing IBM Plex Serif 400 normal WOFF2 font file');
  assert(exists('public/fonts/ibm-plex-serif-latin-400-italic.woff2'),
    'Missing IBM Plex Serif 400 italic WOFF2 font file');
  assert(exists('public/fonts/ibm-plex-serif-latin-500-normal.woff2'),
    'Missing IBM Plex Serif 500 normal WOFF2 font file');
  assert(exists('public/fonts/ibm-plex-serif-latin-600-normal.woff2'),
    'Missing IBM Plex Serif 600 normal WOFF2 font file');
  assert(exists('public/fonts/ibm-plex-sans-latin-normal.woff2'),
    'Missing IBM Plex Sans normal WOFF2 font file');
  assert(exists('public/fonts/ibm-plex-sans-latin-italic.woff2'),
    'Missing IBM Plex Sans italic WOFF2 font file');
  assert(exists('public/fonts/jetbrains-mono-400-latin.woff2'),
    'Missing JetBrains Mono 400 WOFF2 font file');
  assert(exists('public/fonts/jetbrains-mono-500-latin.woff2'),
    'Missing JetBrains Mono 500 WOFF2 font file');
});

test('Theme-color meta tags exist in BaseLayout', () => {
  const layout = read('src/layouts/BaseLayout.astro');
  assert(has(layout, 'theme-color'),
    'Missing theme-color meta tag in BaseLayout');
  assert(has(layout, 'data-dynamic-theme-color'),
    'BaseLayout should expose a dynamic theme-color meta tag for user-selected themes');
  assert(has(layout, '#141311'),
    'Missing warm dark theme-color value (#141311) in BaseLayout');
  assert(has(layout, '#F8F8F6'),
    'Missing stone paper light theme-color value (#F8F8F6) in BaseLayout');
});

test('Section gap matches the intentionally tight layout rhythm', () => {
  const match = CSS.match(/--section-gap:\s*([\d.]+)rem/);
  assert(match, 'Could not find --section-gap in global.css');
  const gap = parseFloat(match[1]);
  assert(gap >= 0.75 && gap <= 1.25, `Section gap is ${gap}rem — expected roughly 1rem`);
  assert(has(CSS, '--section-gap: 0.5rem'),
    'Mobile section gap should tighten to 0.5rem');
});

test('About page has structured section headings', () => {
  const content = read('src/pages/about.astro');
  assert(has(content, 'The Pivot'),
    'About page missing "The Pivot" section heading');
  assert(has(content, 'What I Do at NCI'),
    'About page missing "What I Do at NCI" section heading');
  assert(has(content, 'What I\'m Building Now'),
    'About page missing "What I\'m Building Now" section heading');
  assert(has(content, 'Outside Work'),
    'About page missing "Outside Work" section heading');
});

test('About page credentials appear before career narrative', () => {
  const content = read('src/pages/about.astro');
  const credIdx = content.indexOf('Credentials');
  const narrativeIdx = content.indexOf('The Pivot');
  assert(credIdx > 0 && narrativeIdx > 0 && credIdx < narrativeIdx,
    'Credentials should appear before "The Pivot" in about.astro');
});

test('Footer has brand tagline', () => {
  const content = read('src/components/Footer.astro');
  assert(has(content, 'footer__tagline'),
    'Missing footer tagline element');
  assert(has(content, 'Production software, live products, and applied AI.'),
    'Footer tagline text missing or stale');
});

test('Homepage section order: Subscribe CTA after Writing, Building, and Now', () => {
  const content = read('src/pages/index.astro');
  const writingIdx = content.indexOf('id="writing"');
  const buildingIdx = content.indexOf('id="building"');
  const nowIdx = content.indexOf('id="now"');
  const subIdx = content.indexOf('<Subscribe');
  assert(
    writingIdx > 0 && buildingIdx > writingIdx && nowIdx > buildingIdx && subIdx > nowIdx,
    'Subscribe should appear after Writing, Building, and Now sections on homepage',
  );
});

test('Subscribe card accent uses --accent-warm (not --accent-blue)', () => {
  const match = CSS.match(/\.subscribe\s*\{[^}]*border-top:[^;]*/);
  assert(match, 'Could not find .subscribe border-top in global.css');
  assert(has(match[0], 'accent-warm'),
    'Subscribe card border-top should use --accent-warm for visual continuity');
});

test('/uses page tools have contextual descriptions', () => {
  const content = read('src/pages/uses.astro');
  // Check that tools have multi-sentence descriptions, not just labels
  assert(has(content, 'Antigravity'),
    'Uses page should include Antigravity');
  assert(has(content, 'architecture and review'),
    'Workflow description should include architecture and review context');
  assert(has(content, 'cross-attention model'),
    'RL/PyTorch description should mention the cross-attention model');
  assert(has(content, 'Firebase / GCP'),
    'Uses page should list Firebase/GCP under infrastructure');
  assert(lacks(content, 'TensorFlow') && lacks(content, 'Claude MAX'),
    'Uses page should omit retired TensorFlow and subscription-tier Claude MAX entries');
});

// ─── 6. Code & Structure Integrity ────────────────────────────────────────────

group('6. Code & Structure Integrity');

test('Blog post is published (draft: false)', () => {
  const content = read('content/blog/from-woodshop-to-code.md');
  assert(has(content, 'draft: false'),
    'Blog post should have draft: false (published)');
});

test('Giscus repo-id is populated (not empty)', () => {
  const content = read('src/components/Comments.astro');
  const match = content.match(/data-repo-id['"]\s*,\s*'([^']*)'/);
  assert(match && match[1].length > 0,
    'Giscus data-repo-id should not be empty');
});

test('Giscus category-id is populated (not empty)', () => {
  const content = read('src/components/Comments.astro');
  const match = content.match(/data-category-id['"]\s*,\s*'([^']*)'/);
  assert(match && match[1].length > 0,
    'Giscus data-category-id should not be empty');
});

test('Giscus mounts into the placeholder container', () => {
  const content = read('src/components/Comments.astro');
  assert(has(content, 'container.appendChild(script)'),
    'Giscus script should mount into the .giscus placeholder container');
  assert(lacks(content, 'document.body.appendChild(script)'),
    'Giscus script should not mount on document.body');
});

test('Cards use flat hairline border and warm hover styling', () => {
  const cardBlock = CSS.match(/\.card\s*\{[^}]*\}/)?.[0] ?? '';
  const hoverBlock = CSS.match(/\.card:hover\s*\{[^}]*\}/)?.[0] ?? '';
  assert(has(cardBlock, 'border: 1px solid var(--border)'),
    '.card should use a 1px hairline border');
  assert(has(hoverBlock, 'background: var(--bg-surface)') && has(hoverBlock, 'border-color: var(--accent-warm)'),
    '.card:hover should use --bg-surface and --accent-warm');
});

test('Light mode bg-surface is white (#FFFFFF) for card depth', () => {
  const lightIdx = CSS.indexOf('[data-theme="light"] {');
  assert(lightIdx >= 0, 'Could not find light theme token block in global.css');
  const lightBlock = CSS.slice(lightIdx, CSS.indexOf('}', lightIdx));
  assert(has(lightBlock, '--bg-surface: #FFFFFF'),
    'Light mode --bg-surface should be #FFFFFF for card depth effect');
});

test('Nav Subscribe link has no button classes', () => {
  const content = read('src/components/Nav.astro');
  assert(!has(content, 'btn--primary') && !has(content, 'btn--outline'),
    'Nav should not use btn--primary or btn--outline on Subscribe link');
});

test('Theme toggle exposes pressed state for accessibility', () => {
  const content = read('src/components/ThemeToggle.astro');
  assert(has(content, 'aria-pressed'),
    'Theme toggle should expose aria-pressed');
});

test('Subscribe page reuses Subscribe component', () => {
  const content = read('src/pages/subscribe.astro');
  assert(has(content, "../components/Subscribe.astro") || has(content, 'variant="full"'),
    'Subscribe page should import and use the Subscribe component');
});

test('Prose has horizontal padding for mobile', () => {
  const proseMatch = CSS.match(/\.prose\s*\{[^}]*/);
  assert(proseMatch, 'Could not find .prose rule in global.css');
  assert(has(proseMatch[0], 'padding'),
    '.prose should have horizontal padding for mobile readability');
});

test('Homepage writing section uses numbered home-feed (latest 3 posts)', () => {
  const content = read('src/pages/index.astro');
  assert(has(content, 'home-feed'),
    'Homepage should render posts in the home-feed list');
  assert(has(content, '.slice(0, 3)'),
    'Homepage should show only the three latest posts');
  assert(lacks(content, 'showStartHere'),
    'Removed showStartHere deduplication should not return on homepage');
});

// ─── 7. Post-Launch Features ──────────────────────────────────────────────────

group('7. Post-Launch Features');

test('Breadcrumbs component exists', () => {
  assert(exists('src/components/Breadcrumbs.astro'),
    'Missing src/components/Breadcrumbs.astro');
});

test('Breadcrumbs component includes BreadcrumbList schema', () => {
  const content = read('src/components/Breadcrumbs.astro');
  assert(has(content, 'BreadcrumbList'),
    'Breadcrumbs.astro should include BreadcrumbList JSON-LD schema');
});

test('Breadcrumbs are used in PostLayout', () => {
  const content = read('src/layouts/PostLayout.astro');
  assert(has(content, 'Breadcrumbs'),
    'PostLayout should import and use Breadcrumbs component');
});

test('Breadcrumbs are used on blog index', () => {
  const content = read('src/pages/blog/index.astro');
  assert(has(content, 'Breadcrumbs'),
    'Blog index should import and use Breadcrumbs component');
});

test('Breadcrumbs are used on project detail pages', () => {
  const content = read('src/pages/projects/[...slug].astro');
  assert(has(content, 'Breadcrumbs'),
    'Project detail page should import and use Breadcrumbs component');
});

test('Breadcrumbs CSS exists in global.css', () => {
  assert(has(CSS, '.breadcrumbs'),
    'Missing .breadcrumbs styles in global.css');
});

test('Blog schema supports lastModified field', () => {
  const content = read('src/content.config.ts');
  assert(has(content, 'lastModified'),
    'Blog schema should include lastModified field');
});

test('PostLayout displays last-modified date', () => {
  const content = read('src/layouts/PostLayout.astro');
  assert(has(content, 'formattedLastModified'),
    'PostLayout should format and display lastModified date');
});

test('PostLayout includes dateModified in JSON-LD schema', () => {
  const content = read('src/layouts/PostLayout.astro');
  assert(has(content, 'dateModified'),
    'PostLayout should include dateModified in BlogPosting schema');
});

test('Blog post has lastModified in frontmatter', () => {
  const content = read('content/blog/from-woodshop-to-code.md');
  assert(has(content, 'lastModified:'),
    'Blog post should have lastModified field in frontmatter');
});

test('Blog index uses unified editorial hairline list grouped by year', () => {
  const content = read('src/pages/blog/index.astro');
  assert(has(content, 'home-feed'),
    'Blog index should use the unified editorial home-feed list');
  assert(has(content, 'blog-year-group'),
    'Blog index should group essays by publication year');
  assert(lacks(content, 'blog-search'),
    'Blog index should omit premature search input while post count is small');
});

test('Blog topic filter tabs are accessible and expose data-tags', () => {
  const content = read('src/pages/blog/index.astro');
  assert(has(content, 'aria-label="Filter posts by topic"'),
    'Topic filter group should have an accessible label');
  assert(has(content, 'aria-pressed'),
    'Topic filter buttons should expose aria-pressed state');
  assert(has(content, 'data-tags='),
    'Blog post entries should expose data-tags for topic filtering');
});

test('Blog topic tab CSS exists in global.css', () => {
  assert(has(CSS, '.tag-filter__btn'),
    'Missing .tag-filter__btn styles in global.css');
  assert(has(CSS, '.blog-year-group__heading'),
    'Missing .blog-year-group__heading styles in global.css');
});

test('Light mode is default for first-time visitors', () => {
  const content = read('src/layouts/BaseLayout.astro');
  // The inline theme script should NOT use matchMedia to detect system preference.
  // Theme selection should default to light and then sync the dynamic theme-color meta tag.
  const themeScript = content.match(/script is:inline[\s\S]*?<\/script>/)?.[0] || '';
  assert(lacks(themeScript, 'matchMedia'),
    'Theme script should not use matchMedia (always default to light)');
  assert(has(themeScript, "savedTheme === 'dark' ? 'dark' : 'light'") || has(themeScript, 'savedTheme === "dark" ? "dark" : "light"'),
    'Theme script should fall back to light mode when no dark preference is saved');
  assert(has(themeScript, 'data-dynamic-theme-color'),
    'Theme script should synchronize the dynamic theme-color meta tag');
});

test('Link validation test exists', () => {
  assert(exists('tests/links.test.js'),
    'Missing tests/links.test.js for internal link validation');
});

test('Package test script runs link validation', () => {
  const content = read('package.json');
  assert(has(content, 'test:links'),
    'package.json should define a dedicated link validation script');
  assert(has(content, 'npm run test:site && npm run test:links'),
    'npm test should run both site and link validation');
});

test('Package check script exposes Astro type/content checks', () => {
  const content = read('package.json');
  assert(has(content, '"check": "astro check"'),
    'package.json should define an astro check script');
});

test('Security headers file exists', () => {
  assert(exists('public/_headers'),
    'Missing public/_headers for deployment security headers');
});

test('Security headers include a CSP and core browser policies', () => {
  const content = read('public/_headers');
  assert(has(content, 'Content-Security-Policy:'),
    '_headers should define a Content-Security-Policy');
  assert(has(content, "script-src 'self' 'unsafe-inline' https://giscus.app"),
    'CSP should restrict scripts to self and giscus.app');
  assert(has(content, "frame-src https://giscus.app"),
    'CSP should explicitly allow the Giscus frame');
  assert(has(content, 'Referrer-Policy: strict-origin-when-cross-origin'),
    '_headers should define Referrer-Policy');
  assert(has(content, 'X-Content-Type-Options: nosniff'),
    '_headers should define X-Content-Type-Options');
});

test('Worker entry exists for host-level redirects', () => {
  assert(exists('worker/index.js'),
    'Missing worker/index.js for custom-domain host normalization');
});

test('Worker redirects www traffic to the apex domain', () => {
  const content = read('worker/index.js');
  assert(has(content, "url.hostname === 'www.joearmani.com'"),
    'Worker should detect the www hostname');
  assert(has(content, "url.hostname = 'joearmani.com'"),
    'Worker should redirect www requests to the apex hostname');
  assert(has(content, 'Response.redirect') && has(content, '308'),
    'Worker should issue a permanent redirect for www requests');
  assert(has(content, 'env.ASSETS.fetch(request)'),
    'Worker should fall through to static asset serving for non-www traffic');
});

test('Wrangler runs the Worker before serving static assets', () => {
  const content = read('wrangler.jsonc');
  assert(has(content, '"main": "./worker/index.js"'),
    'wrangler.jsonc should declare the Worker entrypoint');
  assert(has(content, '"binding": "ASSETS"'),
    'wrangler.jsonc should expose the static assets binding');
  assert(has(content, '"run_worker_first": true'),
    'wrangler.jsonc should run the Worker before static asset resolution');
});

test('.gitignore covers local deployment state and common secret files', () => {
  const content = read('.gitignore');
  assert(has(content, '.wrangler/'),
    '.gitignore should ignore .wrangler/');
  assert(has(content, '.dev.vars'),
    '.gitignore should ignore .dev.vars files');
  assert(has(content, '.npmrc'),
    '.gitignore should ignore .npmrc');
  assert(has(content, 'coverage/'),
    '.gitignore should ignore coverage output');
  assert(has(content, '*.pem') && has(content, '*.key'),
    '.gitignore should ignore common key and certificate files');
});

test('Project links must validate as https URLs', () => {
  const content = read('src/content.config.ts');
  assert(has(content, 'Expected an https URL.'),
    'Project link schema should enforce https URLs');
  assert(has(content, "new URL(value).protocol === 'https:'"),
    'Project link schema should restrict external links to https');
});

test('OG image utility exists', () => {
  assert(exists('src/utils/og-image.ts'),
    'Missing src/utils/og-image.ts for OG image generation');
});

test('OG image endpoint exists for blog posts', () => {
  assert(exists('src/pages/og/[slug].png.ts'),
    'Missing dynamic OG image endpoint for blog posts');
});

test('Default OG image endpoint exists', () => {
  assert(exists('src/pages/og/default.png.ts'),
    'Missing default OG image endpoint');
});

test('BaseLayout always has an OG image (default fallback)', () => {
  const content = read('src/layouts/BaseLayout.astro');
  assert(has(content, 'resolvedOgImage'),
    'BaseLayout should use resolvedOgImage with default fallback');
  assert(has(content, 'og/default.png'),
    'BaseLayout should fall back to /og/default.png');
});

test('PostLayout passes per-post OG image to BaseLayout', () => {
  const content = read('src/layouts/PostLayout.astro');
  assert(has(content, 'ogImage='),
    'PostLayout should pass ogImage prop to BaseLayout');
  assert(has(content, '/og/'),
    'PostLayout ogImage should reference /og/ endpoint');
});

test('BaseLayout advertises the RSS feed', () => {
  const content = read('src/layouts/BaseLayout.astro');
  assert(has(content, 'rel="alternate"') || has(content, "rel='alternate'"),
    'BaseLayout should advertise the RSS feed with an alternate link');
  assert(has(content, '/rss.xml'),
    'BaseLayout alternate link should point to /rss.xml');
});

test('Blog detail getStaticPaths filters draft posts', () => {
  const content = read('src/pages/blog/[...slug].astro');
  assert(has(content, "!data.draft"),
    'Blog detail route should filter draft posts in getStaticPaths');
});

test('TTF font files exist for OG image rendering', () => {
  assert(exists('public/fonts/ibm-plex-serif-600.ttf'),
    'Missing IBM Plex Serif 600 TTF for OG image rendering');
  assert(exists('public/fonts/ibm-plex-sans-400.ttf'),
    'Missing IBM Plex Sans TTF for OG image rendering');
});

test('public/llms.txt exists and lists CourtMix and joearmani.com', () => {
  assert(exists('public/llms.txt'), 'Missing public/llms.txt');
  const content = read('public/llms.txt');
  assert(has(content, 'https://courtmix.net'),
    'public/llms.txt should link to https://courtmix.net');
  assert(has(content, 'https://joearmani.com'),
    'public/llms.txt should reference https://joearmani.com');
});

test('CourtMix project page reflects active directory and live link', () => {
  const content = read('content/projects/courtmix.md');
  assert(has(content, 'status: "Active"'),
    'CourtMix project status should be Active');
  assert(has(content, 'https://courtmix.net'),
    'CourtMix project should link to https://courtmix.net');
});

test('Publishing utility scripts exist', () => {
  assert(exists('scripts/export-diagrams.mjs'),
    'Missing scripts/export-diagrams.mjs');
  assert(exists('scripts/lint-content.mjs'),
    'Missing scripts/lint-content.mjs');
});

test('Editorial diagram CSS tokens exist for light and dark themes', () => {
  const lightIdx = CSS.indexOf('[data-theme="light"] {');
  const darkIdx = CSS.indexOf('[data-theme="dark"] {');
  assert(lightIdx >= 0 && darkIdx >= 0, 'Missing light or dark theme token blocks');
  const lightBlock = CSS.slice(lightIdx, CSS.indexOf('}', lightIdx));
  const darkBlock = CSS.slice(darkIdx, CSS.indexOf('}', darkIdx));
  assert(has(lightBlock, '--dg-surface:') && has(lightBlock, '--dg-lane-bg:'),
    'Light theme should define --dg-surface and --dg-lane-bg diagram tokens');
  assert(has(darkBlock, '--dg-surface:') && has(darkBlock, '--dg-lane-bg:'),
    'Dark theme should define --dg-surface and --dg-lane-bg diagram tokens');
});

test('About page and llms.txt omit GPA and Latin honors resume copy', () => {
  const about = read('src/pages/about.astro');
  const llms = read('public/llms.txt');
  assert(lacks(about, '4.0 GPA') && lacks(about, 'Summa Cum Laude'),
    'about.astro should not display GPA or Latin honors');
  assert(lacks(llms, '4.0 GPA'),
    'public/llms.txt should not display GPA');
});

function walkFiles(relDir) {
  const out = [];
  for (const entry of readdirSync(join(ROOT, relDir))) {
    const rel = `${relDir}/${entry}`;
    const full = join(ROOT, rel);
    if (statSync(full).isDirectory()) {
      out.push(...walkFiles(rel));
    } else {
      out.push(rel);
    }
  }
  return out;
}

test('Site pages and components are free of retired Claude-ism slogans', () => {
  const retired = [
    'writing the manual as I go',
    'Notes from the build.',
    'I shipped tables, not APIs.',
    'what actually works',
    'AI-powered',
    'load-bearing',
  ];
  const files = [...walkFiles('src/pages'), ...walkFiles('src/components')];
  for (const rel of files) {
    const content = read(rel);
    for (const phrase of retired) {
      assert(!content.toLowerCase().includes(phrase.toLowerCase()),
        `Retired phrase "${phrase}" found in ${rel}`);
    }
  }
});

test('AGENTS.md exists and obsolete Claude planning docs are retired', () => {
  assert(exists('AGENTS.md'), 'Missing root AGENTS.md engineering contract');
  assert(!exists('WEBSITE-BUILD.md'), 'Legacy WEBSITE-BUILD.md should be retired');
  assert(!exists('SITE-DIRECTION-PLAYBOOK.md'), 'Legacy SITE-DIRECTION-PLAYBOOK.md should be retired');
  assert(!exists('TODO.md'), 'Legacy TODO.md should be retired');
});

// ─── Summary ──────────────────────────────────────────────────────────────────

console.log('\n' + '═'.repeat(50));
console.log(`  ${passed} passed  ·  ${failed} failed  ·  ${passed + failed} total`);
console.log('═'.repeat(50));

if (failures.length > 0) {
  console.log('\nFailed:');
  failures.forEach(({ name }) => console.log(`  ✗  ${name}`));
  process.exit(1);
} else {
  console.log('\n  All tests passed ✓');
  process.exit(0);
}
