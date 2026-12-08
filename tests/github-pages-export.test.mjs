import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("exports a static bilingual GitHub Pages build", async () => {
  const html = await readFile(new URL("../docs/index.html", import.meta.url), "utf8");
  const projectsHtml = await readFile(new URL("../docs/projets/index.html", import.meta.url), "utf8");
  const i18n = await readFile(new URL("../docs/i18n.js", import.meta.url), "utf8");
  const cname = await readFile(new URL("../docs/CNAME", import.meta.url), "utf8");
  const sitemap = await readFile(new URL("../docs/sitemap.xml", import.meta.url), "utf8");
  const robots = await readFile(new URL("../docs/robots.txt", import.meta.url), "utf8");
  const llms = await readFile(new URL("../docs/llms.txt", import.meta.url), "utf8");

  assert.match(html, /<title>PMC COBEQ \| Projet majeur de conception en génie<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/cobeq\.ca\/"/);
  assert.match(html, /href="\.\/projets"/);
  assert.match(html, /<meta name="robots" content="index, follow"/);
  assert.match(html, /<meta property="og:url" content="https:\/\/cobeq\.ca\/"/);
  assert.match(html, /https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=GT-NF7N5FDR/);
  assert.match(html, /gtag\('config', 'G-P8S4WPERL5'\)/);
  assert.match(html, /Module robotisé de cueillette de fraises/);
  assert.match(html, /Dons et commandites/);
  assert.match(html, /Responsable des communications/);
  assert.match(html, /tana2102@usherbrooke\.ca/);
  assert.match(html, /mailto:tana2102@usherbrooke\.ca/);
  assert.match(html, /mailto:tana2102@usherbrooke\.ca\?subject=COBEQ%20-%20Soutien%20au%20prototype/);
  assert.match(html, /mailto:tana2102@usherbrooke\.ca\?subject=COBEQ%20-%20Don/);
  assert.match(html, /mailto:tana2102@usherbrooke\.ca\?subject=COBEQ%20-%20Commandite/);
  assert.match(html, /Communication par courriel seulement/);
  assert.equal((html.match(/>Écrire par courriel</g) ?? []).length, 2);
  assert.doesNotMatch(html, /class="support-card-email"/);
  assert.doesNotMatch(html, /class="support-facts"/);
  assert.match(html, /data-language-toggle/);
  assert.match(html, /class="mobile-menu"/);
  assert.match(html, /class="mobile-nav"/);
  assert.match(html, /src="\.\/i18n\.js" defer/);
  assert.match(i18n, /Robotic strawberry harvesting module/);
  assert.match(i18n, /Support COBEQ/);
  assert.match(i18n, /Projects and milestones/);
  assert.match(i18n, /Two grants for the COBEQ project/);
  assert.match(i18n, /Become a sponsor/);
  assert.match(i18n, /Communications lead/);
  assert.match(html, /https:\/\/www\.instagram\.com\/cobeq\.ca\//);
  assert.match(html, /href="\.\/brand\/logo\.png"/);
  assert.match(html, /href="https:\/\/cobeq\.ca\/brand\/favicon\.png"/);
  assert.match(html, /src="\.\/brand\/instagram-couleur\.png"/);
  assert.match(html, /url\(\.\/culture\/serre-rangs-suspendus\.jpg\)/);
  assert.match(html, /url\(\.\/culture\/terrain-hero-serre\.jpeg\)/);
  assert.match(html, /src="\.\/culture\/terrain-hero-serre\.jpeg"/);
  assert.match(html, /src="\.\/culture\/gouttiere-industrie-suspendue\.png"/);
  assert.match(html, /src="\.\/culture\/serre-fraises-suspendues\.png"/);
  assert.match(html, /src="\.\/culture\/terrain-detail-pedoncule\.jpeg"/);
  assert.match(html, /src="\.\/culture\/terrain-fruits-groupe\.jpeg"/);
  assert.doesNotMatch(html, /href="\//);
  assert.doesNotMatch(html, /src="\//);
  assert.doesNotMatch(html, /modulepreload/);
  assert.doesNotMatch(html, /__VINEXT_RSC_CHUNKS__/);
  assert.match(projectsHtml, /<title>Projets et accomplissements \| COBEQ<\/title>/);
  assert.match(projectsHtml, /<link rel="canonical" href="https:\/\/cobeq\.ca\/projets"/);
  assert.match(projectsHtml, /https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=GT-NF7N5FDR/);
  assert.match(projectsHtml, /gtag\('config', 'G-P8S4WPERL5'\)/);
  assert.match(projectsHtml, /Projets et accomplissements/);
  assert.match(projectsHtml, /Journal du projet/);
  assert.doesNotMatch(projectsHtml, /Publications à venir/);
  assert.match(projectsHtml, /Deux bourses pour le projet COBEQ/);
  assert.match(projectsHtml, /Bourse CEWIL<\/span><span>4\s000\s\$/);
  assert.match(projectsHtml, /Bourse GénieD Desjardins<\/span><span>1\s000\s\$/);
  assert.match(projectsHtml, /src="\.\.\/journal\/bourse-cewil\.png"/);
  assert.match(projectsHtml, /src="\.\.\/journal\/bourse-genied-desjardins\.png"/);
  assert.doesNotMatch(projectsHtml, /Visite terrain/);
  assert.doesNotMatch(projectsHtml, /Financement/);
  assert.doesNotMatch(projectsHtml, /Bourses, dons et commandites confirmés/);
  assert.match(projectsHtml, /href="\.\.\/#projet"/);
  assert.match(projectsHtml, /href="\.\.\/projets"/);
  assert.match(projectsHtml, /class="mobile-menu"/);
  assert.match(projectsHtml, /class="mobile-nav"/);
  assert.match(projectsHtml, /src="\.\.\/i18n\.js" defer/);
  assert.match(projectsHtml, /url\(\.\.\/culture\/terrain-rangs-sous-tunnel\.jpeg\)/);
  assert.doesNotMatch(projectsHtml, /mailto:tana2102@usherbrooke\.ca\?subject=COBEQ%20-%20Publication%20projet/);
  assert.doesNotMatch(projectsHtml, /class="update-card/);
  assert.doesNotMatch(projectsHtml, /class="announcement-/);
  assert.doesNotMatch(projectsHtml, /href="\//);
  assert.doesNotMatch(projectsHtml, /src="\//);
  assert.doesNotMatch(projectsHtml, /modulepreload/);
  assert.doesNotMatch(projectsHtml, /__VINEXT_RSC_CHUNKS__/);
  assert.equal(cname.trim(), "cobeq.ca");
  assert.match(sitemap, /<loc>https:\/\/cobeq\.ca\/<\/loc>/);
  assert.match(sitemap, /<lastmod>2026-08-25<\/lastmod>/);
  assert.match(sitemap, /<loc>https:\/\/cobeq\.ca\/projets\/<\/loc>/);
  assert.match(robots, /User-agent: OAI-SearchBot/);
  assert.match(robots, /User-agent: ClaudeBot/);
  assert.match(robots, /User-agent: Google-Extended/);
  assert.match(robots, /Sitemap: https:\/\/cobeq\.ca\/sitemap\.xml/);
  assert.match(llms, /Module robotisé de cueillette de fraises/);
  assert.match(llms, /Page projets et accomplissements: https:\/\/cobeq\.ca\/projets\//);
  assert.match(llms, /tana2102@usherbrooke\.ca/);
  assert.match(llms, /https:\/\/cobeq\.ca\/sitemap\.xml/);
});

test("exports the About page and links to it from the site navigation", async () => {
  const readExport = (path) => readFile(new URL(`../docs/${path}`, import.meta.url), "utf8");
  const [home, journal, about, sitemap] = await Promise.all([
    readExport("index.html"),
    readExport("projets/index.html"),
    readExport("a-propos/index.html"),
    readExport("sitemap.xml"),
  ]);

  for (const [html, count] of [[home, 5], [journal, 3], [about, 3]]) {
    const socialGroups = [...html.matchAll(/<div class="social-links">(.*?)<\/div>/gs)];
    assert.equal(socialGroups.length, count);
    assert.equal((html.match(/aria-label="Instagram COBEQ"/g) ?? []).length, count);
    for (const [, links] of socialGroups) {
      assert.match(links, /aria-label="Instagram COBEQ"/);
      assert.match(links, /href="https:\/\/www\.facebook\.com\/profile\.php\?id=61596987197142"[^>]*aria-label="Facebook COBEQ"><img [^>]*src="\.\.?\/brand\/facebook\.png"/);
    }
  }

  assert.equal((home.match(/href="\.\/a-propos\/">À propos<\/a>/g) ?? []).length, 2);
  assert.equal((journal.match(/href="\.\.\/a-propos\/">À propos<\/a>/g) ?? []).length, 2);
  assert.match(about, /<title>À propos \| COBEQ<\/title>/);
  assert.match(about, /<link rel="canonical" href="https:\/\/cobeq\.ca\/a-propos\/"/);
  assert.match(about, /href="\.\.\/a-propos\/" aria-current="page">À propos<\/a>/);
  assert.match(about, /<h1 id="about-title">À propos de l’entreprise que nous <em>voulons bâtir<\/em><\/h1>/);
  assert.match(about, /<ul class="about-keywords" role="list"><li>Liberté<\/li><li>Ingéniosité<\/li><li>Utilité<\/li><\/ul>/);
  assert.doesNotMatch(about, /est ta manière de t/);
  assert.doesNotMatch(about, /about-culture-title/);
  assert.match(about, /Un mot du fondateur/);
  assert.match(about, /Et on commence par la récolte des fraises\u202f!/);
  assert.doesNotMatch(about, /Notre signature/);
  assert.match(about, /<p lang="fr">Automatiser ce que nous devons faire/);
  assert.match(about, /<p lang="en">Automate what we have to do/);
  assert.match(about, /src="\.\.\/culture\/grappe-de-fraises\.png"/);
  assert.match(about, /src="\.\.\/culture\/fleur-de-fraisier\.png"/);
  assert.match(about, /src="\.\.\/i18n\.js" defer/);
  assert.match(sitemap, /<loc>https:\/\/cobeq\.ca\/a-propos\/<\/loc>/);
});
