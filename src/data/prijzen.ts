// De basis en de uitbreidingen van PlayerPath. Prijzen zijn sinds
// 30-12-2026 op aanvraag: er staat bewust nergens op de site een bedrag.
// Alles wat het aanbod toont leest van hier.

export const basis = {
  naam: "PlayerPath Basis",
  omschrijving: "Alles om je school te runnen, zonder Excel en losse appjes.",
  punten: [
    "Online inschrijven met je eigen link",
    "iDEAL, automatische incasso en facturen",
    "Herinneringen en storno's automatisch",
    "Ledenbeheer met rollen",
    "Rooster, trainers en aanwezigheid",
    "Mededelingen aan ouders en groepen",
    "App op de telefoon voor ouders en trainers",
    "Spelersrapporten en ontwikkeling per speler",
    "Exports en financieel werkboek",
  ],
};

export const uitbreidingen = [
  {
    id: "spelerskaarten",
    naam: "Spelerskaarten",
    omschrijving: "Een kaart met levels en badges die meegroeit met elk rapport, voor de speler en zijn ouders.",
    punten: [
      "Spelerskaart met levels en badges",
      "Prestatie- of inzetkaart",
      "Doelen per speler",
      "Tijdlijn voor ouders",
    ],
  },
  {
    id: "huisstijl",
    naam: "Eigen logo en kleuren",
    omschrijving: "PlayerPath onder de naam van je eigen school.",
    punten: ["Je logo en merkkleur", "Je eigen domein", "Mails uit naam van je school"],
  },
  {
    id: "vestigingen",
    naam: "Extra vestiging",
    omschrijving: "Meerdere locaties of scholen onder één account.",
    punten: ["Eén account voor al je vestigingen"],
  },
] as const;
