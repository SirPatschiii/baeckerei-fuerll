# Projektkontext

## Worum es geht

Relaunch der Website der **Bäckerei-Konditorei Reinhard Fürll** – http://www.baeckereifuerll.de.

- Hauptgeschäft: Hauptstraße 32, 74928 Hüffenhardt, Tel. 06268 223
- Filiale: Theodor-Heuss-Straße 20, 74855 Haßmersheim, Tel. 06266 7788
- Instagram: [@baeckerei_fuerll](https://www.instagram.com/baeckerei_fuerll/)

Ziel: Aus der veralteten Baukasten-Seite eine moderne, schnelle, mobilfreundliche Website für eine kleine Handwerksbäckerei machen.

## Beteiligte

- **Inhaber der Bäckerei:** Reinhard Fürll (Vater des Entwicklers) – liefert Inhalte, entscheidet fachlich.
- **Entwickler:** Sohn des Inhabers, Studium angewandte Informatik. Pflegt die Seite vorerst selbst im Code, reviewt und merged alle PRs.

## Analyse der alten Website (Stand 01.12.2026)

**Technik**
- Telekom Homepagedesigner (CM4all-Baukasten), Domain bei der Telekom.
- Kein HTTPS.
- Kein Viewport-Meta-Tag; stattdessen eigene `/mobile/`-Version mit Darstellungsfehlern (überlappende Texte im Cookie-Banner, Begrüßung füllt den ersten Bildschirm).
- Google-Maps-Einbettung nur nach Cookie-Zustimmung, sonst zwei leere „Externe Inhalte“-Kästen.
- Kaputter Datenschutz-Link (`link:/Impressum/...`), viele leere Absätze.

**Seiten und URLs** (für spätere 301-Weiterleitungen)
- `/` bzw. `/Home` – Startseite
- `/Aktuell` – Produktneuheiten und Bildergalerie
- `/Allergien-und-Co` – Allergien und Unverträglichkeiten
- `/Brotkalender` – Brot- und Brötchenkalender
- `/ImpressumDatenschutzerklaerung` – Impressum und Datenschutz

**Inhaltliche Stärken, die auf der alten Seite untergehen**
- Handwerk: Vorteige, eigene Sauerteige (u. a. 3-Stufen-Sauerteig), lange Teigruhe, Backferment.
- Dinkelbackwaren komplett ohne Weizenmehl (blaue Preisschilder).
- Angebot für Allergiker: gluten-, hefe-, laktose-, weizenfrei; glutenfreies Brot auf Bestellung; Backwarenlisten im Laden.
- Regionalität (Zutaten aus der Region, Unterstützung von Vereinen, Kirchengemeinden, Tafel Mosbach).
- Nachhaltigkeit: Ökostrom (Wasserkraft), 22-kW-Solaranlage (~19.000 kWh/Jahr), Abwärmenutzung der Backöfen, elektronische Thermostate, LED, gebrauchter E-Transporter seit Sept. 2025.
- 30 % Rabatt 30 Minuten vor Ladenschluss (gegen Lebensmittelverschwendung).
- Torten (Hochzeits- und Festtagstorten) – bisher nur als Galerie, verdient eine eigene Seite.

## Inhaltsquellen

- Texte, Öffnungszeiten und Brotkalender wurden am 01.12.2026 von der alten Website übernommen.
- Produktbeschreibungen („Aktuell“), Allergien-Seite und Impressum wurden am 01.12.2026 übernommen (Texte überarbeitet, siehe decisions.md). Die Datenschutzerklärung wurde neu geschrieben, da die alte auf den Telekom-Baukasten (Cookies) zugeschnitten war.
- **Noch nicht übernommen:** Fotos und Bildergalerien (Torten, Brote). Logo liegt seit 02.12.2026 vor (JPG, `src/assets/logo/source/`).
- Kontakt laut altem Impressum: E-Mail baeckereifuerll@t-online.de, USt-ID DE 144052985, Handwerkskammer Mannheim Rhein-Neckar-Odenwald.
- Fotos liegen bisher nur auf der alten Website – Originaldateien beim Inhaber erfragen. Vom Logo gibt es kein SVG.
