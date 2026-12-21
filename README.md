# Kettlebell 15 (Nederlandse versie)

Een trainingsapp (PWA) voor het kettlebellplan van 15 minuten van
[George Thomas: „The Only 15 Minute Kettlebell Plan You Need For 2026"](https://www.youtube.com/watch?v=_OGfNfb8Gcg).

Dit is een Nederlandse vertaling van [tho19b-oss/kettlebell-15](https://github.com/tho19b-oss/kettlebell-15).
Alle eer voor de app gaat naar de oorspronkelijke maker. Alleen de teksten in de app zijn vertaald;
`PRODUCT.md`, `DESIGN.md` en de opmerkingen in de code zijn nog in het Duits.

## Het programma

| | Workout A: kracht | Workout B: conditie en power |
|---|---|---|
| **Oefeningen** | Front squat · clean & press · row | Swings · thrusters |
| **Vorm** | Circuit × 3 rondes, 90 s rust na elke ronde | EMOM (14 min) **of** intervallen (7 rondes) |
| **Herhalingen** | 8–12 · 6–12 · 10–15 | EMOM: 15–20 swings / 5–6 thrusters |

- **3 trainingen per week, standaard ma / wo / vr**, met minstens 24 uur (liefst 48 uur) rust ertussen.
  Train je op een andere dag (bijv. dinsdag), dan telt dat als de volgende training van de week
  en schuift de rest mee: woensdag wordt dan een rustdag.
- **Rotatie van 2 weken:** week 1 = A·B·A, week 2 = B·A·B
- Maar 1 kettlebell? Zet in de instellingen het aantal op 1. De app toont dan de varianten
  voor 1 kettlebell (goblet squat, eenarmig roeien, …)

## Op je telefoon zetten

1. Open de GitHub Pages-link van deze repository in **Safari** op je iPhone.
2. Tik op het deelicoon en kies **"Zet op beginscherm"**.

De app werkt daarna als een gewone app, ook zonder internet. Je gegevens blijven op je telefoon;
maak af en toe een back-up via Instellingen → Exporteren.

## Lokaal starten

Gewone HTML/CSS/JS, geen build nodig: `python3 -m http.server 8080` en open http://localhost:8080.
