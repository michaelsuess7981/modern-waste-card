# Moderner Abfallkalender (Home Assistant Custom Card)

Eine animierte Lovelace-Karte im Glassmorphism-Design für Home Assistant, die Termine direkt aus einer Kalender-Entität ausliest.

## Features
- Automatische Ermittlung der nächsten anstehenden Abholung (Hero-Karte mit Countdown)
- Animierte Vektorgrafiken (Deckelklappern & Wackeln bei Abholung heute/morgen)
- Abhak-Funktion per Klick („Tonne steht draußen“ – gespeichert pro Termin)
- Visueller Konfigurations-Editor inklusive anpassbarer Suchbegriffe

## Installation über HACS
1. Öffne **HACS** in Home Assistant.
2. Klicke oben rechts auf das Drei-Punkte-Menü -> **Benutzerdefinierte Repositories**.
3. Füge die URL dieses GitHub-Repositories hinzu und wähle als Typ **Dashboard** (bzw. *Lovelace*).
4. Suche nach **Moderner Abfallkalender** und klicke auf **Herunterladen**.

## Konfiguration
Die Karte kann komplett über den visuellen Editor eingerichtet werden oder per YAML:

```yaml
type: custom:modern-waste-card
entity: calendar.abfallkalender
days_ahead: 45
