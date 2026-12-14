# 🗑️ Moderner Abfallkalender (`modern-waste-card`)

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg?style=for-the-badge)](https://github.com/hacs/integration)
[![GitHub Release](https://img.shields.io/github/v/release/DEIN-BENUTZERNAME/modern-waste-card?style=for-the-badge&color=green)](https://github.com/DEIN-BENUTZERNAME/modern-waste-card/releases)
[![License](https://img.shields.io/github/license/DEIN-BENUTZERNAME/modern-waste-card?style=for-the-badge)](LICENSE)

Eine moderne, animierte Lovelace-Karte im Glassmorphism-Design für **Home Assistant**. Die Karte liest anstehende Abholtermine direkt aus einer bestehenden Kalender-Entität aus – ganz ohne zusätzliche Template-Sensoren oder Hilfs-Entitäten.

<!-- Optional: Füge hier später einen Screenshot oder ein GIF aus deinem Dashboard ein -->
<!-- ![Vorschau der Karte](docs/preview.png) -->

---

## ✨ Features

* **Hero-Karte für die nächste Abholung:** Hebt den allerersten anstehenden Termin mit großem Countdown (`HEUTE`, `MORGEN` oder `in X Tagen`), Wochentag und farblich passendem Verlauf hervor.
* **Übersichts-Grid:** Zeigt alle konfigurierten Abfallarten chronologisch sortiert im 2-Spalten-Raster an.
* **Dynamische SVG-Animationen:**
  * Mülltonnen (`bin`) besitzen einen separaten Deckel, der bei Abholung *heute* oder *morgen* animiert auf- und zuklappt.
  * Der Gelbe Sack (`bag`) wird als eigener zugebundener Sack dargestellt.
* **Abhak-Funktion („Tonne steht draußen“):** Ein Tippen auf die Hero-Karte oder eine Kachel markiert den jeweiligen Termin als erledigt (`✓ Steht draußen`), stoppt die Wackel-Animation und speichert den Status im `localStorage` für genau dieses Datum.
* **Direkter Kalenderzugriff:** Über das Kalender-Symbol oben rechts (oder Doppelklick) öffnet sich der native Home-Assistant-Kalenderdialog (`more-info`).
* **Visueller Konfigurations-Editor:** Kalender-Entität, Vorschau-Zeitraum sowie eigene Suchbegriffe und Namen lassen sich direkt über die Home-Assistant-Oberfläche anpassen.

---

## 📦 Installation

### Option 1: Über HACS (Empfohlen)

1. Öffne **HACS** in deinem Home Assistant.
2. Klicke oben rechts auf das **Drei-Punkte-Menü** -> **Benutzerdefinierte Repositories**.
3. Füge die URL dieses GitHub-Repositories hinzu:
   ```text
   [https://github.com/DEIN-BENUTZERNAME/modern-waste-card](https://github.com/DEIN-BENUTZERNAME/modern-waste-card)
