// Haalt de schoolnaam bij de code in de link (/voor/?code-van-de-school).
//
// De lijst staat versleuteld in /voor/namen.json: wie het bestand opent ziet
// geen scholen. Alleen met de juiste code uit de link komt er een naam uit.
// Een onbekende code geeft niets terug, dus niemand kan er zelf tekst in zetten.
const tekst = new TextEncoder();

async function hash(s: string) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", tekst.encode(s)));
}

export function codeUitLink(): string {
  const eerste = location.search.slice(1).split("&")[0] ?? "";
  return /^[a-z0-9-]{2,80}$/.test(eerste) ? eerste : "";
}

const basis = import.meta.env.BASE_URL.replace(/\/$/, "");
const NIETS = { naam: "", sleutel: "" };

// Scholen die Michael of Mika er later zelf bij zetten, staan niet in namen.json.
// Die naam komt van dezelfde plek als de teller.
async function vraagServer(code: string) {
  const r = await fetch(`https://formulier.sitefront.nl/pp-teller.php?school=${code}`);
  if (!r.ok) return NIETS;
  const { naam = "", sleutel = "" } = await r.json();
  return { naam: String(naam), sleutel: String(sleutel) };
}

export async function zoekSchool(code: string): Promise<{ naam: string; sleutel: string }> {
  if (!code) return NIETS;
  try {
    const lijst: Record<string, string> = await (await fetch(`${basis}/voor/namen.json`)).json();
    const id = Array.from((await hash(`pp1:${code}`)).slice(0, 6), (b) => b.toString(16).padStart(2, "0")).join("");
    const dicht = lijst[id];
    if (!dicht) return await vraagServer(code);
    const bytes = Uint8Array.from(atob(dicht), (c) => c.charCodeAt(0));
    const stroom = new Uint8Array([...(await hash(`pp2:${code}`)), ...(await hash(`pp3:${code}`)), ...(await hash(`pp4:${code}`)), ...(await hash(`pp5:${code}`))]);
    const [naam = "", sleutel = ""] = new TextDecoder().decode(bytes.map((b, i) => b ^ stroom[i]!)).split("\n");
    return { naam, sleutel };
  } catch {
    return NIETS;
  }
}

/** Ontsleutelt de foto van de oprichters. Geeft een lokaal adres terug, of niets. */
export async function openFoto(sleutel: string): Promise<string> {
  try {
    const ruw = Uint8Array.from(atob(sleutel), (c) => c.charCodeAt(0));
    const k = await crypto.subtle.importKey("raw", ruw, "AES-GCM", false, ["decrypt"]);
    const dicht = new Uint8Array(await (await fetch(`${basis}/voor/foto.bin`)).arrayBuffer());
    const open = await crypto.subtle.decrypt({ name: "AES-GCM", iv: dicht.slice(0, 12) }, k, dicht.slice(12));
    return URL.createObjectURL(new Blob([open], { type: "image/webp" }));
  } catch {
    return "";
  }
}
