// Telt per school: link geopend, filmpje gestart, demo geopend en wat ze in de
// demo doen. Alleen links die wij zelf stuurden (een bekende code) tellen mee.
//
// Niet geteld: jezelf (open één keer met &ik=1 erachter), automatische
// browsers en het voorbeeldplaatje van WhatsApp. Dat laatste draait geen
// JavaScript en komt hier dus nooit.
const ADRES = "https://formulier.sitefront.nl/pp-teller.php";
const STIL = 30 * 60 * 1000;

let slug = "";
let aan = false;
const wachtrij: string[] = [];

function stuur(wat: string) {
  if (!slug) return;
  try {
    const sleutel = `pp_${wat}_${slug}`;
    const vorige = Number(sessionStorage.getItem(sleutel) ?? 0);
    if (Date.now() - vorige < STIL) return;
    sessionStorage.setItem(sleutel, String(Date.now()));
    void fetch(ADRES, { method: "POST", keepalive: true, body: `${wat}:${slug}` }).catch(() => {});
  } catch {
    /* Geen opslag of geen verbinding: de pagina werkt gewoon door. */
  }
}

export function tel(wat: string) {
  if (aan) stuur(wat);
  else wachtrij.push(wat);
}

export function startTeller(bekend: string) {
  try {
    if (/[?&]ik=1/.test(location.search)) localStorage.setItem("pp_ik", "1");
    if (location.hostname !== "playerpath.nl" || navigator.webdriver || localStorage.getItem("pp_ik")) return;
  } catch {
    return;
  }
  slug = bekend;
  // Drie seconden wachten: per ongeluk tikken en meteen terug is geen bezoek.
  setTimeout(() => {
    aan = true;
    stuur("open");
    wachtrij.splice(0).forEach(stuur);
  }, 3000);
}
