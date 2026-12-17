// Prijzen van PlayerPath, excl. btw. Basis naar 55 euro op 17-12-2026;
// uitbreidingen ongewijzigd sinds 16-12-2026:
// één basispakket plus losse uitbreidingen.
// Alles wat een prijs toont (tarieven, vragen, gegevens voor Google) leest
// van hier, zodat een prijswijziging maar op één plek hoeft.

export const basis = {
  naam: "PlayerPath Basis",
  prijs: 55,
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
    prijs: 15,
    eenheid: "per maand",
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
    prijs: 15,
    eenheid: "per maand",
    omschrijving: "PlayerPath onder de naam van je eigen school.",
    punten: ["Je logo en merkkleur", "Je eigen domein", "Mails uit naam van je school"],
  },
  {
    id: "vestigingen",
    naam: "Extra vestiging",
    prijs: 25,
    eenheid: "per vestiging per maand",
    omschrijving: "Meerdere locaties of scholen onder één account.",
    punten: ["Eén account voor al je vestigingen"],
  },
] as const;

export const spelerskaartenPrijs = uitbreidingen[0].prijs;
