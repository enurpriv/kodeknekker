// Tester språkvalget i en nettleser, på PC og mobil: node verktoy/sprak-test.js [mappe for skjermbilder]   (trenger Playwright)
const http = require("http"), fs = require("fs"), path = require("path"), assert = require("assert"), { chromium } = require("playwright");
const rot = path.join(__dirname, ".."), bilder = process.argv[2];
const type = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2" };
// Setter inn avsnittet om besøkstelling slik det blir når spillet legges ut
const telling = fs.readFileSync(rot + "/.github/workflows/del-cloudflare.yml", "utf8").match(/hjelp='(.*)'/)[1];
const tjener = http.createServer((q, s) => {
  const f = path.join(rot, q.url.split("?")[0] === "/" ? "index.html" : q.url.split("?")[0]);
  if (!f.startsWith(rot) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); }
  let d = fs.readFileSync(f); if (f.endsWith("index.html")) d = d.toString().replace("<!-- telling-hjelp -->", telling);
  s.writeHead(200, { "Content-Type": type[path.extname(f)] || "text/plain" }); s.end(d);
});
let n = 0; const ok = (b, t) => { assert(b, t); n++; console.log("ok  " + t); };
const NORSK = /[æøÆØ]|\b(ikke|og|jeg|spillet|farge|farger|fargene|plasser|forsøk|maskinen|hvor|hvem|deg|brettet|koden er knekt|riktig|noen|skjult|mulige|lukk)\b/i;
(async () => {
  await new Promise(r => tjener.listen(0, r)); const adr = `http://localhost:${tjener.address().port}/`, nett = await chromium.launch();
  const html = fs.readFileSync(rot + "/index.html", "utf8");
  await Promise.all([["pc", 1280, 800], ["mobil", 390, 780], ["liten", 320, 568], ["liggende", 800, 390]].map(async ([navn, b, h]) => {   // alle størrelsene samtidig
    const k = await nett.newContext({ viewport: { width: b, height: h }, reducedMotion: "reduce", serviceWorkers: "block" }), s = await k.newPage(), feil = []; s.setDefaultTimeout(15000);
    s.on("pageerror", e => feil.push(e.message));
    const ta = async t => { if (bilder) await s.screenshot({ path: `${bilder}/${navn}-${t}.png` }); };
    const tekst = () => s.evaluate(() => document.body.innerText + " " + [...document.querySelectorAll("*")].filter(e => e.checkVisibility()).map(e => ["aria-label", "title", "placeholder"].map(a => e.getAttribute(a) || "").join(" ")).join(" "));
    const sjekk = async hva => { const x = (await tekst()).match(NORSK); assert(!x, `${navn}, ${hva}: norsk tekst på svensk side, «${x && x.input.slice(Math.max(0, x.index - 40), x.index + 40)}»`); };
    const bredde = async hva => { const ut = await s.evaluate(() => [...document.querySelectorAll(".top>*,.acts button,.set label,.big .card,dialog[open] button")].filter(e => e.checkVisibility() && (e.getBoundingClientRect().right > innerWidth + 1 || e.getBoundingClientRect().left < -1 || e.scrollWidth > e.clientWidth + 2)).map(e => e.id || e.className || e.textContent.trim().slice(0, 30))); assert(!ut.length, `${navn}, ${hva}: for lite plass til ${ut}`); assert(await s.evaluate(() => document.documentElement.scrollWidth <= innerWidth), navn + ", " + hva + ": siden kan dras sidelengs"); };
    const topp = l => s.click(`#sprakvalg [data-sprak=${l}]`), farger = async a => { for (const c of a) await s.click(`#pal [data-c="${c}"]`); };
    // Med fast tilfeldighet er koden alltid rød, rød, rød, rød
    const nytt = async () => { await s.evaluate(() => { const r = Math.random; Math.random = () => 0; start(); Math.random = r; }); };
    await s.goto(adr); ok(await s.evaluate(() => document.documentElement.lang) === "no" && /Sjekk forsøket/.test(await tekst()), navn + ": norsk er standard"); await bredde("norsk"); await ta("start-no");
    await topp("sv"); await sjekk("starten"); await bredde("svensk"); await ta("start-sv");
    ok(await s.evaluate(() => { const r = [...document.querySelectorAll(".top>*")].map(e => { const x = e.getBoundingClientRect(); return (x.top + x.bottom) / 2; }); return Math.max(...r) - Math.min(...r) < 6 && document.querySelector("h1").clientHeight < 50; }), navn + ": tittel og knapper står på én linje");
    // Språket byttes midt i et spill, uten at brettet endrer seg
    await nytt(); await farger([0, 1, 1, 1]); await s.click("#check"); await s.waitForSelector(".say"); await sjekk("første forsøk"); await ta("fjes-sv"); await farger([0, 2]);
    const brett = () => s.evaluate(() => [...document.querySelectorAll("#board .peg,#board .pin")].map(e => e.className.replace(" new", "") + e.style.background).join()), foer = await brett();
    await topp("no"); assert(await brett() === foer && await s.getAttribute("#pal button", "aria-label") === "Rød"); await topp("sv"); ok(await brett() === foer && await s.getAttribute("#pal button", "aria-label") === "Röd", navn + ": språket kan byttes midt i et spill");
    await farger([3, 4]); await s.click("#check"); await farger([0, 0, 0, 5]); await s.click("#check"); await sjekk("bedre forsøk");
    // Seier, med bytte av språk mens plakaten står
    await farger([0, 0, 0, 0]); await s.click("#check"); await s.waitForSelector("#big.on"); await sjekk("seier"); await bredde("seier"); await ta("seier-sv");
    assert(/Du knäckte koden på 4 av 10 möjliga försök\./.test(await s.innerText("#bigText"))); await s.evaluate(() => { location.hash = "#no"; }); await s.waitForFunction(() => SPRAK === "no"); ok(/Du knakk koden på 4 av 10/.test(await s.innerText("#bigText")) && /på 4 forsøk/.test(await s.innerText("#msg")), navn + ": seieren kan vises på begge språk");
    await s.click("#look"); await topp("sv"); await sjekk("etter seier"); assert(await s.isHidden("#big"));
    // Tap
    await s.selectOption("#sg", "8"); await nytt(); for (let i = 0; i < 8; i++) { await farger([1, 1, 2, 2]); await s.click("#check"); } await s.waitForSelector("#big.on"); await sjekk("tap"); await bredde("tap"); await ta("tap-sv"); ok(/Koden visas/.test(await s.innerText("#bigText")), navn + ": tapet er svensk"); await s.click("#again");
    // Største brett, hjelpen og statistikken
    await s.selectOption("#sc", "8"); await s.selectOption("#sp", "6"); await s.selectOption("#sd", "0"); await sjekk("største brett"); await bredde("største brett"); await ta("stort-sv");
    await s.click("#helpBtn"); for (const f of await s.evaluate(() => [...document.querySelectorAll(".tabs [data-t]")].map(x => x.dataset.t))) { await s.click(`.tabs [data-t=${f}]`); await sjekk("hjelpen, " + f); await bredde("hjelpen, " + f); if (navn === "mobil") await ta("fane-" + f); if (f === "ide") assert(/inga lika färger\) finns det 20\s160 möjliga/.test(await s.innerText("#combos"))); }
    await s.click(".tabs [data-t=stat]"); await s.click("#statReset"); await sjekk("tom statistikk");
    ok(await s.evaluate(() => document.querySelector("a.flere").href.endsWith("#sv") && /^Ett Enur-spel · version \d+\.\d+$/.test(document.getElementById("sig").textContent)), navn + ": hjelpen er svensk");
    const svar = (status, body) => r => r.fulfill({ status: r.request().method() === "POST" ? status : 200, contentType: "application/json", headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" }, body }), sendt = [];
    await s.route("**/tommel", svar(200, '{"ok":true}')); await s.click("#tommel"); await s.waitForFunction(() => document.getElementById("tommelSvar").textContent); await sjekk("tommel opp");
    await s.click("#tbKnapp"); await sjekk("tilbakemelding"); await s.fill("#tbTekst", "a"); await s.click("#tbSend"); await sjekk("tilbakemelding, feil"); await bredde("tilbakemelding"); await ta("tb-sv");
    await s.route("**/send", r => { if (r.request().method() === "POST") sendt.push(r.request().postDataJSON()); svar(500, '{"feil":"Ikke nå"}')(r); });
    await s.fill("#tbTekst", "Hej, det här är ett prov."); await s.click("#tbSend"); await s.waitForSelector("#tbStatus.feil"); await sjekk("tilbakemelding, svar"); await s.click("#tbLukk");
    ok(sendt.length && sendt[0].program === "Kodeknekker" && /^\d+\.\d+$/.test(sendt[0].versjon) && /svenske utgaven/.test(sendt[0].tekst), navn + ": meldingen sier at den kommer fra den svenske utgaven");
    await s.goto(adr + "?igjen"); ok(await s.evaluate(() => SPRAK) === "sv", navn + ": språket huskes"); await s.goto(adr + "?x#no"); ok(await s.evaluate(() => SPRAK + location.hash) === "no", navn + ": #no i adressen gir norsk"); await s.goto(adr + "?y#sv"); await sjekk("åpnet med #sv");
    // Alle de tilfeldige utropene, og om ordlisten har tekst som ikke finnes i spillet lenger
    const utrop = [...html.matchAll(/pick\((\[[^\]]*\])\)/g)].flatMap(m => m[1].match(/'[^']*'/g) || []).map(x => x.slice(1, -1)).filter(x => /\p{L}/u.test(x) && !x.startsWith("#") && !/^(fyrverkeri|konfetti|ballonger|stjerner)$/.test(x)); assert(utrop.length > 25);
    await s.evaluate(l => l.forEach(x => t(x)), utrop); const uten = await s.evaluate(() => [...mangler]); assert(!uten.length, "mangler svensk: " + uten.join(" / ")); ok(true, navn + ": ingen tekst mangler svensk");
    const ubrukt = (await s.evaluate(() => Object.keys(SV))).filter(x => !(html + telling).includes(x)); assert.deepEqual(ubrukt, [], "svensk uten norsk i spillet");
    assert.deepEqual(feil, []); ok(true, navn + ": ingen feil på siden"); await k.close();
  }));
  await nett.close(); tjener.close(); console.log(n + " kontroller. Alt i orden.");
})().catch(e => { console.error("FEIL: " + e.message); process.exit(1); });
