// Données relevées à la main (mises à jour chaque samedi). Les prix en direct viennent des widgets TradingView.
window.DATA = {
  miseAJour: "12 décembre 2026",
  fermeture: "vendredi 11 décembre 2026",

  // Détroit d'Ormuz — hormuz.now (comptage AIS) et IMF PortWatch
  ormuzPeriodes: [
    { libelle: "1 jour (11 déc.)", observe: 8, normal: 85 },
    { libelle: "7 derniers jours", observe: 100, normal: 594 },
    { libelle: "30 derniers jours", observe: 244, normal: 2544 }
  ],
  ormuzNormalParJour: 85,
  ormuzMensuel: [
    { mois: "janv.", v: 58.5 }, { mois: "févr.", v: 78.3 }, { mois: "mars", v: 3.2 },
    { mois: "avr.", v: 7.1 }, { mois: "mai", v: 3.9 }, { mois: "juin", v: 12.9 },
    { mois: "juil.", v: 10.2 }, { mois: "août", v: 4.7 }, { mois: "sept.", v: 3.6 },
    { mois: "oct.", v: 3.8 }, { mois: "nov.*", v: 7.0 }, { mois: "déc.*", v: 11.7 }
  ],
  ormuzQuotidien: [
    ["21 nov", 14], ["22 nov", 3], ["23 nov", 6], ["24 nov", 5], ["25 nov", 6], ["26 nov", 2], ["27 nov", 8],
    ["28 nov", 5], ["29 nov", 5], ["30 nov", 9], ["1 déc", 9], ["2 déc", 10], ["3 déc", 8], ["4 déc", 3],
    ["5 déc", 5], ["6 déc", 7], ["7 déc", 13], ["8 déc", 22], ["9 déc", 38], ["10 déc", 6], ["11 déc", 8]
  ],

  // Exportations de pétrole 2025, milliers de barils/jour (brut + produits) — OPEP via Visual Capitalist
  exportateurs: [
    ["États-Unis", 10714], ["Arabie saoudite", 7915], ["Russie", 6634], ["Canada", 4129],
    ["Émirats arabes unis", 3901], ["Irak", 3478], ["Koweït", 2409], ["Brésil", 2353],
    ["Pays-Bas", 2111], ["Iran", 2083], ["Norvège", 2005], ["Nigeria", 1633],
    ["Singapour", 1631], ["Kazakhstan", 1587], ["Inde", 1386], ["Corée du Sud", 1372],
    ["Chine", 1322], ["Libye", 1285], ["Oman", 1136], ["Malaisie", 1014]
  ],

  // Moyennes mensuelles 2026 (fxrates.com) — décembre partiel (début du mois)
  devises: {
    mois: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
    usdcad: [1.3779, 1.3651, 1.3712, 1.3751, 1.3730, 1.4036, 1.4118, 1.3908, 1.3961, 1.4140, 1.4194, 1.4268],
    eurusd: [1.1738, 1.1824, 1.1558, 1.1706, 1.1673, 1.1518, 1.1417, 1.1593, 1.1513, 1.1202, 1.1064, 1.0851],
    eurcad: [1.6173, 1.6140, 1.5848, 1.6097, 1.6027, 1.6165, 1.6119, 1.6123, 1.6073, 1.5839, 1.5703, 1.5482]
  }
};
