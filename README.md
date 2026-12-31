# Gassenlicht

Sonne und Schatten in der Stadt für Fotografen: Wann fällt die Sonne auf eine Fassade, von welcher Seite kommt sie, und in welcher Reihenfolge läuft man seine Motive am besten ab?

**App öffnen:** https://guitoli1.github.io/Gassenlicht/

## Was die App zeigt

- **Karte:** Häuser, Gassen und Plätze mit dem Schatten zur gewählten Uhrzeit. Wände in der Sonne sind orange.
- **Motiv:** Hauswand oder Platz antippen. Zu sehen sind Sonnenzeiten mit Spanne, lohnende Zeiten, alle Seiten des Hauses und die Sonne übers ganze Jahr.
- **Vor Ort:** Blick vom Gehweg in 3D mit Brennweite, Hoch- oder Querformat und Abstand zur Fassade.
- **Tour:** gemerkte Motive in der besten Reihenfolge, mit Gehzeit und Wolkenvorhersage.
- **Tag:** Sonnenaufgang, blaue Stunde, warmes Licht, Wolken für sieben Tage.
- **Häuser:** Höhe eines Hauses oder aller geschätzten Häuser ändern.

Die Schwester-Apps: [Gratlicht](https://guitoli1.github.io/Gratlicht/) (Sonne, Mond und Sterne in den Bergen) und [Gratflug](https://guitoli1.github.io/Gratflug/) (Drohnenfotos).

## Genauigkeit

Der Sonnenstand stimmt auf die Minute. Viele Haushöhen fehlen in OpenStreetMap und sind geschätzt, deshalb steht bei jedem Motiv eine Spanne. Bäume, Erker, Türme und Markisen fehlen meist. In engen Gassen können die Zeiten deutlich abweichen.

## Technik

Eine einzige Datei `index.html` ohne Bauschritt, dazu `sw.js` für unterwegs ohne Empfang. Motive, Haushöhen und Einstellungen bleiben auf dem Gerät.

## Quellen

- Häuser, Straßen, Namen: [OpenFreeMap](https://openfreemap.org/), © [OpenMapTiles](https://www.openmaptiles.org/), Data from [OpenStreetMap](https://www.openstreetmap.org/copyright)
- Gelände: [Tilezen/Mapzen Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)
- Ortssuche: Nominatim, © OpenStreetMap-Mitwirkende
- Wolken: [Open-Meteo](https://open-meteo.com/) (CC BY 4.0)
- Schrift: Sofia Sans (SIL Open Font License)
- Dachflächen: earcut (ISC-Lizenz, © Mapbox)
