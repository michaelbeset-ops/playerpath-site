// Klikdemo van PlayerPath. Draait helemaal in de browser met verzonnen
// spelers: er gaat niets naar een server en bij herladen begint hij opnieuw.
// De schermen volgen het echte platform (zelfde woorden, zelfde kleuren).
import { tel } from "./teller";

type Status = "betaald" | "open" | "telaat";
type Speler = { id: number; naam: string; pos: string; groep: string; leeftijd: number; ouder: string; band: string; tel: string; cijfers: number[]; rapport: number | null; notitie: string };
type Betaling = { speler: number; wat: string; bedrag: number; status: Status; dag: number; via: string };
type Aanvraag = { id: number; naam: string; leeftijd: number; pos: string; groep: string; wat: string; bedrag: number; ouder: string; band: string; dag: number };
type Training = { id: number; groep: string; dag: number; van: string; tot: string; plek: string; trainer: string };

const KEEPER = [["Reflexen", "Reageren op schoten dichtbij"], ["Uitkomen", "Keuze en timing bij uitkomen"], ["Voetenwerk", "Voetenwerk en verplaatsing in het doel"], ["1-op-1", "Duel met een doorgebroken spits"], ["Hoge ballen", "Voorzetten en hoge ballen pakken"], ["Communicatie", "Coachen en organiseren van de verdediging"]];
const VELD = [["Techniek", "Balbeheersing en eerste aanname"], ["Inzicht", "Positiekeuze en spellezen"], ["Passing", "Kort en lang aanspelen"], ["Afwerking", "Kansen afmaken"], ["Snelheid", "Actiesnelheid met en zonder bal"], ["Mentaliteit", "Inzet, houding en coachbaarheid"]];

const ruw: [string, string, string, number, string, string, number][] = [
  ["Sem de Vries", "Keeper", "Keepers O12", 11, "Linda de Vries", "moeder", 71], ["Fenna Smit", "Keeper", "Keepers O12", 10, "Mark Smit", "vader", 68],
  ["Jayden Meijer", "Keeper", "Keepers O12", 11, "Priya Meijer", "moeder", 74], ["Tess Peters", "Keeper", "Keepers O12", 11, "Joost Peters", "vader", 77],
  ["Boaz Timmermans", "Keeper", "Keepers O12", 10, "Ellen Timmermans", "moeder", 63], ["Liam de Boer", "Keeper", "Keepers O12", 11, "Rik de Boer", "vader", 70],
  ["Mees Hendriks", "Keeper", "Keepers O10", 9, "Anouk Hendriks", "moeder", 66], ["Yara Postma", "Keeper", "Keepers O10", 8, "Wouter Postma", "vader", 61],
  ["Timo van Vliet", "Keeper", "Keepers O10", 9, "Sara van Vliet", "moeder", 64], ["Noor Bakker", "Keeper", "Keepers O10", 9, "Peter Bakker", "vader", 69],
  ["Adam Hoekstra", "Veldspeler", "Techniek O13", 12, "Karin Hoekstra", "moeder", 72], ["Lotte Kuipers", "Veldspeler", "Techniek O13", 12, "Hans Kuipers", "vader", 75],
  ["Milan Jacobs", "Veldspeler", "Techniek O13", 11, "Eva Jacobs", "moeder", 67], ["Zoë Verhoeven", "Veldspeler", "Techniek O13", 12, "Bart Verhoeven", "vader", 70],
  ["Amir Yildiz", "Veldspeler", "Techniek O13", 12, "Leyla Yildiz", "moeder", 78], ["Daan Willemsen", "Veldspeler", "Techniek O13", 11, "Tim Willemsen", "vader", 65],
];
const afwijking = [3, -4, 2, 5, -3, -3];
const spelers: Speler[] = ruw.map(([naam, pos, groep, leeftijd, ouder, band, basis], i) => ({
  id: i + 1, naam, pos, groep, leeftijd, ouder, band, tel: `06 00 00 00 ${String(i + 10)}`,
  cijfers: afwijking.map((a, j) => basis + (afwijking[(i + j) % 6] ?? a)), rapport: i === 4 || i === 7 ? null : 3 + ((i * 5) % 18), notitie: i === 0 ? "Sterk op de lijn. Mag eerder uitkomen bij voorzetten." : "",
}));
const betalingen: Betaling[] = spelers.map((s, i) => ({
  speler: s.id, wat: s.groep.startsWith("Keepers") ? "Keeperstraining, maandabonnement" : "Techniektraining, maandabonnement", bedrag: 59.5,
  status: s.id === 1 || i === 8 ? "open" : i === 4 || i === 12 ? "telaat" : "betaald", dag: i === 4 || i === 12 ? -9 : s.id === 1 || i === 8 ? 4 : -6, via: i % 3 ? "Automatische incasso" : "iDEAL",
}));
const aanvragen: Aanvraag[] = [
  { id: 101, naam: "Noah van Dam", leeftijd: 10, pos: "Keeper", groep: "Keepers O12", wat: "Keepersblok 6 weken", bedrag: 129, ouder: "Sophie van Dam", band: "moeder", dag: 0 },
  { id: 102, naam: "Julia Bos", leeftijd: 8, pos: "Keeper", groep: "Keepers O10", wat: "Proefles", bedrag: 12.5, ouder: "Martijn Bos", band: "vader", dag: 0 },
  { id: 103, naam: "Ryan Scholten", leeftijd: 12, pos: "Veldspeler", groep: "Techniek O13", wat: "Techniektraining, maandabonnement", bedrag: 59.5, ouder: "Kim Scholten", band: "moeder", dag: -1 },
];
const trainingen: Training[] = [
  { id: 1, groep: "Keepers O12", dag: 0, van: "17:30", tot: "18:45", plek: "Sportpark De Vliert", trainer: "Sanne Willems" },
  { id: 2, groep: "Techniek O13", dag: 1, van: "18:00", tot: "19:15", plek: "Kunstgrasveld Zuidwijk", trainer: "Jesse van Dijk" },
  { id: 3, groep: "Keepers O10", dag: 3, van: "16:00", tot: "17:00", plek: "Sportpark De Vliert", trainer: "Sanne Willems" },
  { id: 4, groep: "Keepers O12", dag: 7, van: "17:30", tot: "18:45", plek: "Sportpark De Vliert", trainer: "Sanne Willems" },
];
/** Per training wie er is (true), er niet is (false) of zich heeft afgemeld. */
const aanwezig = new Map<string, boolean>();
const afgemeld = new Set<string>(["1-6"]);

type Scherm = "dashboard" | "trainingen" | "training" | "klanten" | "speler" | "rapport" | "inschrijvingen" | "betalingen" | "ouder";
let scherm: Scherm = "dashboard";
let gekozen = 0;
let filter: "alles" | Status = "alles";
let school = "Voetbalschool PlayerPath";
let concept: number[] = [];
const gedaan = new Set<string>();

const wortel = () => document.getElementById("demo-inhoud")!;
const veilig = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const euro = (n: number) => `€ ${n.toLocaleString("nl-NL", { minimumFractionDigits: 2 })}`;
const datum = (d: number, kort = false) => {
  if (d === 0 && !kort) return "Vandaag";
  if (d === 1 && !kort) return "Morgen";
  const dag = new Date();
  dag.setDate(dag.getDate() + d);
  const t = dag.toLocaleDateString("nl-NL", kort ? { day: "numeric", month: "short" } : { weekday: "long", day: "numeric", month: "long" });
  return t[0]!.toUpperCase() + t.slice(1);
};
const speler = (id: number) => spelers.find((s) => s.id === id)!;
const gemiddeld = (c: number[]) => Math.round(c.reduce((a, b) => a + b, 0) / c.length);
const komma = (n: number) => (n / 10).toFixed(1).replace(".", ",");
const groepVan = (t: Training) => spelers.filter((s) => s.groep === t.groep);
const som = (l: Betaling[]) => l.reduce((a, b) => a + b.bedrag, 0);
const initialen = (n: string) => n.split(" ").map((d) => d[0]!).filter((c) => c === c.toUpperCase()).slice(0, 2).join("");
const avatar = (n: string) => `<span class="d-avatar" aria-hidden="true">${initialen(n)}</span>`;
const pil = (soort: string, t: string) => `<span class="d-pil d-${soort}">${t}</span>`;
const statusPil = (s: Status) => pil(s, { betaald: "Betaald", open: "Openstaand", telaat: "Te laat" }[s]);

const PROBEER: [string, string, string][] = [
  ["aanwezig", "Vink af wie er is", "open-training:1"],
  ["goedkeuren", "Keur een inschrijving goed", "ga:inschrijvingen"],
  ["rapport", "Vul een rapport in", "rapport:5"],
  ["ouder", "Kijk mee als ouder", "ga:ouder"],
];
function af(wat: string) {
  if (gedaan.has(wat)) return;
  gedaan.add(wat);
  tel(`stap-${wat}`);
}

const kaartKop = (t: string, link = "", act = "") => `<div class="d-kaartkop"><h3>${t}</h3>${link ? `<button type="button" class="d-link" data-act="${act}">${link}</button>` : ""}</div>`;
const terug = (t: string, act: string) => `<button type="button" class="d-terug" data-act="${act}">‹ ${t}</button>`;
const kop = (t: string, sub: string) => `<h2 class="d-titel" tabindex="-1">${t}</h2><p class="d-sub">${sub}</p>`;

function vDashboard() {
  const open = betalingen.filter((b) => b.status !== "betaald");
  const binnen = betalingen.filter((b) => b.status === "betaald");
  const zonder = spelers.filter((s) => s.rapport === null);
  const t = trainingen[0]!;
  const kpi = (l: string, w: string, o: string, act: string) => `<button type="button" class="d-kpi" data-act="${act}"><span>${l}</span><strong>${w}</strong><small>${o}</small></button>`;
  return `${kop("Dashboard", veilig(school))}
  <section class="d-probeer"><h3>Probeer dit eens</h3><ul>${PROBEER.map(([k, l, act]) => `<li><button type="button" data-act="${act}" class="${gedaan.has(k) ? "klaar" : ""}"><span class="d-vink" aria-hidden="true"></span>${l}${gedaan.has(k) ? '<span class="sr-only"> (gedaan)</span>' : ""}</button></li>`).join("")}</ul></section>
  <div class="d-kpis">
    ${kpi("Actieve spelers", String(spelers.length), "in 3 groepen", "ga:klanten")}
    ${kpi("Nieuwe inschrijvingen", String(aanvragen.length), aanvragen.length ? "wachten op jou" : "alles verwerkt", "ga:inschrijvingen")}
    ${kpi("Openstaand", euro(som(open)), `${open.length} ${open.length === 1 ? "rekening" : "rekeningen"}`, "ga:betalingen")}
    ${kpi("Ontvangen deze maand", euro(som(binnen)), `${binnen.length} betalingen`, "ga:betalingen")}
  </div>
  <div class="d-twee">
    <section class="d-kaart">${kaartKop("Eerstvolgende training", "Rooster", "ga:trainingen")}${trainingRij(t)}</section>
    <section class="d-kaart">${kaartKop("Wacht op een rapport", "Spelers", "ga:klanten")}
      ${zonder.length ? zonder.map((s) => `<button type="button" class="d-rij" data-act="rapport:${s.id}">${avatar(s.naam)}<span><b>${s.naam}</b><small>${s.groep}</small></span><em>Invullen</em></button>`).join("") : '<p class="d-leeg">Elke speler heeft een rapport.</p>'}
    </section>
  </div>`;
}
function telling(t: Training) {
  const g = groepVan(t);
  const er = g.filter((s) => aanwezig.get(`${t.id}-${s.id}`)).length;
  const weg = g.filter((s) => afgemeld.has(`${t.id}-${s.id}`)).length;
  return er ? pil("betaald", `${er}/${g.length} aanwezig`) : pil("neutraal", `${g.length - weg} verwacht${weg ? `, ${weg} afgemeld` : ""}`);
}
const trainingRij = (t: Training) => `<button type="button" class="d-training" data-act="open-training:${t.id}"><span class="d-tijd"><b>${t.van}</b>${t.tot}</span><span><b>${t.groep}</b><small>${t.plek}</small><small>${t.trainer}</small>${telling(t)}</span></button>`;
function vTrainingen() {
  return `${kop("Trainingen", "Het rooster van je school.")}${trainingen.map((t) => `<h3 class="d-dag">${datum(t.dag)}</h3><div class="d-kaart d-plat">${trainingRij(t)}</div>`).join("")}`;
}
function vTraining() {
  const t = trainingen.find((x) => x.id === gekozen)!;
  const g = groepVan(t);
  return `${terug("Trainingen", "ga:trainingen")}${kop(t.groep, `${datum(t.dag)}, ${t.van} tot ${t.tot}. ${t.plek}, ${t.trainer}.`)}
  <section class="d-kaart">${kaartKop("Aanwezigheid", "Iedereen aanwezig", `iedereen:${t.id}`)}
  ${g.map((s) => {
    const k = `${t.id}-${s.id}`;
    const er = aanwezig.get(k);
    const weg = afgemeld.has(k);
    return `<div class="d-rij d-vast">${avatar(s.naam)}<span><b>${s.naam}</b><small>${weg ? `Afgemeld door ${s.ouder.split(" ")[0]}` : `${s.leeftijd} jaar`}</small></span>
      <span class="d-keuze" role="group" aria-label="${s.naam}"><button type="button" aria-pressed="${er === true}" data-act="er:${k}">Aanwezig</button><button type="button" aria-pressed="${er === false || (weg && er === undefined)}" data-act="weg:${k}">Afwezig</button></span></div>`;
  }).join("")}</section>`;
}
function vKlanten() {
  return `${kop("Klanten", `${spelers.length} actieve spelers. Tik op een speler voor zijn rapport en wie je belt.`)}
  ${[...new Set(spelers.map((s) => s.groep))].map((g) => `<h3 class="d-dag">${g}</h3><section class="d-kaart">${spelers.filter((s) => s.groep === g).map((s) => {
    const b = betalingen.find((x) => x.speler === s.id && x.status === "telaat");
    return `<button type="button" class="d-rij" data-act="speler:${s.id}">${avatar(s.naam)}<span><b>${s.naam}</b><small>${s.pos}, ${s.leeftijd} jaar</small>${b ? pil("telaat", "Betaling openstaand") : ""}</span><strong class="d-rating">${s.rapport === null ? "-" : gemiddeld(s.cijfers)}</strong></button>`;
  }).join("")}</section>`).join("")}`;
}
const balken = (s: Speler) => (s.pos === "Keeper" ? KEEPER : VELD).map(([l], i) => `<div class="d-balk"><span>${l}</span><i><u style="width:${s.cijfers[i]}%"></u></i><b>${komma(s.cijfers[i]!)}</b></div>`).join("");
const rapportDag = (s: Speler) => (s.rapport === 0 ? "vandaag" : `${s.rapport} dagen geleden`);
function vSpeler() {
  const s = speler(gekozen);
  return `${terug("Klanten", "ga:klanten")}<div class="d-spelerkop">${avatar(s.naam)}<div>${kop(s.naam, `${s.pos}, ${s.leeftijd} jaar. ${s.groep}.`)}</div><button type="button" class="d-knop" data-act="rapport:${s.id}">Rapport invullen</button></div>
  <div class="d-twee"><section class="d-kaart">${kaartKop("Huidige cijfers")}${s.rapport === null ? '<p class="d-leeg">Er is nog geen rapport ingevuld voor deze speler.</p>' : `${balken(s)}<p class="d-voet">Laatste rapport ${rapportDag(s)}.</p>${s.notitie ? `<blockquote>${veilig(s.notitie)}</blockquote>` : ""}`}</section>
  <section class="d-kaart">${kaartKop("Ouder")}<div class="d-rij d-vast">${avatar(s.ouder)}<span><b>${s.ouder}</b><small>${s.band}</small><small>${s.tel}</small></span></div>
  ${betalingen.filter((b) => b.speler === s.id).map((b) => `<div class="d-rij d-vast"><span><b>${euro(b.bedrag)}</b><small>${b.wat}</small></span>${statusPil(b.status)}</div>`).join("")}</section></div>`;
}
function vRapport() {
  const s = speler(gekozen);
  return `${terug(s.naam, `speler:${s.id}`)}${kop(`Rapport ${s.naam.split(" ")[0]}`, "De cijfers van de vorige keer staan al ingevuld. Schuif alleen wat veranderd is.")}
  <form id="d-rapport" class="d-kaart"><p class="d-nieuw">Nieuw gemiddelde <strong id="d-gem">${gemiddeld(concept)}</strong></p>
  ${(s.pos === "Keeper" ? KEEPER : VELD).map(([l, h], i) => `<div class="d-schuif"><label for="c${i}"><b>${l}</b><small>${h}</small></label><output id="o${i}">${komma(concept[i]!)}</output><input id="c${i}" data-schuif="${i}" type="range" min="10" max="100" value="${concept[i]}"></div>`).join("")}
  <label class="d-label" for="d-note">Toelichting <small>(optioneel)</small></label><textarea id="d-note" rows="3" maxlength="300" placeholder="Bijvoorbeeld: sterk op de lijn, mag eerder uitkomen.">${veilig(s.notitie)}</textarea>
  <button type="submit" class="d-knop d-breed">Rapport opslaan</button></form>`;
}
function vInschrijvingen() {
  return `${kop("Inschrijvingen", "Wat er binnenkomt via je eigen inschrijfpagina.")}
  ${aanvragen.length ? aanvragen.map((a) => `<article class="d-kaart d-aanvraag"><div class="d-rij d-vast">${avatar(a.naam)}<span><b>${a.naam}</b><small>${a.leeftijd} jaar, ${a.pos.toLowerCase()}</small></span>${pil("open", "Nieuw")}</div>
  <dl><div><dt>Gekozen</dt><dd>${a.wat}</dd></div><div><dt>Groep</dt><dd>${a.groep}</dd></div><div><dt>Betaald</dt><dd>${euro(a.bedrag)} via iDEAL</dd></div><div><dt>Ouder</dt><dd>${a.ouder} (${a.band})</dd></div></dl>
  <button type="button" class="d-knop" data-act="keur:${a.id}">Goedkeuren</button></article>`).join("") : '<div class="d-kaart d-leeg"><b>Alles is verwerkt</b><br>Zodra een ouder zich aanmeldt via je inschrijfpagina, staat hij hier en krijg je een melding.</div>'}`;
}
function vBetalingen() {
  const deel = (s: Status) => betalingen.filter((b) => b.status === s);
  const lijst = betalingen.filter((b) => filter === "alles" || b.status === filter).sort((a, b) => ({ telaat: 0, open: 1, betaald: 2 })[a.status] - ({ telaat: 0, open: 1, betaald: 2 })[b.status]);
  const blok = (l: string, s: Status) => `<div class="d-kpi d-rand-${s}"><span>${l}</span><strong>${euro(som(deel(s)))}</strong><small>${deel(s).length} ${deel(s).length === 1 ? "betaling" : "betalingen"}</small></div>`;
  return `${kop("Betalingen", "Wat er binnenkomt en wat openstaat.")}<div class="d-kpis d-drie">${blok("Ontvangen", "betaald")}${blok("Openstaand", "open")}${blok("Te laat", "telaat")}</div>
  <div class="d-tabs" role="group" aria-label="Filter">${(["alles", "betaald", "open", "telaat"] as const).map((f) => `<button type="button" aria-pressed="${filter === f}" data-act="filter:${f}">${{ alles: "Alles", betaald: "Ontvangen", open: "Openstaand", telaat: "Te laat" }[f]}</button>`).join("")}</div>
  <section class="d-kaart">${lijst.map((b) => `<div class="d-rij d-vast"><span><b>${speler(b.speler).naam}</b><small>${b.wat}</small><small>${b.status === "betaald" ? b.via : b.status === "telaat" ? "Herinnering is automatisch verstuurd" : `Vervalt ${datum(b.dag, true)}`}</small></span><span class="d-rechts"><b>${euro(b.bedrag)}</b>${statusPil(b.status)}${b.status !== "betaald" ? `<button type="button" class="d-link" data-act="betaald:${betalingen.indexOf(b)}">Betaling markeren</button>` : ""}</span></div>`).join("") || '<p class="d-leeg">Hier staat niets open.</p>'}</section>`;
}
function vOuder() {
  const s = speler(1);
  const t = trainingen[0]!;
  const weg = afgemeld.has(`${t.id}-1`);
  const b = betalingen.find((x) => x.speler === 1)!;
  return `<div class="d-ouder"><p class="d-uitleg">Zo ziet Linda, de moeder van Sem, jouw school op haar telefoon.</p><div class="d-telefoon">${kop("Hoi Linda", veilig(school))}
  <section class="d-kaart">${kaartKop("Volgende training van Sem")}<p class="d-groot">${datum(t.dag)}, ${t.van}</p><p class="d-voet">${t.plek}, met ${t.trainer}</p>${weg ? `<p class="d-melding">Sem is afgemeld. De trainer ziet het meteen.</p><button type="button" class="d-knop d-licht" data-act="ouder-aan">Weer aanmelden</button>` : `<button type="button" class="d-knop d-licht" data-act="ouder-af">Sem afmelden</button>`}</section>
  <section class="d-kaart">${kaartKop("Betalingen")}<div class="d-rij d-vast"><span><b>${euro(b.bedrag)}</b><small>${b.wat}</small></span>${statusPil(b.status)}</div>${b.status !== "betaald" ? '<button type="button" class="d-knop" data-act="ouder-betaal">Betalen met iDEAL</button>' : ""}</section>
  <section class="d-kaart">${kaartKop("Laatste rapport")}${balken(s)}<p class="d-voet">Ingevuld ${rapportDag(s)}.</p>${s.notitie ? `<blockquote>${veilig(s.notitie)}</blockquote>` : ""}</section></div></div>`;
}

const SCHERMEN: Record<Scherm, () => string> = { dashboard: vDashboard, trainingen: vTrainingen, training: vTraining, klanten: vKlanten, speler: vSpeler, rapport: vRapport, inschrijvingen: vInschrijvingen, betalingen: vBetalingen, ouder: vOuder };
const TAB: Partial<Record<Scherm, Scherm>> = { training: "trainingen", speler: "klanten", rapport: "klanten" };

function teken(naarBoven = false) {
  wortel().innerHTML = SCHERMEN[scherm]();
  document.querySelectorAll<HTMLElement>("#demo [data-tab]").forEach((k) => {
    if (k.dataset.tab === (TAB[scherm] ?? scherm)) {
      k.setAttribute("aria-current", "page");
      if (naarBoven) k.parentElement!.scrollTo({ left: k.offsetLeft - 40 });
    } else k.removeAttribute("aria-current");
    const aantal = k.querySelector<HTMLElement>("[data-aantal]");
    if (aantal) {
      aantal.textContent = String(aanvragen.length);
      aantal.hidden = !aanvragen.length;
    }
  });
  if (naarBoven) {
    document.getElementById("demo-rol")!.scrollTop = 0;
    wortel().querySelector<HTMLElement>(".d-titel")?.focus({ preventScroll: true });
  }
}
function ga(naar: Scherm, id = 0) {
  scherm = naar;
  gekozen = id;
  if (naar === "rapport") concept = [...speler(id).cijfers];
  if (naar === "ouder") af("ouder");
  teken(true);
}
let klok = 0;
function meld(t: string) {
  const el = document.getElementById("demo-melding")!;
  el.textContent = t;
  el.classList.add("zichtbaar");
  clearTimeout(klok);
  klok = window.setTimeout(() => el.classList.remove("zichtbaar"), 3200);
}

function doe(act: string) {
  const [wat, arg = ""] = act.split(":") as [string, string?];
  const nr = Number(arg);
  switch (wat) {
    case "ga": return ga(arg as Scherm);
    case "open-training": return ga("training", nr);
    case "speler": return ga("speler", nr);
    case "rapport": return ga("rapport", nr);
    case "er": case "weg":
      aanwezig.set(arg, wat === "er");
      af("aanwezig");
      return teken();
    case "iedereen":
      groepVan(trainingen.find((t) => t.id === nr)!).forEach((s) => { if (!afgemeld.has(`${nr}-${s.id}`)) aanwezig.set(`${nr}-${s.id}`, true); });
      af("aanwezig");
      meld("Iedereen staat op aanwezig, behalve wie is afgemeld.");
      return teken();
    case "keur": {
      const a = aanvragen.splice(aanvragen.findIndex((x) => x.id === nr), 1)[0]!;
      spelers.push({ id: a.id, naam: a.naam, pos: a.pos, groep: a.groep, leeftijd: a.leeftijd, ouder: a.ouder, band: a.band, tel: "06 00 00 00 99", cijfers: [60, 60, 60, 60, 60, 60], rapport: null, notitie: "" });
      betalingen.push({ speler: a.id, wat: a.wat, bedrag: a.bedrag, status: "betaald", dag: 0, via: "iDEAL" });
      af("goedkeuren");
      meld(`${a.naam} zit nu in ${a.groep}. ${a.ouder.split(" ")[0]} krijgt vanzelf bericht.`);
      return teken();
    }
    case "filter": filter = arg as typeof filter; return teken();
    case "betaald": betalingen[nr]!.status = "betaald"; betalingen[nr]!.via = "Overboeking"; meld("Gemarkeerd als betaald."); return teken();
    case "ouder-af": afgemeld.add("1-1"); aanwezig.delete("1-1"); meld("Sem is afgemeld. De trainer ziet het in zijn lijst."); return teken();
    case "ouder-aan": afgemeld.delete("1-1"); return teken();
    case "ouder-betaal": { const b = betalingen.find((x) => x.speler === 1)!; b.status = "betaald"; b.via = "iDEAL"; meld("Betaald. In het echt gaat dit via iDEAL."); return teken(); }
  }
}

export function zetSchool(naam: string) {
  school = naam;
  if (!document.getElementById("demo")!.hidden) teken();
}

export function startDemo() {
  const demo = document.getElementById("demo")!;
  let opener: HTMLElement | null = null;
  const pagina = [...document.body.children].filter((el): el is HTMLElement => el instanceof HTMLElement && !el.contains(demo) && el.tagName !== "SCRIPT");

  const wissel = () => {
    const open = location.hash === "#demo";
    if (open === !demo.hidden) return;
    demo.hidden = !open;
    document.documentElement.classList.toggle("demo-open", open);
    // De pagina eronder is dan niet bereikbaar met tab of schermlezer.
    pagina.forEach((el) => (el.inert = open));
    if (open) {
      tel("demo");
      teken(true);
    } else opener?.focus({ preventScroll: true });
  };
  // De demo hangt aan #demo in het adres, zodat de terugknop van de telefoon
  // hem sluit in plaats van de hele pagina te verlaten.
  document.addEventListener("click", (e) => {
    const link = (e.target as HTMLElement).closest<HTMLElement>('a[href="#demo"]');
    if (link) opener = link;
  });
  window.addEventListener("hashchange", wissel);
  const sluit = () => {
    history.replaceState(null, "", location.pathname + location.search);
    wissel();
  };
  demo.addEventListener("click", (e) => {
    const doel = e.target as HTMLElement;
    if (doel.closest("[data-sluit]")) return sluit();
    const tab = doel.closest<HTMLElement>("[data-tab]");
    if (tab) return ga(tab.dataset.tab as Scherm);
    const knop = doel.closest<HTMLElement>("[data-act]");
    if (!knop) return;
    const act = knop.dataset.act!;
    doe(act);
    // Na opnieuw tekenen staat de focus weer op dezelfde knop.
    if (document.activeElement === document.body) wortel().querySelector<HTMLElement>(`[data-act="${act}"]`)?.focus({ preventScroll: true });
  });
  demo.addEventListener("input", (e) => {
    const el = e.target as HTMLInputElement;
    if (el.dataset.schuif === undefined) return;
    const i = Number(el.dataset.schuif);
    concept[i] = Number(el.value);
    document.getElementById(`o${i}`)!.textContent = komma(concept[i]!);
    document.getElementById("d-gem")!.textContent = String(gemiddeld(concept));
  });
  demo.addEventListener("submit", (e) => {
    e.preventDefault();
    const s = speler(gekozen);
    s.cijfers = [...concept];
    s.rapport = 0;
    s.notitie = (document.getElementById("d-note") as HTMLTextAreaElement).value.trim();
    af("rapport");
    ga("speler", s.id);
    meld(`Rapport opgeslagen. ${s.ouder.split(" ")[0]} kan het nu bekijken.`);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !demo.hidden) sluit();
  });
  wissel();
}
