# 🗑️ Moderner Abfallkalender (`modern-waste-card`)

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg?style=for-the-badge)](https://github.com/hacs/integration)
[![GitHub Release](https://img.shields.io/github/v/release/DEIN-BENUTZERNAME/modern-waste-card?style=for-the-badge&color=green)](https://github.com/DEIN-BENUTZERNAME/modern-waste-card/releases)
[![License](https://img.shields.io/github/license/DEIN-BENUTZERNAME/modern-waste-card?style=for-the-badge)](LICENSE)

Eine moderne, animierte Lovelace-Karte im Glassmorphism-Design für **Home Assistant**. Die Karte liest anstehende Abholtermine direkt aus einer bestehenden Kalender-Entität (z. B. *Waste Collection Schedule*, Google Kalender oder lokale Kalender) aus – ganz ohne zusätzliche Template-Sensoren oder Hilfs-Entitäten.

<!-- Optional: Füge hier einen Screenshot oder ein GIF aus deinem Dashboard ein -->
<!-- ![Vorschau der Karte](docs/preview.png) -->

---

## ✨ Features

* **Hero-Karte für die nächste Abholung:** Hebt den allerersten anstehenden Termin mit großem Countdown (`HEUTE`, `MORGEN` oder `in X Tagen`), Wochentag und farblich passendem Verlauf hervor.
* **Übersichts-Grid:** Zeigt alle konfigurierten Abfallarten chronologisch sortiert im 2-Spalten-Raster an.
* **Dynamische SVG-Animationen:**
  * Mülltonnen (`bin`) besitzen einen separaten Deckel, der bei Abholung *heute* oder *morgen* animiert auf- und zuklappt.
  * Der Gelbe Sack (`bag`) wird als eigener zugebundener Sack dargestellt.
* **Abhak-Funktion („Tonne steht draußen“):** Ein Tippen auf die Hero-Karte oder eine Kachel markiert den jeweiligen Termin als erledigt (`✓ Steht draußen`), stoppt die Wackel-Animation und speichert den Status lokal im Browser (`localStorage`) für genau dieses Datum.
* **Direkter Kalenderzugriff:** Über das Kalender-Symbol oben rechts (oder Doppelklick auf die Hero-Karte) öffnet sich der native Home-Assistant-Kalenderdialog (`more-info`).
* **Visueller Konfigurations-Editor:** Kalender-Entität, Vorschau-Zeitraum sowie eigene Suchbegriffe und Namen lassen sich direkt über die Home-Assistant-Oberfläche anpassen.

---

## 📦 Installation

### Option 1: Über HACS (Empfohlen)

1. Öffne **HACS** in deinem Home Assistant.
2. Klicke oben rechts auf das **Drei-Punkte-Menü** -> **Benutzerdefinierte Repositories**.
3. Füge die URL dieses GitHub-Repositories hinzu:
   ```text
   [https://github.com/DEIN-BENUTZERNAME/modern-waste-card](https://github.com/DEIN-BENUTZERNAME/modern-waste-card)
   ```
4. Wähle als Kategorie **Dashboard** (bzw. *Lovelace*) und klicke auf **Hinzufügen**.
5. Suche in HACS nach **Moderner Abfallkalender** und klicke auf **Herunterladen**.
6. Lade das Browserfenster einmal neu (`Strg + F5`).

### Option 2: Manuelle Installation

1. Lade die Datei `modern-waste-card.js` aus dem aktuellen [Release](https://github.com/DEIN-BENUTZERNAME/modern-waste-card/releases) herunter.
2. Kopiere die Datei in deinen Home-Assistant-Ordner `/config/www/`.
3. Gehe in Home Assistant auf **Einstellungen** -> **Dashboards** -> **Drei Punkte oben rechts** -> **Ressourcen**.
4. Klicke auf **+ Ressource hinzufügen**:
   * **URL:** `/local/modern-waste-card.js`
   * **Ressourcentyp:** `JavaScript-Modul`

---

## ⚙️ Konfiguration

Die Karte kann vollständig über den **visuellen Dashboard-Editor** eingerichtet werden. Alternativ steht dir der YAML-Modus zur Verfügung.

### Minimale Konfiguration

```yaml
type: custom:modern-waste-card
entity: calendar.abfallkalender
```

### Hauptoptionen

| Option | Typ | Standard | Pflicht | Beschreibung |
| :--- | :--- | :--- | :---: | :--- |
| `type` | `string` | – | **Ja** | Muss `custom:modern-waste-card` sein. |
| `entity` | `string` | – | **Ja** | Entity-ID deines Abfallkalenders (z. B. `calendar.abfallkalender`). |
| `days_ahead` | `number` | `45` | Nein | Zeitraum in Tagen, wie weit im Voraus Termine aus dem Kalender abgerufen werden (14–90). |
| `categories` | `object` / `list` | *Defaults* | Nein | Optionale Anpassung der Abfallarten (Suchbegriffe, Namen, Farben, Grafiktyp). |

---

## 🎨 Erweiterte Konfiguration (`categories`)

Standardmäßig erkennt die Karte folgende vier Abfallarten anhand ihrer Kalendereinträge (Groß-/Kleinschreibung wird ignoriert):

| Schlüssel (`key`) | Anzeigename | Standard-Suchbegriffe | Grafiktyp | Farbe |
| :--- | :--- | :--- | :--- | :--- |
| `gelber_sack` | Gelber Sack | `gelber sack` | `bag` (Sack) | Gelb (`#eab308`) |
| `biomuell` | Biomüll | `biotonne` | `bin` (Tonne) | Braun (`#92400e`) |
| `papier` | Papier | `papier` | `bin` (Tonne) | Blau (`#2563eb`) |
| `restmuell` | Restmüll | `restmuelltonne`, `restmüll` | `bin` (Tonne) | Grau (`#475569`) |

### 1. Einzelne Standard-Kategorien überschreiben (Objekt-Syntax)

Wenn dein Entsorger im Kalender andere Bezeichnungen verwendet (z. B. *„Blaue Tonne“* statt *„Papier“* oder *„Gelbe Tonne“* statt *„Gelber Sack“*), kannst du gezielt einzelne Kategorien anpassen:

```yaml
type: custom:modern-waste-card
entity: calendar.abfallkalender
days_ahead: 60
categories:
  gelber_sack:
    name: Wertstofftonne
    keywords: gelber sack, gelbe tonne, wertstoff
    type: bin
    color: '#eab308'
    lid_color: '#ca8a04'
  biomuell:
    name: Biotonne
    keywords: biotonne, biomüll, braune tonne, grünschnitt
    color: '#15803d'
    lid_color: '#166534'
  papier:
    name: Altpapier
    keywords: papier, blaue tonne, karton
  restmuell:
    name: Restabfall
    keywords: restmuelltonne, restmüll, schwarze tonne
```

#### Verfügbare Optionen pro Kategorie

* **`name`**: Der angezeigte Titel auf der Karte.
* **`keywords`**: Kommagetrennte Liste oder YAML-Liste von Suchbegriffen, die im Kalendertitel (`summary`) vorkommen müssen.
* **`type`**: Grafikstil – entweder `bin` (klassische Mülltonne mit klappbarem Deckel) oder `bag` (zugebundener Müllsack).
* **`color`**: Hauptfarbe der Tonne/des Sacks sowie des Hero-Hintergrunds als Hex-Code (z. B. `'#2563eb'`).
* **`lid_color`**: Farbe des Tonnendeckels bzw. Schattenfarbe beim Sack.

### 2. Komplett eigene Abfallarten definieren (Listen-Syntax)

Falls du zusätzliche oder abweichende Abfallarten benötigst (z. B. *Altglas*, *Sperrmüll* oder *Schadstoffmobil*), kannst du `categories` als Liste übergeben. In diesem Fall werden ausschließlich die von dir definierten Einträge verwendet:

```yaml
type: custom:modern-waste-card
entity: calendar.abfallkalender
days_ahead: 45
categories:
  - key: rest
    name: Restmüll
    keywords: restmüll, schwarze tonne
    color: '#475569'
    lid_color: '#334155'
    type: bin
  - key: bio
    name: Biomüll
    keywords: bio
    color: '#92400e'
    lid_color: '#78350f'
    type: bin
  - key: wertstoff
    name: Gelber Sack
    keywords: gelber sack, wertstoff
    color: '#eab308'
    lid_color: '#ca8a04'
    type: bag
  - key: papier
    name: Papiertonne
    keywords: papier
    color: '#2563eb'
    lid_color: '#1d4ed8'
    type: bin
  - key: glas
    name: Altglas
    keywords: glas, glascontainer
    color: '#0d9488'
    lid_color: '#0f766e'
    type: bin
```

---

## 🛠️ Fehlerbehebung

* **„Keine passenden Termine gefunden“ wird angezeigt:**
  * Prüfe in Home Assistant unter *Entwicklerwerkzeuge -> Zustände* oder im Kalender-Tab, wie deine Kalendereinträge exakt benannt sind.
  * Passe die `keywords` im UI-Editor oder per YAML an deine Kalendertitel an.
  * Erhöhe `days_ahead` (z. B. auf `60`), falls eine Tonne nur alle 4–6 Wochen geleert wird.
* **Änderungen nach einem Update sind nicht sichtbar:**
  * Leere den Browser-Cache (`Strg + F5`) bzw. setze in der Home-Assistant-App unter *Einstellungen -> Companion-App -> Debugging* den **Frontend-Cache** zurück.

---

## 🤝 Mitwirken & Probleme melden

Fehler gefunden oder eine Idee für ein neues Feature? Erstelle gerne ein [Issue](https://github.com/DEIN-BENUTZERNAME/modern-waste-card/issues) oder reiche einen Pull Request ein.

---

## 📄 Lizenz

Dieses Projekt steht unter der [MIT-Lizenz](LICENSE).
