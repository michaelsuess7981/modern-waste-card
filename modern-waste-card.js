const TRANSLATIONS = {
  de: {
    localeTag: 'de-DE',
    nextPickup: 'Nächste Abholung',
    today: 'HEUTE',
    tomorrow: 'MORGEN',
    inDays: (n) => `in ${n} Tagen`,
    ackedBadge: '✓ Steht draußen',
    hintAck: 'Tippen, wenn Tonne draußen steht',
    hintReset: 'Tippen zum Zurücksetzen',
    hintPreview: 'Vorschau-Ansicht',
    openCalendar: 'Vollständigen Kalender öffnen',
    noEvents: 'Keine passenden Termine gefunden',
    calendarLabel: 'Kalender',
    errorPrefix: 'Kalenderfehler',
    missingEntity: 'Bitte gib deine Kalender-Entität an (z. B. entity: calendar.abfallkalender).',
    cardName: 'Moderner Abfallkalender',
    cardDescription: 'Animierter Abfallkalender mit Mehrsprachigkeit, anpassbaren Suchbegriffen und Abhak-Funktion.',
    editor: {
      entity: 'Abfallkalender-Entität',
      language: 'Sprache',
      langAuto: 'Automatisch (Home Assistant)',
      daysAhead: 'Vorschau-Zeitraum (Tage im Voraus)',
      daysSuffix: (n) => `${n} Tage`,
      customTitle: 'Optionale Suchbegriffe, Darstellung & Namen anpassen',
      customHint: 'Leer lassen für Standardwerte. Mehrere Suchbegriffe mit Komma trennen.',
      namePlaceholder: (defName) => `Name (${defName})`,
      keywordsPlaceholder: (kws) => `Suchbegriffe (${kws.join(', ')})`,
      bagOption: '🛍️ Gelber Sack',
      binOption: '🗑️ Gelbe Tonne',
      yellowGroupTitle: 'Gelber Sack / Gelbe Tonne'
    },
    categories: {
      gelber_sack: { name: 'Gelber Sack', yellowBinName: 'Gelbe Tonne', keywords: ['gelber sack', 'gelbe tonne'] },
      biomuell: { name: 'Biomüll', keywords: ['biotonne'] },
      papier: { name: 'Papier', keywords: ['papier'] },
      restmuell: { name: 'Restmüll', keywords: ['restmuelltonne', 'restmüll'] }
    }
  },
  en: {
    localeTag: 'en-GB',
    nextPickup: 'Next Pickup',
    today: 'TODAY',
    tomorrow: 'TOMORROW',
    inDays: (n) => `in ${n} days`,
    ackedBadge: '✓ Put out',
    hintAck: 'Tap when bin is outside',
    hintReset: 'Tap to reset',
    hintPreview: 'Preview mode',
    openCalendar: 'Open full calendar',
    noEvents: 'No matching pickup events found',
    calendarLabel: 'Calendar',
    errorPrefix: 'Calendar error',
    missingEntity: 'Please specify a calendar entity (e.g. entity: calendar.waste_collection).',
    cardName: 'Modern Waste Calendar',
    cardDescription: 'Animated waste calendar card with multi-language support, custom keywords, and tap-to-acknowledge.',
    editor: {
      entity: 'Waste Calendar Entity',
      language: 'Language',
      langAuto: 'Automatic (Home Assistant)',
      daysAhead: 'Lookahead Window (Days ahead)',
      daysSuffix: (n) => `${n} days`,
      customTitle: 'Optional Keywords, Display Type & Names',
      customHint: 'Leave empty for defaults. Separate multiple keywords with commas.',
      namePlaceholder: (defName) => `Name (${defName})`,
      keywordsPlaceholder: (kws) => `Keywords (${kws.join(', ')})`,
      bagOption: '🛍️ Yellow Bag',
      binOption: '🗑️ Yellow Bin',
      yellowGroupTitle: 'Yellow Bag / Yellow Bin'
    },
    categories: {
      gelber_sack: { name: 'Yellow Bag', yellowBinName: 'Yellow Bin', keywords: ['yellow bag', 'yellow bin', 'gelber sack', 'gelbe tonne'] },
      biomuell: { name: 'Organic Waste', keywords: ['organic', 'green bin', 'garden', 'biotonne'] },
      papier: { name: 'Paper', keywords: ['paper', 'cardboard', 'blue bin', 'papier'] },
      restmuell: { name: 'Residual Waste', keywords: ['residual', 'general', 'black bin', 'grey bin', 'restmuelltonne', 'restmüll'] }
    }
  },
  fr: {
    localeTag: 'fr-FR',
    nextPickup: 'Prochaine collecte',
    today: "AUJOURD'HUI",
    tomorrow: 'DEMAIN',
    inDays: (n) => `dans ${n} jours`,
    ackedBadge: '✓ Sorti',
    hintAck: 'Appuyer si le bac est sorti',
    hintReset: 'Appuyer pour réinitialiser',
    hintPreview: 'Aperçu',
    openCalendar: 'Ouvrir le calendrier complet',
    noEvents: 'Aucune collecte correspondante trouvée',
    calendarLabel: 'Calendrier',
    errorPrefix: 'Erreur calendrier',
    missingEntity: 'Veuillez indiquer une entité calendrier (ex. entity: calendar.dechets).',
    cardName: 'Calendrier des déchets moderne',
    cardDescription: 'Carte de collecte des déchets animée avec prise en charge multilingue.',
    editor: {
      entity: 'Entité calendrier des déchets',
      language: 'Langue',
      langAuto: 'Automatique (Home Assistant)',
      daysAhead: 'Horizon (jours à venir)',
      daysSuffix: (n) => `${n} jours`,
      customTitle: 'Mots-clés, affichage et noms optionnels',
      customHint: 'Laisser vide pour les valeurs par défaut. Séparer les mots-clés par des virgules.',
      namePlaceholder: (defName) => `Nom (${defName})`,
      keywordsPlaceholder: (kws) => `Mots-clés (${kws.join(', ')})`,
      bagOption: '🛍️ Sac jaune',
      binOption: '🗑️ Bac jaune',
      yellowGroupTitle: 'Sac jaune / Bac jaune'
    },
    categories: {
      gelber_sack: { name: 'Sac jaune', yellowBinName: 'Bac jaune', keywords: ['sac jaune', 'bac jaune', 'recyclage', 'gelber sack'] },
      biomuell: { name: 'Biodéchets', keywords: ['bio', 'compost', 'vert', 'biotonne'] },
      papier: { name: 'Papier', keywords: ['papier', 'carton', 'papier'] },
      restmuell: { name: 'Ordures ménagères', keywords: ['ordures', 'résiduel', 'noir', 'restmüll'] }
    }
  },
  es: {
    localeTag: 'es-ES',
    nextPickup: 'Próxima recogida',
    today: 'HOY',
    tomorrow: 'MAÑANA',
    inDays: (n) => `en ${n} días`,
    ackedBadge: '✓ Sacado',
    hintAck: 'Toca si ya está afuera',
    hintReset: 'Toca para restablecer',
    hintPreview: 'Vista previa',
    openCalendar: 'Abrir calendario completo',
    noEvents: 'No se encontraron recogidas coincidentes',
    calendarLabel: 'Calendario',
    errorPrefix: 'Error de calendario',
    missingEntity: 'Indica una entidad de calendario (p. ej. entity: calendar.residuos).',
    cardName: 'Calendario de residuos moderno',
    cardDescription: 'Tarjeta animada del calendario de residuos con soporte multiidioma.',
    editor: {
      entity: 'Entidad del calendario de residuos',
      language: 'Idioma',
      langAuto: 'Automático (Home Assistant)',
      daysAhead: 'Previsión (días por delante)',
      daysSuffix: (n) => `${n} días`,
      customTitle: 'Palabras clave, aspecto y nombres opcionales',
      customHint: 'Déjalo vacío para usar los valores por defecto. Separa varias palabras con comas.',
      namePlaceholder: (defName) => `Nombre (${defName})`,
      keywordsPlaceholder: (kws) => `Palabras clave (${kws.join(', ')})`,
      bagOption: '🛍️ Bolsa amarilla',
      binOption: '🗑️ Contenedor amarillo',
      yellowGroupTitle: 'Bolsa amarilla / Contenedor amarillo'
    },
    categories: {
      gelber_sack: { name: 'Bolsa amarilla', yellowBinName: 'Contenedor amarillo', keywords: ['amarilla', 'envases', 'gelber sack'] },
      biomuell: { name: 'Orgánico', keywords: ['orgánico', 'bio', 'biotonne'] },
      papier: { name: 'Papel', keywords: ['papel', 'cartón', 'papier'] },
      restmuell: { name: 'Resto', keywords: ['resto', 'general', 'restmüll'] }
    }
  }
};

const BASE_VISUAL_STYLES = {
  gelber_sack: { color: '#eab308', lidColor: '#ca8a04', type: 'bag' },
  biomuell: { color: '#92400e', lidColor: '#78350f', type: 'bin' },
  papier: { color: '#2563eb', lidColor: '#1d4ed8', type: 'bin' },
  restmuell: { color: '#475569', lidColor: '#334155', type: 'bin' }
};

function resolveLanguage(hass, configuredLang) {
  const candidate = (configuredLang || hass?.locale?.language || 'de').toLowerCase();
  if (TRANSLATIONS[candidate]) return candidate;
  const shortCode = candidate.split('-')[0];
  if (TRANSLATIONS[shortCode]) return shortCode;
  return 'en';
}

function getDefaultCategoriesForLang(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.de;
  return Object.keys(BASE_VISUAL_STYLES).map((key) => {
    const visual = BASE_VISUAL_STYLES[key];
    const catLang = dict.categories[key] || TRANSLATIONS.de.categories[key];
    return {
      key,
      name: catLang.name,
      yellowBinName: catLang.yellowBinName || catLang.name,
      keywords: [...catLang.keywords],
      ...visual
    };
  });
}

class ModernWasteCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._events = [];
    this._rawEvents = [];
    this._lastFetch = 0;
    this._isFetching = false;
    this._storageKey = 'modern_waste_card_acked';
  }

  static getConfigElement() {
    return document.createElement('modern-waste-card-editor');
  }

  static getStubConfig(hass) {
    const firstCalendar = hass
      ? Object.keys(hass.states).find((eid) => eid.startsWith('calendar.'))
      : null;
    return {
      entity: firstCalendar || 'calendar.abfallkalender',
      days_ahead: 45
    };
  }

  _getLang() {
    return resolveLanguage(this._hass, this.config?.language);
  }

  _getT() {
    return TRANSLATIONS[this._getLang()] || TRANSLATIONS.de;
  }

  setConfig(config) {
    const lang = resolveLanguage(this._hass, config?.language);
    const t = TRANSLATIONS[lang] || TRANSLATIONS.de;
    if (!config?.entity) {
      throw new Error(t.missingEntity);
    }
    this.config = {
      days_ahead: 45,
      ...config
    };
    this._categories = this._buildCategories(this.config.categories, lang);
    if (this._rawEvents.length > 0) {
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      this._events = this._processEvents(this._rawEvents, start);
    }
    this._lastFetch = 0;
    this.render();
    if (this._hass) {
      this._fetchCalendarEvents();
    }
  }

  _buildCategories(customCategories, lang) {
    const defaults = getDefaultCategoriesForLang(lang);
    if (!customCategories) {
      return defaults;
    }

    if (!Array.isArray(customCategories) && typeof customCategories === 'object') {
      return defaults.map((def) => {
        const override = customCategories[def.key];
        if (!override) return def;

        let kw = def.keywords;
        if (typeof override.keywords === 'string') {
          kw = override.keywords.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
        } else if (Array.isArray(override.keywords)) {
          kw = override.keywords.map((s) => String(s).trim().toLowerCase()).filter(Boolean);
        }

        const resolvedType = override.type || def.type;
        let resolvedName = override.name || def.name;
        if (!override.name && def.key === 'gelber_sack' && resolvedType === 'bin') {
          resolvedName = def.yellowBinName;
        }

        return {
          ...def,
          name: resolvedName,
          keywords: kw.length > 0 ? kw : def.keywords,
          color: override.color || def.color,
          lidColor: override.lid_color || override.color || def.lidColor,
          type: resolvedType
        };
      });
    }

    if (Array.isArray(customCategories)) {
      return customCategories.map((c, idx) => {
        let kw = [];
        if (typeof c.keywords === 'string') {
          kw = c.keywords.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
        } else if (Array.isArray(c.keywords)) {
          kw = c.keywords.map((s) => String(s).trim().toLowerCase()).filter(Boolean);
        }
        return {
          key: c.key || `custom_${idx}`,
          name: c.name || `Waste ${idx + 1}`,
          keywords: kw,
          color: c.color || '#64748b',
          lidColor: c.lid_color || c.color || '#475569',
          type: c.type || 'bin'
        };
      });
    }

    return defaults;
  }

  set hass(hass) {
    const prevLang = this._getLang();
    this._hass = hass;
    const nextLang = this._getLang();

    if (this.config && prevLang !== nextLang) {
      this._categories = this._buildCategories(this.config.categories, nextLang);
      if (this._rawEvents.length > 0) {
        const start = new Date();
        start.setHours(0, 0, 0, 0);
        this._events = this._processEvents(this._rawEvents, start);
      }
      this.render();
    }

    const now = Date.now();
    if (!this._isFetching && (now - this._lastFetch > 15 * 60 * 1000)) {
      this._fetchCalendarEvents();
    } else if (!this._renderedOnce) {
      this.render();
    }
  }

  _getAckedMap() {
    try {
      return JSON.parse(localStorage.getItem(this._storageKey) || '{}');
    } catch {
      return {};
    }
  }

  _isAcknowledged(key, dateIso) {
    const map = this._getAckedMap();
    return map[key] === dateIso;
  }

  _toggleAcknowledge(key, dateIso) {
    const map = this._getAckedMap();
    if (map[key] === dateIso) {
      delete map[key];
    } else {
      map[key] = dateIso;
    }
    localStorage.setItem(this._storageKey, JSON.stringify(map));
    this.render();
  }

  _openCalendarDialog(e) {
    if (e) e.stopPropagation();
    const event = new Event('hass-more-info', {
      bubbles: true,
      composed: true
    });
    event.detail = { entityId: this.config.entity };
    this.dispatchEvent(event);
  }

  _getPreviewFallbackEvents() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const cats = this._categories || getDefaultCategoriesForLang(this._getLang());

    return cats.map((cat, idx) => {
      const d = new Date(today);
      d.setDate(today.getDate() + (idx === 0 ? 1 : idx * 3 + 2));
      const dateIso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      return {
        ...cat,
        date: d,
        dateIso,
        diff: idx === 0 ? 1 : idx * 3 + 2,
        isPreview: true
      };
    });
  }

  async _fetchCalendarEvents() {
    if (!this._hass || !this.config) return;
    this._isFetching = true;

    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(end.getDate() + (Number(this.config.days_ahead) || 45));

    try {
      const url = `calendars/${this.config.entity}?start=${start.toISOString()}&end=${end.toISOString()}`;
      const rawEvents = await this._hass.callApi('GET', url);
      this._rawEvents = Array.isArray(rawEvents) ? rawEvents : [];
      this._events = this._processEvents(this._rawEvents, start);
      this._lastFetch = Date.now();
      this._renderedOnce = true;
      this.render();
    } catch (err) {
      console.error('Waste card calendar fetch error:', err);
      if (this.closest('hui-card-preview')) {
        this._events = [];
        this.render();
      } else {
        this.renderError(err.message || JSON.stringify(err));
      }
    } finally {
      this._isFetching = false;
    }
  }

  _classifyEvent(summary) {
    const titel = (summary || '').toLowerCase();
    for (const cat of this._categories) {
      if (cat.keywords.some((kw) => kw && titel.includes(kw))) {
        return cat;
      }
    }
    return null;
  }

  _processEvents(rawEvents, today) {
    const nextByCategory = {};

    rawEvents.forEach((ev) => {
      const category = this._classifyEvent(ev.summary);
      if (!category) return;

      const rawStart = ev.start?.date || ev.start?.dateTime;
      if (!rawStart) return;

      let eventDate;
      if (rawStart.length === 10) {
        const [y, m, d] = rawStart.split('-').map(Number);
        eventDate = new Date(y, m - 1, d);
      } else {
        eventDate = new Date(rawStart);
        eventDate.setHours(0, 0, 0, 0);
      }

      const diff = Math.round((eventDate - today) / (1000 * 60 * 60 * 24));
      if (diff < 0) return;

      const dateIso = `${eventDate.getFullYear()}-${String(eventDate.getMonth() + 1).padStart(2, '0')}-${String(eventDate.getDate()).padStart(2, '0')}`;

      if (!nextByCategory[category.key] || diff < nextByCategory[category.key].diff) {
        nextByCategory[category.key] = {
          ...category,
          date: eventDate,
          dateIso,
          diff
        };
      }
    });

    return Object.values(nextByCategory).sort((a, b) => a.diff - b.diff);
  }

  getBinSVG(type, color, lidColor, isAcked) {
    const checkOverlay = isAcked ? `
      <g class="check-badge">
        <circle cx="74" cy="74" r="18" fill="#10b981" stroke="#ffffff" stroke-width="3" />
        <path d="M66 74 L72 80 L83 68" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
      </g>
    ` : '';

    if (type === 'bag') {
      return `
        <svg viewBox="0 0 100 100" class="waste-illustration">
          <defs>
            <linearGradient id="bagGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${color}" />
              <stop offset="100%" stop-color="${lidColor}" />
            </linearGradient>
          </defs>
          <path d="M40 22 Q50 10 60 22 L56 30 L44 30 Z" fill="${lidColor}" />
          <rect x="42" y="28" width="16" height="4" rx="2" fill="#ffffff" opacity="0.7" />
          <path d="M44 32 C25 42 18 75 28 88 C35 95 65 95 72 88 C82 75 75 42 56 32 Z" fill="url(#bagGrad)" />
          <path d="M35 45 Q30 65 36 80" stroke="rgba(255,255,255,0.4)" stroke-width="4" stroke-linecap="round" fill="none" />
          <path d="M55 55 Q62 70 58 82" stroke="rgba(0,0,0,0.12)" stroke-width="3" stroke-linecap="round" fill="none" />
          ${checkOverlay}
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 100 100" class="waste-illustration">
        <g class="bin-lid">
          <rect x="18" y="22" width="64" height="8" rx="4" fill="${lidColor}" />
          <rect x="38" y="14" width="24" height="8" rx="3" fill="${lidColor}" />
        </g>
        <path d="M24 32 L76 32 L71 84 C70.5 89 67 92 62 92 L38 92 C33 92 29.5 89 29 84 Z" fill="${color}" />
        <path d="M30 37 L35 37 L38 83 L34 83 Z" fill="rgba(255,255,255,0.28)" />
        <rect x="47" y="42" width="6" height="38" rx="3" fill="rgba(0,0,0,0.2)" />
        <rect x="60" y="42" width="6" height="38" rx="3" fill="rgba(0,0,0,0.2)" />
        <circle cx="32" cy="91" r="7" fill="#1e293b" />
        <circle cx="32" cy="91" r="3" fill="#94a3b8" />
        ${checkOverlay}
      </svg>
    `;
  }

  renderError(msg) {
    const t = this._getT();
    this.shadowRoot.innerHTML = `
      <ha-card style="padding: 16px; color: var(--error-color, #ef4444);">
        <strong>${t.errorPrefix}:</strong> ${msg}
      </ha-card>
    `;
  }

  render() {
    const t = this._getT();
    const isInPicker = Boolean(this.closest('hui-card-preview'));
    const items = (this._events.length > 0)
      ? this._events
      : ((isInPicker || this._isFetching) ? this._getPreviewFallbackEvents() : []);

    const nextItem = items[0];
    const nextAcked = nextItem && !nextItem.isPreview
      ? this._isAcknowledged(nextItem.key, nextItem.dateIso)
      : false;

    const getCountdownText = (diff, isAcked) => {
      if (isAcked) return t.ackedBadge;
      if (diff === 0) return t.today;
      if (diff === 1) return t.tomorrow;
      return t.inDays(diff);
    };

    const formatFullDate = (date) => {
      return date.toLocaleDateString(t.localeTag, {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      });
    };

    const formatShortDate = (date) => {
      return date.toLocaleDateString(t.localeTag, {
        weekday: 'short',
        day: '2-digit',
        month: '2-digit'
      });
    };

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--ha-card-header-font-family, system-ui, -apple-system, sans-serif);
          user-select: none;
        }
        .wrapper { display: flex; flex-direction: column; gap: 14px; }

        .hero-card {
          position: relative;
          border-radius: 24px;
          padding: 22px;
          color: #ffffff;
          overflow: hidden;
          cursor: pointer;
          background: ${nextItem
            ? (nextAcked
                ? 'linear-gradient(135deg, #065f46 0%, #0f172a 100%)'
                : `linear-gradient(135deg, ${nextItem.color}f0 0%, #0f172a 100%)`)
            : 'linear-gradient(135deg, #334155, #0f172a)'};
          box-shadow: 0 12px 30px -5px rgba(0, 0, 0, 0.35);
          border: 1px solid ${nextAcked ? 'rgba(16, 185, 129, 0.45)' : 'rgba(255, 255, 255, 0.16)'};
          backdrop-filter: blur(16px);
          transition: transform 0.2s ease, background 0.4s ease;
        }
        .hero-card:active { transform: scale(0.985); }

        .hero-glow {
          position: absolute;
          top: -40%;
          right: -20%;
          width: 220px;
          height: 220px;
          background: radial-gradient(circle, rgba(255,255,255,0.22) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          animation: pulseGlow 4s ease-in-out infinite;
        }

        .calendar-btn {
          position: absolute;
          top: 14px;
          right: 14px;
          z-index: 3;
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #ffffff;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .calendar-btn:hover {
          background: rgba(255, 255, 255, 0.28);
          transform: scale(1.08);
        }

        .hero-content {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding-right: 22px;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: ${nextAcked ? 'rgba(16, 185, 129, 0.35)' : 'rgba(255, 255, 255, 0.2)'};
          backdrop-filter: blur(6px);
          padding: 5px 12px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          margin-bottom: 10px;
          transition: background 0.3s ease;
        }

        .badge-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #ffffff;
          animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .hero-title { font-size: 26px; font-weight: 800; margin: 0 0 6px 0; letter-spacing: -0.4px; }
        .hero-date { font-size: 14px; opacity: 0.9; display: flex; align-items: center; gap: 6px; }
        .hero-hint { font-size: 11px; opacity: 0.65; margin-top: 8px; }
        .hero-graphic { width: 82px; height: 82px; flex-shrink: 0; filter: drop-shadow(0 10px 14px rgba(0,0,0,0.4)); }

        .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }

        .mini-card {
          background: var(--ha-card-background, rgba(30, 41, 59, 0.75));
          backdrop-filter: blur(12px);
          border-radius: 20px;
          padding: 14px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.3s ease;
        }
        .mini-card:hover { transform: translateY(-3px); box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25); }
        .mini-card:active { transform: scale(0.97); }
        .mini-card.urgent { border: 1.5px solid var(--accent-color); box-shadow: 0 0 18px -4px var(--accent-color); }
        .mini-card.acked { border: 1.5px solid rgba(16, 185, 129, 0.55); opacity: 0.88; }

        .mini-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; }
        .mini-graphic { width: 42px; height: 42px; }
        .mini-badge {
          font-size: 11px;
          font-weight: 700;
          padding: 3px 9px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.1);
          color: var(--primary-text-color, #f8fafc);
        }
        .mini-card.urgent .mini-badge { background: var(--accent-color); color: #ffffff; }
        .mini-card.acked .mini-badge { background: rgba(16, 185, 129, 0.25); color: #34d399; }

        .mini-title { font-size: 15px; font-weight: 700; color: var(--primary-text-color, #f8fafc); margin-bottom: 2px; }
        .mini-date { font-size: 12px; color: var(--secondary-text-color, #94a3b8); }

        .float-anim { animation: float 3.5s ease-in-out infinite; }
        .urgent-anim { animation: wobble 2s ease-in-out infinite; }
        .urgent-anim .bin-lid { transform-origin: 20px 26px; animation: lidChatter 2s ease-in-out infinite; }

        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-5px); } }
        @keyframes wobble { 0%, 100% { transform: rotate(0deg); } 15% { transform: rotate(-6deg); } 30% { transform: rotate(6deg); } 45% { transform: rotate(-3deg); } 60% { transform: rotate(3deg); } 75% { transform: rotate(0deg); } }
        @keyframes lidChatter { 0%, 60%, 100% { transform: rotate(0deg); } 20% { transform: rotate(-16deg); } 40% { transform: rotate(-4deg); } }
        @keyframes pulseGlow { 0%, 100% { transform: scale(1); opacity: 0.6; } 50% { transform: scale(1.25); opacity: 1; } }
        @keyframes ping { 75%, 100% { transform: scale(2); opacity: 0; } }
      </style>

      <div class="wrapper">
        ${nextItem ? `
          <div class="hero-card" id="hero-card" title="${t.hintAck}">
            <div class="hero-glow"></div>
            <button class="calendar-btn" id="open-cal-btn" title="${t.openCalendar}">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
              </svg>
            </button>
            <div class="hero-content">
              <div>
                <div class="badge">
                  ${(nextItem.diff <= 1 && !nextAcked) ? '<span class="badge-dot"></span>' : ''}
                  ${t.nextPickup} • ${getCountdownText(nextItem.diff, nextAcked)}
                </div>
                <div class="hero-title">${nextItem.name}</div>
                <div class="hero-date">📅 ${formatFullDate(nextItem.date)}</div>
                <div class="hero-hint">
                  ${nextItem.isPreview ? t.hintPreview : (nextAcked ? t.hintReset : t.hintAck)}
                </div>
              </div>
              <div class="hero-graphic ${!nextAcked ? (nextItem.diff <= 1 ? 'urgent-anim' : 'float-anim') : ''}">
                ${this.getBinSVG(nextItem.type, nextItem.color, nextItem.lidColor, nextAcked)}
              </div>
            </div>
          </div>
        ` : `
          <div class="hero-card" id="empty-hero">
            <div class="hero-title" style="font-size: 18px;">${t.noEvents}</div>
            <div class="hero-date">${t.calendarLabel}: ${this.config.entity}</div>
          </div>
        `}

        <div class="grid">
          ${items.map((item, idx) => {
            const isAcked = !item.isPreview && this._isAcknowledged(item.key, item.dateIso);
            const isUrgent = item.diff <= 1 && !isAcked;
            return `
              <div class="mini-card ${isUrgent ? 'urgent' : ''} ${isAcked ? 'acked' : ''}" 
                   data-index="${idx}"
                   style="--accent-color: ${item.color};"
                   title="${t.hintAck}">
                <div class="mini-top">
                  <div class="mini-graphic ${isUrgent ? 'urgent-anim' : ''}">
                    ${this.getBinSVG(item.type, item.color, item.lidColor, isAcked)}
                  </div>
                  <span class="mini-badge">${getCountdownText(item.diff, isAcked)}</span>
                </div>
                <div>
                  <div class="mini-title">${item.name}</div>
                  <div class="mini-date">${formatShortDate(item.date)}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    const heroCard = this.shadowRoot.getElementById('hero-card');
    if (heroCard && nextItem && !nextItem.isPreview) {
      heroCard.addEventListener('click', () => {
        this._toggleAcknowledge(nextItem.key, nextItem.dateIso);
      });
      heroCard.addEventListener('dblclick', (e) => this._openCalendarDialog(e));
    }

    const calBtn = this.shadowRoot.getElementById('open-cal-btn');
    if (calBtn) {
      calBtn.addEventListener('click', (e) => this._openCalendarDialog(e));
    }

    this.shadowRoot.querySelectorAll('.mini-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.getAttribute('data-index'));
        const item = items[idx];
        if (item && !item.isPreview) {
          this._toggleAcknowledge(item.key, item.dateIso);
        }
      });
    });
  }

  getCardSize() {
    return 3;
  }
}

class ModernWasteCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  setConfig(config) {
    this._config = { days_ahead: 45, ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._rendered) {
      this._render();
    }
  }

  _getLang() {
    return resolveLanguage(this._hass, this._config?.language);
  }

  _emitConfig(newConfig) {
    this._config = newConfig;
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: newConfig },
      bubbles: true,
      composed: true
    }));
  }

  _valueChanged(key, value) {
    if (!this._config) return;
    const updated = { ...this._config };
    if (value === '' || value === undefined || value === null) {
      delete updated[key];
    } else {
      updated[key] = value;
    }
    this._emitConfig(updated);
  }

  _categoryChanged(catKey, field, rawValue) {
    if (!this._config) return;
    const currentCats = (this._config.categories && !Array.isArray(this._config.categories))
      ? { ...this._config.categories }
      : {};

    const catObj = { ...(currentCats[catKey] || {}) };
    const trimmed = rawValue.trim();

    if (trimmed === '') {
      delete catObj[field];
    } else {
      catObj[field] = trimmed;
    }

    if (Object.keys(catObj).length === 0) {
      delete currentCats[catKey];
    } else {
      currentCats[catKey] = catObj;
    }

    const updated = { ...this._config };
    if (Object.keys(currentCats).length === 0) {
      delete updated.categories;
    } else {
      updated.categories = currentCats;
    }

    this._emitConfig(updated);
  }

  _render() {
    if (!this._hass || !this._config) return;
    this._rendered = true;

    const lang = this._getLang();
    const t = TRANSLATIONS[lang] || TRANSLATIONS.de;
    const ed = t.editor;
    const defaultCats = getDefaultCategoriesForLang(lang);

    const calendars = Object.keys(this._hass.states)
      .filter((eid) => eid.startsWith('calendar.'))
      .sort();

    const customCats = (this._config.categories && !Array.isArray(this._config.categories))
      ? this._config.categories
      : {};

    const daysVal = this._config.days_ahead || 45;

    this.shadowRoot.innerHTML = `
      <style>
        .editor-container {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 12px 0;
          font-family: var(--paper-font-body1_-_font-family, sans-serif);
        }
        .field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        label {
          font-size: 13px;
          font-weight: 600;
          color: var(--primary-text-color);
        }
        .hint {
          font-size: 11px;
          color: var(--secondary-text-color, #94a3b8);
          margin-top: -2px;
        }
        select, input[type="text"], input[type="range"] {
          width: 100%;
          box-sizing: border-box;
          padding: 9px 10px;
          border-radius: 8px;
          border: 1px solid var(--divider-color, #475569);
          background: var(--card-background-color, #1e293b);
          color: var(--primary-text-color, #ffffff);
          font-size: 13px;
        }
        .range-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .range-val {
          font-weight: 700;
          min-width: 72px;
          text-align: right;
          color: var(--primary-color, #3b82f6);
        }
        .section-title {
          font-size: 14px;
          font-weight: 700;
          margin-top: 6px;
          padding-top: 12px;
          border-top: 1px solid var(--divider-color, rgba(255,255,255,0.12));
          color: var(--primary-text-color);
        }
        .cat-box {
          padding: 10px 12px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--divider-color, rgba(255,255,255,0.1));
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .cat-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-weight: 700;
          font-size: 13px;
        }
        .cat-title-left {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          display: inline-block;
        }
        .type-select {
          width: auto;
          padding: 4px 8px;
          font-size: 12px;
        }
        .row-2col {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 8px;
        }
      </style>

      <div class="editor-container">
        <div class="field">
          <label for="entity-select">${ed.entity}</label>
          <select id="entity-select">
            ${calendars.map((cal) => `
              <option value="${cal}" ${this._config.entity === cal ? 'selected' : ''}>
                ${this._hass.states[cal]?.attributes?.friendly_name || cal} (${cal})
              </option>
            `).join('')}
          </select>
        </div>

        <div class="field">
          <label for="lang-select">${ed.language}</label>
          <select id="lang-select">
            <option value="" ${!this._config.language ? 'selected' : ''}>${ed.langAuto}</option>
            <option value="de" ${this._config.language === 'de' ? 'selected' : ''}>Deutsch (DE)</option>
            <option value="en" ${this._config.language === 'en' ? 'selected' : ''}>English (EN)</option>
            <option value="fr" ${this._config.language === 'fr' ? 'selected' : ''}>Français (FR)</option>
            <option value="es" ${this._config.language === 'es' ? 'selected' : ''}>Español (ES)</option>
          </select>
        </div>

        <div class="field">
          <label for="days-range">${ed.daysAhead}</label>
          <div class="range-row">
            <input type="range" id="days-range" min="14" max="90" step="1" value="${daysVal}" />
            <span class="range-val" id="days-label">${ed.daysSuffix(daysVal)}</span>
          </div>
        </div>

        <div class="section-title">${ed.customTitle}</div>
        <div class="hint">${ed.customHint}</div>

        ${defaultCats.map((def) => {
          const override = customCats[def.key] || {};
          const kwVal = Array.isArray(override.keywords) ? override.keywords.join(', ') : (override.keywords || '');
          const currentType = override.type || def.type;
          const defaultPlaceholderName = (def.key === 'gelber_sack' && currentType === 'bin') ? def.yellowBinName : def.name;
          const groupLabel = def.key === 'gelber_sack' ? ed.yellowGroupTitle : def.name;

          return `
            <div class="cat-box">
              <div class="cat-header">
                <div class="cat-title-left">
                  <span class="dot" style="background: ${def.color};"></span>
                  <span>${groupLabel}</span>
                </div>
                ${def.key === 'gelber_sack' ? `
                  <select class="type-select" data-cat="${def.key}" data-field="type">
                    <option value="bag" ${currentType === 'bag' ? 'selected' : ''}>${ed.bagOption}</option>
                    <option value="bin" ${currentType === 'bin' ? 'selected' : ''}>${ed.binOption}</option>
                  </select>
                ` : ''}
              </div>
              <div class="row-2col">
                <input type="text" 
                       data-cat="${def.key}" 
                       data-field="name" 
                       placeholder="${ed.namePlaceholder(defaultPlaceholderName)}" 
                       value="${override.name || ''}" />
                <input type="text" 
                       data-cat="${def.key}" 
                       data-field="keywords" 
                       placeholder="${ed.keywordsPlaceholder(def.keywords)}" 
                       value="${kwVal}" />
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    this.shadowRoot.getElementById('entity-select').addEventListener('change', (e) => {
      this._valueChanged('entity', e.target.value);
    });

    this.shadowRoot.getElementById('lang-select').addEventListener('change', (e) => {
      this._valueChanged('language', e.target.value);
      this._render();
    });

    const rangeInput = this.shadowRoot.getElementById('days-range');
    const rangeLabel = this.shadowRoot.getElementById('days-label');
    rangeInput.addEventListener('input', (e) => {
      rangeLabel.textContent = ed.daysSuffix(e.target.value);
    });
    rangeInput.addEventListener('change', (e) => {
      this._valueChanged('days_ahead', Number(e.target.value));
    });

    this.shadowRoot.querySelectorAll('[data-cat]').forEach((el) => {
      el.addEventListener('change', (e) => {
        const catKey = e.target.getAttribute('data-cat');
        const field = e.target.getAttribute('data-field');
        this._categoryChanged(catKey, field, e.target.value);
        if (field === 'type') {
          this._render();
        }
      });
    });
  }
}

if (!customElements.get('modern-waste-card')) {
  customElements.define('modern-waste-card', ModernWasteCard);
}
if (!customElements.get('modern-waste-card-editor')) {
  customElements.define('modern-waste-card-editor', ModernWasteCardEditor);
}

const initialLang = resolveLanguage(undefined, undefined);
window.customCards = window.customCards || [];
window.customCards.push({
  type: 'modern-waste-card',
  name: TRANSLATIONS[initialLang].cardName,
  description: TRANSLATIONS[initialLang].cardDescription,
  preview: true
});
