// Automatic check of the built website (the out/ folder).
// GitHub runs this after every build. If anything fails, the site is NOT published.
//
// It checks:
//  1. Every page and every link on the site opens (no 404s), on a phone and a laptop.
//  2. Every image and file the pages use loads (including the background photos).
//  3. No page has a JavaScript error.
//  4. Every service can be booked, with and without picking a teen,
//     and the thank-you message appears. (Bookings are NOT really emailed during
//     this test: the Web3Forms call is caught and answered with "success".)
//  5. The happy path a family takes: Home → service → teen → booking → thanks.

import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const BASE = "/Pura-vida-teens";
const OUT = path.resolve("out");
const PORT = 4321;
const ORIGIN = `http://localhost:${PORT}`;
const content = JSON.parse(fs.readFileSync("content/teens.json", "utf8"));

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".txt": "text/plain", ".ico": "image/x-icon", ".png": "image/png", ".jpg": "image/jpeg" };

// A tiny copy of how GitHub Pages serves our site under /Pura-vida-teens/
const server = http.createServer((req, res) => {
  const url = new URL(req.url, ORIGIN);
  let p = decodeURIComponent(url.pathname);
  if (!p.startsWith(BASE)) { res.writeHead(404); res.end("outside basePath"); return; }
  p = p.slice(BASE.length) || "/";
  let file = path.join(OUT, p);
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!fs.existsSync(file)) {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end(fs.existsSync(path.join(OUT, "404.html")) ? fs.readFileSync(path.join(OUT, "404.html")) : "404");
    return;
  }
  res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
  res.end(fs.readFileSync(file));
});

const problems = [];
const fail = (msg) => { problems.push(msg); console.log(`  ❌ ${msg}`); };
const ok = (msg) => console.log(`  ✅ ${msg}`);

async function newPage(browser, viewport) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  page._errors = [];
  page.on("pageerror", (e) => page._errors.push(`JS error: ${e.message}`));
  page.on("console", (m) => { if (m.type() === "error" && !/fonts\.(googleapis|gstatic)/.test(m.text())) page._errors.push(`Console error: ${m.text()}`); });
  page.on("response", (r) => {
    const u = r.url();
    if (u.startsWith(ORIGIN) && r.status() >= 400) page._errors.push(`Broken file (${r.status()}): ${u.replace(ORIGIN, "")}`);
  });
  page.on("requestfailed", (r) => { if (r.url().startsWith(ORIGIN)) page._errors.push(`Failed to load: ${r.url().replace(ORIGIN, "")}`); });
  return page;
}

function report(page, where) {
  for (const e of page._errors) fail(`${where}: ${e}`);
  page._errors = [];
}

// 1–3: visit every page by following every link
async function crawl(browser, viewport, label) {
  console.log(`\n▶ Every page and link (${label})`);
  const page = await newPage(browser, viewport);
  const seen = new Set();
  const queue = [`${BASE}/`];
  while (queue.length) {
    const p = queue.shift();
    if (seen.has(p)) continue;
    seen.add(p);
    const res = await page.goto(ORIGIN + p, { waitUntil: "networkidle" });
    if (!res || res.status() !== 200) { fail(`${p} → ${res ? res.status() : "no response"}`); continue; }
    // background photos are CSS, so check them too
    const bgs = await page.evaluate(() =>
      [...document.querySelectorAll("*")]
        .map((el) => getComputedStyle(el).backgroundImage)
        .filter((b) => b && b.includes("url("))
        .map((b) => b.match(/url\(["']?([^"')]+)["']?\)/)?.[1])
        .filter((u) => u && !u.startsWith("data:")),
    );
    for (const bg of new Set(bgs)) {
      const r = await page.request.get(new URL(bg, ORIGIN + p).href);
      if (r.status() !== 200) fail(`${p}: background photo missing (${r.status()}): ${bg}`);
    }
    const links = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
    for (const href of links) {
      if (!href || href.startsWith("#") || /^(https?:|mailto:|tel:)/.test(href)) continue;
      const u = new URL(href, ORIGIN + p);
      if (!u.pathname.startsWith(BASE)) { fail(`${p}: link without basePath → ${href}`); continue; }
      if (!seen.has(u.pathname)) queue.push(u.pathname);
    }
    report(page, p);
  }
  ok(`${seen.size} pages checked`);
  await page.context().close();
  return seen;
}

// 4: book every service, with and without a teen
async function bookings(browser) {
  console.log("\n▶ Booking every service");
  const page = await newPage(browser, { width: 375, height: 812 });
  const sent = [];
  await page.route("https://api.web3forms.com/**", async (route) => {
    sent.push(JSON.parse(route.request().postData() || "{}"));
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, message: "ok" }) });
  });

  const cases = [];
  for (const c of content.categories) {
    cases.push({ category: c, teen: null });
    const t = content.teens.find((x) => x.categories.includes(c.id));
    if (t) cases.push({ category: c, teen: t });
  }

  for (const { category, teen } of cases) {
    const label = `${category.name}${teen ? ` with ${teen.name}` : ""}`;
    const q = `?category=${category.id}${teen ? `&teen=${teen.id}` : ""}`;
    await page.goto(`${ORIGIN}${BASE}/book/${q}`, { waitUntil: "networkidle" });
    const chosen = await page.inputValue('select[name="category"]');
    if (chosen !== category.id) { fail(`${label}: service not picked from the link (got "${chosen}")`); continue; }
    if (teen && (await page.inputValue('select[name="teen"]')) !== teen.id) fail(`${label}: teen not picked from the link`);
    await page.fill('input[name="date"]', "2026-12-20");
    await page.fill('input[name="time"]', "15:00");
    await page.fill('input[name="name"]', "Test Family");
    await page.fill('input[name="email"]', "test@example.com");
    await page.fill('textarea[name="message"]', "Test booking from the automatic check.");
    const before = sent.length;
    await page.click('button[type="submit"]');
    try {
      await page.getByText("Thanks! We'll get back to you within 24 hours").waitFor({ timeout: 5000 });
    } catch { fail(`${label}: thank-you message did not appear`); report(page, label); continue; }
    const body = sent[before];
    if (!body) { fail(`${label}: nothing was sent to Web3Forms`); continue; }
    if (body.subject !== `New booking: ${category.name}`) fail(`${label}: wrong email subject "${body.subject}"`);
    if (!body.access_key) fail(`${label}: missing Web3Forms access key`);
    if (body.botcheck !== "") fail(`${label}: spam field not empty`);
    if (teen && body.teen !== teen.name) fail(`${label}: teen missing in email`);
    for (const f of ["date", "time", "name", "email", "message", "category"]) if (!body[f]) fail(`${label}: "${f}" missing in email`);
    report(page, label);
    ok(label);
  }

  // Empty form must NOT send
  await page.goto(`${ORIGIN}${BASE}/book/`, { waitUntil: "networkidle" });
  const before = sent.length;
  await page.click('button[type="submit"]');
  await page.waitForTimeout(500);
  if (sent.length !== before) fail("Empty booking form was sent anyway");
  else ok("Empty form is not sent");

  // Spam robot (hidden box ticked) must NOT send
  await page.goto(`${ORIGIN}${BASE}/book/?category=cleaning`, { waitUntil: "networkidle" });
  await page.fill('input[name="date"]', "2026-12-20");
  await page.fill('input[name="time"]', "10:00");
  await page.fill('input[name="name"]', "Robot");
  await page.fill('input[name="email"]', "robot@example.com");
  await page.fill('textarea[name="message"]', "spam");
  // robots fill in the hidden box; people can't see it, so tick it with code
  await page.$eval('input[name="botcheck"]', (el) => { el.checked = true; });
  const b2 = sent.length;
  await page.click('button[type="submit"]');
  await page.waitForTimeout(500);
  if (sent.length !== b2) fail("Spam robot booking was sent anyway");
  else ok("Spam trap blocks robots");

  // If Web3Forms is down, the family sees a friendly error, not a broken page
  await page.unroute("https://api.web3forms.com/**");
  await page.route("https://api.web3forms.com/**", (route) => route.fulfill({ status: 500, contentType: "application/json", body: '{"success":false}' }));
  await page.goto(`${ORIGIN}${BASE}/book/?category=tutoring`, { waitUntil: "networkidle" });
  await page.fill('input[name="date"]', "2026-12-20");
  await page.fill('input[name="time"]', "10:00");
  await page.fill('input[name="name"]', "Test");
  await page.fill('input[name="email"]', "test@example.com");
  await page.fill('textarea[name="message"]', "test");
  await page.click('button[type="submit"]');
  try { await page.getByText("didn't send").waitFor({ timeout: 5000 }); ok("Friendly message if sending fails"); }
  catch { fail("No error message when sending fails"); }
  page._errors = page._errors.filter((e) => !e.includes("web3forms") && !e.includes("500"));
  report(page, "send-fails check");
  await page.context().close();
}

// 5: the happy path a family takes, by tapping
async function happyPath(browser, viewport, label) {
  console.log(`\n▶ Family happy path by tapping (${label})`);
  const page = await newPage(browser, viewport);
  await page.route("https://api.web3forms.com/**", (route) => route.fulfill({ status: 200, contentType: "application/json", body: '{"success":true}' }));
  const cat = content.categories.find((c) => c.id === "pet-sitting") || content.categories[0];
  await page.goto(`${ORIGIN}${BASE}/`, { waitUntil: "networkidle" });
  await page.fill("#service-search", cat.name.slice(0, 3).toLowerCase());
  await page.locator(".tiles a", { hasText: cat.name }).first().click();
  await page.waitForURL(`**/categories/${cat.id}/`);
  ok(`Home search → ${cat.name} page`);
  await page.locator(".teen-card a", { hasText: "See profile" }).first().click();
  await page.waitForURL("**/teens/**");
  ok("Service page → teen profile");
  await page.locator("main a.btn", { hasText: "Book" }).first().click();
  await page.waitForURL("**/book/**");
  await page.selectOption('select[name="category"]', cat.id);
  await page.fill('input[name="date"]', "2026-12-21");
  await page.fill('input[name="time"]', "09:30");
  await page.fill('input[name="name"]', "Test Family");
  await page.fill('input[name="email"]', "test@example.com");
  await page.fill('textarea[name="message"]', "Two dogs, three hours.");
  await page.click('button[type="submit"]');
  await page.getByText("Thanks! We'll get back to you within 24 hours").waitFor({ timeout: 5000 });
  ok("Teen profile → booking → thank-you message");
  await page.getByRole("link", { name: "Back to home" }).click();
  await page.waitForURL(`**${BASE}/`);
  ok("Back to home");
  // menu works
  for (const name of ["Services", "Our team", "Book", "Home"]) {
    const nav = viewport.width < 760 ? page.locator(".bottom-nav") : page.locator(".top-nav");
    await nav.getByRole("link", { name }).click();
    await page.waitForLoadState("networkidle");
  }
  ok("Menu links all work");
  report(page, `happy path (${label})`);
  await page.context().close();
}

server.listen(PORT, async () => {
  const browser = await chromium.launch();
  try {
    const pages = await crawl(browser, { width: 375, height: 812 }, "phone 375px");
    await crawl(browser, { width: 1280, height: 800 }, "laptop");
    const expected = [`${BASE}/`, `${BASE}/categories/`, `${BASE}/teens/`, `${BASE}/book/`, ...content.categories.map((c) => `${BASE}/categories/${c.id}/`), ...content.teens.map((t) => `${BASE}/teens/${t.id}/`)];
    for (const e of expected) if (!pages.has(e)) fail(`Page not reachable from the menu or links: ${e}`);
    await bookings(browser);
    await happyPath(browser, { width: 375, height: 812 }, "phone");
    await happyPath(browser, { width: 1280, height: 800 }, "laptop");
  } catch (e) {
    fail(`Test crashed: ${e.message}`);
  } finally {
    await browser.close();
    server.close();
  }
  console.log(problems.length ? `\n❌ ${problems.length} problem(s) found. Site NOT published.` : "\n✅ All checks passed.");
  process.exit(problems.length ? 1 : 0);
});
