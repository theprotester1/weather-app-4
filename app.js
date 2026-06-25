// ─── Translations ─────────────────────────────────────────────────────────────

const TRANSLATIONS = {
    en: {
        getMyWeather:     'Get My Weather',
        locationSubtitle: "We'll ask for your location to get live weather.",
        fetching:         'Fetching your weather...',
        yourLocation:     'Your location',
        feelsLike:        'Feels like',
        humidity:         'Humidity',
        windSpeed:        'Wind',
        precipitation:    'Rain',
        uvIndex:          'UV Index',
        airQuality:       'Air Quality',
        sunrise:          'Sunrise',
        sunset:           'Sunset',
        nextHours:        'Next 12 hours',
        sevenDay:         '7-Day Forecast',
        today:            'Today',
        tomorrow:         'Tomorrow',
        now:              'Now',
        refresh:          'Refresh',
        switchToF:        '°F',
        switchToC:        '°C',
        updatedJustNow:   'Updated just now',
        updatedAgo:       (n) => `${n}m ago`,
        saveCity:         'Save city',
        savedCity:        'Saved!',
        retry:            'Try Again',
        searchPlaceholder:'Search city...',
        noResults:        'No cities found',
        tagline:          'Weather you can feel',
        skyTimeline:      'Sky Timeline',
        live:             'Live',
        poweredBy:        'Powered by Open-Meteo',
        moods: {
            clearDay:   'Clear skies and bright sun — a beautiful day to be out.',
            clearNight: 'A calm, clear night beneath the stars.',
            cloudy:     'Soft clouds drifting across the sky.',
            fog:        'A hazy veil softens everything in view.',
            rain:       'Rain taps gently on the world outside.',
            snow:       'Snow is falling — the world turns quiet and white.',
            thunder:    'A storm stirs — thunder rolls across the sky.',
        },
        uvLow:            'Low',
        uvModerate:       'Moderate',
        uvHigh:           'High',
        uvVeryHigh:       'Very High',
        uvExtreme:        'Extreme',
        aqiGood:          'Good',
        aqiFair:          'Fair',
        aqiModerate:      'Moderate',
        aqiPoor:          'Poor',
        aqiVeryPoor:      'Very Poor',
        errPermission:    'Location access was denied. Please enable it in your browser settings.',
        errUnavailable:   'Location is unavailable. Check your device settings.',
        errTimeout:       'Location request timed out. Please try again.',
        errGeneric:       'Unable to get your location.',
        errFetch:         'Could not load weather data.',
        errNoGeo:         'Geolocation is not supported by your browser.',
        wmo: {
            0:'Clear sky', 1:'Mainly clear', 2:'Partly cloudy', 3:'Overcast',
            45:'Foggy', 48:'Icy fog',
            51:'Light drizzle', 53:'Drizzle', 55:'Heavy drizzle',
            61:'Light rain', 63:'Rain', 65:'Heavy rain',
            71:'Light snow', 73:'Snow', 75:'Heavy snow', 77:'Snow grains',
            80:'Light showers', 81:'Rain showers', 82:'Heavy showers',
            85:'Light snow showers', 86:'Snow showers',
            95:'Thunderstorm', 96:'Thunderstorm + hail', 99:'Thunderstorm + hail',
        },
        locale: 'en-US',
    },
    fr: {
        getMyWeather:     'Obtenir ma météo',
        locationSubtitle: "Nous utiliserons votre position pour afficher la météo en temps réel.",
        fetching:         'Chargement...',
        yourLocation:     'Votre position',
        feelsLike:        'Ressenti',
        humidity:         'Humidité',
        windSpeed:        'Vent',
        precipitation:    'Pluie',
        uvIndex:          'Indice UV',
        airQuality:       'Qualité air',
        sunrise:          'Lever',
        sunset:           'Coucher',
        nextHours:        'Prochaines 12 heures',
        sevenDay:         'Prévisions 7 jours',
        today:            "Aujourd'hui",
        tomorrow:         'Demain',
        now:              'Maint.',
        refresh:          'Actualiser',
        switchToF:        '°F',
        switchToC:        '°C',
        updatedJustNow:   'À jour',
        updatedAgo:       (n) => `${n}min`,
        saveCity:         'Enregistrer',
        savedCity:        'Enregistré!',
        retry:            'Réessayer',
        searchPlaceholder:'Rechercher une ville...',
        noResults:        'Aucune ville trouvée',
        tagline:          'La météo qui se ressent',
        skyTimeline:      'Chronologie du ciel',
        live:             'Direct',
        poweredBy:        'Propulsé par Open-Meteo',
        moods: {
            clearDay:   'Ciel dégagé et soleil éclatant — une belle journée dehors.',
            clearNight: 'Une nuit calme et claire sous les étoiles.',
            cloudy:     'De doux nuages glissent dans le ciel.',
            fog:        'Un voile brumeux adoucit le paysage.',
            rain:       'La pluie tombe doucement sur le monde.',
            snow:       'La neige tombe — tout devient calme et blanc.',
            thunder:    'Un orage se lève — le tonnerre gronde dans le ciel.',
        },
        uvLow:            'Faible',
        uvModerate:       'Modéré',
        uvHigh:           'Élevé',
        uvVeryHigh:       'Très élevé',
        uvExtreme:        'Extrême',
        aqiGood:          'Bon',
        aqiFair:          'Passable',
        aqiModerate:      'Modéré',
        aqiPoor:          'Mauvais',
        aqiVeryPoor:      'Très mauvais',
        errPermission:    "Accès à la localisation refusé. Activez-le dans les paramètres du navigateur.",
        errUnavailable:   "Position indisponible. Vérifiez vos paramètres.",
        errTimeout:       "Délai expiré. Réessayez.",
        errGeneric:       "Impossible d'obtenir votre position.",
        errFetch:         "Impossible de charger la météo.",
        errNoGeo:         "Votre navigateur ne supporte pas la géolocalisation.",
        wmo: {
            0:'Ciel dégagé', 1:'Principalement clair', 2:'Partiellement nuageux', 3:'Couvert',
            45:'Brouillard', 48:'Brouillard givrant',
            51:'Bruine légère', 53:'Bruine', 55:'Bruine dense',
            61:'Pluie légère', 63:'Pluie', 65:'Forte pluie',
            71:'Neige légère', 73:'Neige', 75:'Forte neige', 77:'Grains de neige',
            80:'Averses légères', 81:'Averses', 82:'Fortes averses',
            85:'Averses de neige légères', 86:'Averses de neige',
            95:'Orage', 96:'Orage + grêle', 99:'Orage + grêle',
        },
        locale: 'fr-FR',
    },
    ar: {
        getMyWeather:     'احصل على طقسي',
        locationSubtitle: 'سنستخدم موقعك لعرض الطقس الحالي.',
        fetching:         'جارٍ التحميل...',
        yourLocation:     'موقعك',
        feelsLike:        'يبدو كأنه',
        humidity:         'الرطوبة',
        windSpeed:        'الريح',
        precipitation:    'المطر',
        uvIndex:          'مؤشر UV',
        airQuality:       'جودة الهواء',
        sunrise:          'الشروق',
        sunset:           'الغروب',
        nextHours:        'الساعات الـ 12 القادمة',
        sevenDay:         'توقعات 7 أيام',
        today:            'اليوم',
        tomorrow:         'غداً',
        now:              'الآن',
        refresh:          'تحديث',
        switchToF:        '°F',
        switchToC:        '°C',
        updatedJustNow:   'محدّث',
        updatedAgo:       (n) => `${n} د`,
        saveCity:         'حفظ المدينة',
        savedCity:        'تم الحفظ!',
        retry:            'حاول مجدداً',
        searchPlaceholder:'ابحث عن مدينة...',
        noResults:        'لا توجد نتائج',
        tagline:          'طقس تشعر به',
        skyTimeline:      'الخط الزمني للسماء',
        live:             'مباشر',
        poweredBy:        'مدعوم من Open-Meteo',
        moods: {
            clearDay:   'سماء صافية وشمس ساطعة — يوم جميل للخروج.',
            clearNight: 'ليلة هادئة وصافية تحت النجوم.',
            cloudy:     'غيوم ناعمة تنساب في السماء.',
            fog:        'ضباب خفيف يلطّف كل ما حولك.',
            rain:       'المطر يتساقط بهدوء على العالم.',
            snow:       'الثلج يتساقط — يهدأ العالم ويصير أبيض.',
            thunder:    'عاصفة تتجمّع — يدوّي الرعد في السماء.',
        },
        uvLow:            'منخفض',
        uvModerate:       'معتدل',
        uvHigh:           'مرتفع',
        uvVeryHigh:       'مرتفع جداً',
        uvExtreme:        'شديد جداً',
        aqiGood:          'جيد',
        aqiFair:          'مقبول',
        aqiModerate:      'معتدل',
        aqiPoor:          'سيئ',
        aqiVeryPoor:      'سيئ جداً',
        errPermission:    'تم رفض الإذن. يرجى تفعيل الموقع من إعدادات المتصفح.',
        errUnavailable:   'الموقع غير متاح. تحقق من إعدادات جهازك.',
        errTimeout:       'انتهت المهلة. يرجى المحاولة مرة أخرى.',
        errGeneric:       'تعذر الحصول على موقعك.',
        errFetch:         'تعذر تحميل بيانات الطقس.',
        errNoGeo:         'المتصفح لا يدعم تحديد الموقع.',
        wmo: {
            0:'سماء صافية', 1:'صافٍ أساساً', 2:'غائم جزئياً', 3:'غائم',
            45:'ضبابي', 48:'ضباب متجمد',
            51:'رذاذ خفيف', 53:'رذاذ', 55:'رذاذ كثيف',
            61:'مطر خفيف', 63:'مطر', 65:'مطر غزير',
            71:'ثلج خفيف', 73:'ثلج', 75:'ثلج كثيف', 77:'حبيبات ثلج',
            80:'زخات خفيفة', 81:'زخات مطر', 82:'زخات عنيفة',
            85:'زخات ثلج خفيفة', 86:'زخات ثلج',
            95:'عاصفة رعدية', 96:'عاصفة + برد', 99:'عاصفة + برد',
        },
        locale: 'ar-SA',
    },
};

// ─── State ────────────────────────────────────────────────────────────────────

let currentUnit = 'C';
let currentLang = 'en';
let cachedData  = null;
let cachedAqi   = null;
let cachedCity  = null;
let lastPosition = null;
let lastFetchTime = null;
let timestampInterval = null;
let searchDebounce = null;
let favorites = JSON.parse(localStorage.getItem('zephyr-fav') || '[]');

// ─── Helpers ──────────────────────────────────────────────────────────────────

function t(key) {
    return TRANSLATIONS[currentLang]?.[key] ?? TRANSLATIONS.en[key] ?? key;
}

const WMO_EMOJIS = {
    0:'☀️', 1:'🌤️', 2:'⛅', 3:'☁️',
    45:'🌫️', 48:'🌫️',
    51:'🌧️', 53:'🌧️', 55:'🌧️',
    61:'🌧️', 63:'🌧️', 65:'⛈️',
    71:'🌨️', 73:'🌨️', 75:'❄️', 77:'🌨️',
    80:'🌧️', 81:'⛈️', 82:'⛈️',
    85:'🌨️', 86:'❄️',
    95:'⛈️', 96:'⛈️', 99:'⛈️',
};

function wmoLabel(code) {
    return TRANSLATIONS[currentLang].wmo[code] ?? TRANSLATIONS.en.wmo[code] ?? '—';
}

function wmoEmoji(code) {
    return WMO_EMOJIS[code] ?? '🌍';
}

function wmoTheme(code) {
    if (code === 0 || code === 1) return 'clear';
    if (code <= 3)                return 'cloudy';
    if (code <= 48)               return 'fog';
    if (code <= 82)               return 'rain';
    if (code <= 86)               return 'snow';
    return 'thunder';
}

function moodLine(themeName, isDay) {
    const m = TRANSLATIONS[currentLang]?.moods ?? TRANSLATIONS.en.moods;
    if (themeName === 'clear') return isDay ? m.clearDay : m.clearNight;
    return m[themeName] ?? '';
}

function convertTemp(c) {
    return currentUnit === 'F' ? Math.round(c * 9 / 5 + 32) : Math.round(c);
}

function unitLabel() { return `°${currentUnit}`; }

function formatDay(isoDate, isToday, isTomorrow) {
    if (isToday)    return t('today');
    if (isTomorrow) return t('tomorrow');
    return new Date(isoDate + 'T12:00:00').toLocaleDateString(
        TRANSLATIONS[currentLang].locale, { weekday: 'short' }
    );
}

function formatHour(iso) {
    return new Date(iso).toLocaleTimeString(
        TRANSLATIONS[currentLang].locale, { hour: 'numeric', hour12: currentLang !== 'ar' }
    );
}

function formatTime(iso) {
    return new Date(iso).toLocaleTimeString(
        TRANSLATIONS[currentLang].locale, { hour: '2-digit', minute: '2-digit', hour12: currentLang !== 'ar' }
    );
}

function uvInfo(val) {
    if (val <= 2)  return { label: t('uvLow'),      cls: 'uv-low' };
    if (val <= 5)  return { label: t('uvModerate'), cls: 'uv-moderate' };
    if (val <= 7)  return { label: t('uvHigh'),     cls: 'uv-high' };
    if (val <= 10) return { label: t('uvVeryHigh'), cls: 'uv-veryhigh' };
    return             { label: t('uvExtreme'),     cls: 'uv-extreme' };
}

function aqiInfo(val) {
    if (val == null) return null;
    if (val <= 50)  return { label: t('aqiGood'),     cls: 'aqi-good' };
    if (val <= 100) return { label: t('aqiFair'),     cls: 'aqi-fair' };
    if (val <= 150) return { label: t('aqiModerate'), cls: 'aqi-moderate' };
    if (val <= 200) return { label: t('aqiPoor'),     cls: 'aqi-poor' };
    return              { label: t('aqiVeryPoor'),    cls: 'aqi-verypoor' };
}

// ─── API ──────────────────────────────────────────────────────────────────────

function buildWeatherUrl(lat, lon) {
    const p = new URLSearchParams({
        latitude: lat, longitude: lon,
        current: 'temperature_2m,apparent_temperature,weather_code,wind_speed_10m,precipitation,relative_humidity_2m,uv_index',
        hourly:  'temperature_2m,weather_code,precipitation_probability',
        daily:   'temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,weather_code,sunrise,sunset',
        timezone: 'auto',
        forecast_days: 7,
    });
    return `https://api.open-meteo.com/v1/forecast?${p}`;
}

function buildAqiUrl(lat, lon) {
    const p = new URLSearchParams({ latitude: lat, longitude: lon, current: 'us_aqi', timezone: 'auto' });
    return `https://air-quality-api.open-meteo.com/v1/air-quality?${p}`;
}

function fetchCityName(lat, lon) {
    return fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`, {
        headers: { 'Accept-Language': 'en' }
    })
        .then(r => r.json())
        .then(d => {
            const a = d.address || {};
            return [a.city, a.town, a.village, a.county].filter(Boolean)[0] || d.display_name?.split(',')[0] || null;
        })
        .catch(() => null);
}

async function searchCities(query) {
    const p = new URLSearchParams({ name: query, count: 6, language: currentLang === 'ar' ? 'ar' : 'en', format: 'json' });
    const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${p}`);
    const d = await r.json();
    return d.results || [];
}

// ─── Favorites ────────────────────────────────────────────────────────────────

function saveFavorites() {
    localStorage.setItem('zephyr-fav', JSON.stringify(favorites));
}

function addFavorite(name, lat, lon) {
    const key = `${Math.round(lat * 100)},${Math.round(lon * 100)}`;
    if (favorites.some(f => f.key === key)) return;
    if (favorites.length >= 6) favorites.shift();
    favorites.push({ name, lat, lon, key });
    saveFavorites();
    renderFavoritesBar();
    updateSaveBtn();
}

function removeFavorite(key) {
    favorites = favorites.filter(f => f.key !== key);
    saveFavorites();
    renderFavoritesBar();
    updateSaveBtn();
}

function currentKey() {
    if (!lastPosition) return null;
    const { latitude: lat, longitude: lon } = lastPosition.coords;
    return `${Math.round(lat * 100)},${Math.round(lon * 100)}`;
}

function updateSaveBtn() {
    const btn = document.getElementById('save-btn');
    if (!btn) return;
    const saved = favorites.some(f => f.key === currentKey());
    btn.textContent = saved ? '♥' : '♡';
    btn.classList.toggle('saved', saved);
    btn.title = saved ? t('savedCity') : t('saveCity');
}

function renderFavoritesBar() {
    const bar = document.getElementById('favorites-bar');
    if (favorites.length === 0) { bar.classList.add('hidden'); return; }
    bar.classList.remove('hidden');
    bar.innerHTML = favorites.map(f => `
        <div class="fav-chip${currentKey() === f.key ? ' active' : ''}" data-lat="${f.lat}" data-lon="${f.lon}" data-name="${f.name}">
            <span class="fav-chip-name">📍 ${f.name}</span>
            <span class="fav-remove" data-key="${f.key}">×</span>
        </div>
    `).join('');

    bar.querySelectorAll('.fav-chip').forEach(chip => {
        chip.addEventListener('click', (e) => {
            if (e.target.classList.contains('fav-remove')) return;
            loadCity(parseFloat(chip.dataset.lat), parseFloat(chip.dataset.lon), chip.dataset.name);
        });
    });

    bar.querySelectorAll('.fav-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            removeFavorite(btn.dataset.key);
        });
    });
}

function loadCity(lat, lon, cityName) {
    showSection('loading');
    lastPosition = { coords: { latitude: lat, longitude: lon } };
    const weatherFetch = fetch(buildWeatherUrl(lat, lon)).then(r => r.json());
    const aqiFetch = fetch(buildAqiUrl(lat, lon)).then(r => r.json()).catch(() => null);
    Promise.all([weatherFetch, aqiFetch])
        .then(([wd, aq]) => {
            cachedData = wd;
            cachedAqi  = aq;
            cachedCity = cityName;
            render(wd, aq, cityName);
            renderFavoritesBar();
        })
        .catch(err => showError(t('errFetch') + ' ' + err.message));
}

// ─── Render ───────────────────────────────────────────────────────────────────

function renderHero(data, aqi, cityName) {
    const c = data.current;
    const uv  = uvInfo(Math.round(c.uv_index ?? 0));
    const aq  = aqiInfo(aqi?.current?.us_aqi ?? null);

    document.getElementById('location-name').textContent = cityName || t('yourLocation');
    document.getElementById('current-temp').textContent  = convertTemp(c.temperature_2m) + unitLabel();
    document.getElementById('current-condition').textContent = wmoLabel(c.weather_code);
    document.getElementById('current-emoji').textContent = wmoEmoji(c.weather_code);

    document.getElementById('current-stats').innerHTML = `
        <div class="stat-item">
            <div class="stat-label">${t('feelsLike')}</div>
            <div class="stat-value">${convertTemp(c.apparent_temperature)}${unitLabel()}</div>
        </div>
        <div class="stat-item">
            <div class="stat-label">${t('humidity')}</div>
            <div class="stat-value">${c.relative_humidity_2m}%</div>
        </div>
        <div class="stat-item">
            <div class="stat-label">${t('windSpeed')}</div>
            <div class="stat-value">${Math.round(c.wind_speed_10m)}<small>km/h</small></div>
        </div>
        <div class="stat-item">
            <div class="stat-label">${t('precipitation')}</div>
            <div class="stat-value">${c.precipitation}<small>mm</small></div>
        </div>
    `;

    document.getElementById('current-extras').innerHTML = `
        <div class="extra-pill">
            <span class="extra-icon">🌞</span>
            <div>
                <div class="extra-label">${t('uvIndex')}</div>
                <div class="extra-value ${uv.cls}">${Math.round(c.uv_index ?? 0)} · ${uv.label}</div>
            </div>
        </div>
        ${aq ? `
        <div class="extra-pill">
            <span class="extra-icon">💨</span>
            <div>
                <div class="extra-label">${t('airQuality')}</div>
                <div class="extra-value ${aq.cls}">${aqi.current.us_aqi} · ${aq.label}</div>
            </div>
        </div>` : ''}
    `;

    updateSaveBtn();
}

function renderHourly(data) {
    const hourly = data.hourly;
    const currentHour = data.current.time.slice(0, 13);
    let start = hourly.time.findIndex(ts => ts.slice(0, 13) === currentHour);
    if (start === -1) start = 0;

    document.getElementById('hourly').innerHTML = hourly.time
        .slice(start, start + 13)
        .map((time, i) => {
            const idx  = start + i;
            const isNow = i === 0;
            return `
                <div class="hourly-card${isNow ? ' is-now' : ''}">
                    <div class="h-time">${isNow ? t('now') : formatHour(time)}</div>
                    <div class="h-emoji">${wmoEmoji(hourly.weather_code[idx])}</div>
                    <div class="h-temp">${convertTemp(hourly.temperature_2m[idx])}${unitLabel()}</div>
                    <div class="h-rain">🌧️ ${hourly.precipitation_probability[idx] ?? 0}%</div>
                </div>
            `;
        }).join('');
}

function renderForecast(data) {
    const daily    = data.daily;
    const today    = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

    document.getElementById('forecast').innerHTML = daily.time.map((date, i) => {
        const isToday    = date === today;
        const isTomorrow = date === tomorrow;
        const sunrise = daily.sunrise?.[i] ? formatTime(daily.sunrise[i]) : null;
        const sunset  = daily.sunset?.[i]  ? formatTime(daily.sunset[i])  : null;
        return `
            <div class="forecast-row">
                <div class="fr-day">${formatDay(date, isToday, isTomorrow)}</div>
                <div class="fr-icon">${wmoEmoji(daily.weather_code[i])}</div>
                <div class="fr-details">
                    <div class="fr-condition">${wmoLabel(daily.weather_code[i])}</div>
                    <div class="fr-meta">
                        <span class="fr-rain-badge">🌧️ ${daily.precipitation_probability_max[i]}%</span>
                        <span>💨 ${Math.round(daily.wind_speed_10m_max[i])}km/h</span>
                        ${sunrise ? `<span class="fr-sun-badge">↑${sunrise}</span>` : ''}
                        ${sunset  ? `<span class="fr-sun-badge">↓${sunset}</span>` : ''}
                    </div>
                </div>
                <div class="fr-temps">
                    <span class="fr-max">${convertTemp(daily.temperature_2m_max[i])}°</span>
                    <span class="fr-min">${convertTemp(daily.temperature_2m_min[i])}°</span>
                </div>
            </div>
        `;
    }).join('');
}

function render(data, aqi, cityName) {
    renderHero(data, aqi, cityName);
    renderHourly(data);
    renderForecast(data);
    document.body.dataset.weather = wmoTheme(data.current.weather_code);
    SKY.setData(data);
    Scrubber.setData(data);
    document.getElementById('mood-line').textContent =
        moodLine(wmoTheme(data.current.weather_code), SKY.isDaytime());
    showSection('weather');
    document.getElementById('unit-toggle').classList.remove('hidden');
    lastFetchTime = Date.now();
    updateTimestamp();
    clearInterval(timestampInterval);
    timestampInterval = setInterval(updateTimestamp, 60000);
}

// ─── Search ───────────────────────────────────────────────────────────────────

function showDropdown(results) {
    const dd = document.getElementById('search-dropdown');
    if (results === null) { dd.classList.add('hidden'); return; }

    if (results.length === 0) {
        dd.innerHTML = `<div class="search-no-results">${t('noResults')}</div>`;
    } else {
        dd.innerHTML = results.map(r => {
            const sub = [r.admin1, r.country].filter(Boolean).join(', ');
            return `
                <div class="search-result" data-lat="${r.latitude}" data-lon="${r.longitude}" data-name="${r.name}">
                    <span class="sr-pin">📍</span>
                    <div>
                        <div class="sr-name">${r.name}</div>
                        ${sub ? `<div class="sr-country">${sub}</div>` : ''}
                    </div>
                </div>
            `;
        }).join('');
        dd.querySelectorAll('.search-result').forEach(el => {
            el.addEventListener('click', () => {
                document.getElementById('search-input').value = '';
                dd.classList.add('hidden');
                loadCity(parseFloat(el.dataset.lat), parseFloat(el.dataset.lon), el.dataset.name);
            });
        });
    }
    dd.classList.remove('hidden');
}

document.getElementById('search-input').addEventListener('input', (e) => {
    clearTimeout(searchDebounce);
    const q = e.target.value.trim();
    if (q.length < 2) { showDropdown(null); return; }
    searchDebounce = setTimeout(() => {
        searchCities(q).then(showDropdown).catch(() => showDropdown([]));
    }, 320);
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrap')) showDropdown(null);
});

// ─── Language & Units ─────────────────────────────────────────────────────────

function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir  = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('.btn-lang').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    const ut = document.getElementById('unit-toggle');
    ut.textContent = currentUnit === 'C' ? t('switchToF') : t('switchToC');
    if (cachedData) render(cachedData, cachedAqi, cachedCity);
    renderFavoritesBar();
}

// ─── Geolocation ──────────────────────────────────────────────────────────────

function fetchWeather(lat, lon) {
    const weatherFetch = fetch(buildWeatherUrl(lat, lon))
        .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); });
    const aqiFetch = fetch(buildAqiUrl(lat, lon)).then(r => r.json()).catch(() => null);
    const cityFetch = fetchCityName(lat, lon);

    Promise.all([weatherFetch, aqiFetch, cityFetch])
        .then(([wd, aq, city]) => {
            cachedData = wd;
            cachedAqi  = aq;
            cachedCity = city;
            render(wd, aq, city);
            renderFavoritesBar();
        })
        .catch(err => { console.error(err); showError(t('errFetch')); });
}

function onGeolocationSuccess(pos) {
    lastPosition = pos;
    const { latitude: lat, longitude: lon } = pos.coords;
    showSection('loading');
    fetchWeather(lat, lon);
}

function onGeolocationError(err) {
    showError({ 1: t('errPermission'), 2: t('errUnavailable'), 3: t('errTimeout') }[err.code] || t('errGeneric'));
}

// ─── UI Helpers ───────────────────────────────────────────────────────────────

function showSection(id) {
    ['location-prompt','loading','error','weather'].forEach(s => {
        const el = document.getElementById(s);
        if (el) el.classList.toggle('hidden', s !== id);
    });
    if (id !== 'weather') {
        document.getElementById('unit-toggle').classList.add('hidden');
    }
}

function showError(msg) {
    document.getElementById('error-msg').textContent = msg;
    showSection('error');
}

function updateTimestamp() {
    if (!lastFetchTime) return;
    const mins = Math.floor((Date.now() - lastFetchTime) / 60000);
    const el = document.getElementById('last-updated');
    if (el) el.textContent = mins < 1 ? t('updatedJustNow') : t('updatedAgo')(mins);
}

function requestLocation() {
    if (!navigator.geolocation) { showError(t('errNoGeo')); return; }
    showSection('loading');
    navigator.geolocation.getCurrentPosition(
        onGeolocationSuccess,
        onGeolocationError,
        { timeout: 10000, maximumAge: 300000 }
    );
}

// ─── Event Listeners ──────────────────────────────────────────────────────────

document.getElementById('get-weather-btn').addEventListener('click', requestLocation);
document.getElementById('retry-btn').addEventListener('click', requestLocation);

document.getElementById('refresh-btn').addEventListener('click', () => {
    if (lastPosition) {
        showSection('loading');
        fetchWeather(lastPosition.coords.latitude, lastPosition.coords.longitude);
    } else {
        requestLocation();
    }
});

document.getElementById('unit-toggle').addEventListener('click', () => {
    currentUnit = currentUnit === 'C' ? 'F' : 'C';
    document.getElementById('unit-toggle').textContent = currentUnit === 'C' ? t('switchToF') : t('switchToC');
    if (cachedData) render(cachedData, cachedAqi, cachedCity);
});

document.getElementById('save-btn').addEventListener('click', () => {
    if (!lastPosition || !cachedCity) return;
    const { latitude: lat, longitude: lon } = lastPosition.coords;
    const key = `${Math.round(lat * 100)},${Math.round(lon * 100)}`;
    if (favorites.some(f => f.key === key)) {
        removeFavorite(key);
    } else {
        addFavorite(cachedCity, lat, lon);
    }
});

document.querySelectorAll('.btn-lang').forEach(b => {
    b.addEventListener('click', () => applyLanguage(b.dataset.lang));
});

// ─── Living Sky (canvas: realistic time-of-day sun, moon, stars) ───────────────

const SKY = (() => {
    const canvas = document.getElementById('sky');
    const ctx = canvas.getContext('2d');
    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let w = 0, h = 0, dpr = 1;
    let raf = 0, running = false, lastDraw = 0;
    let onFrame = null;
    let resizeTimer = null;

    const PLAY_SPEED = 1.4;            // sky-hours per real second during time-lapse

    const state = {
        skyTime: 12,                   // eased displayed clock, fractional hours [0,24)
        target:  12,
        mode:    'live',               // 'live' | 'scrub' | 'play'
        anchorHour: 12,                // local hour captured at last data load / init
        anchorPerf: 0,                 // performance.now() at that capture
        sr: 6, ss: 18, srNext: 30,     // sunrise / sunset / next sunrise (hours; srNext may exceed 24)
        weather: 'clear',
        snap: true,
        playLast: 0,
    };

    // One bright disc of stars in the upper sky; positions are viewport-relative.
    let stars = [];
    const MOON_CRATERS = [
        [-0.30,-0.20,0.22], [0.18,0.10,0.30], [0.05,-0.38,0.14], [0.34,-0.18,0.12],
        [-0.22,0.34,0.18], [-0.05,0.12,0.10], [0.28,0.30,0.13], [-0.36,-0.04,0.10],
    ];

    // Daypart palettes (vertical sky gradients), RGB stops + horizon haze + star level.
    const PAL = {
        night:    { s:[[0,[5,6,14]],[0.5,[11,16,32]],[1,[10,10,22]]],        haze:[40,60,120,0.00], star:1.00 },
        predawn:  { s:[[0,[10,14,32]],[0.5,[27,35,80]],[1,[62,58,94]]],      haze:[120,110,160,0.10], star:0.55 },
        dawn:     { s:[[0,[27,35,80]],[0.5,[139,90,120]],[1,[255,178,122]]], haze:[255,180,120,0.22], star:0.15 },
        morning:  { s:[[0,[44,111,196]],[0.5,[95,160,221]],[1,[207,232,251]]], haze:[255,255,255,0.10], star:0.00 },
        noon:     { s:[[0,[47,127,214]],[0.5,[115,180,238]],[1,[207,232,251]]], haze:[255,255,255,0.18], star:0.00 },
        afternoon:{ s:[[0,[39,102,184]],[0.5,[92,151,206]],[1,[230,226,210]]], haze:[255,240,210,0.14], star:0.00 },
        dusk:     { s:[[0,[29,35,80]],[0.5,[124,63,122]],[1,[255,138,82]]],  haze:[255,120,70,0.26], star:0.18 },
        twilight: { s:[[0,[16,22,46]],[0.5,[58,46,90]],[1,[154,74,74]]],     haze:[180,90,90,0.16], star:0.60 },
    };

    const DIM = { clear:0.0, cloudy:0.45, fog:0.60, rain:0.70, snow:0.55, thunder:0.85 };
    const META = { day:'#2F7FD6', golden:'#FF8A52', twilight:'#3A2E5A', night:'#0A0A16' };

    const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
    const lerp = (a,b,t) => a + (b-a)*t;
    const mix = (a,b,t) => [lerp(a[0],b[0],t), lerp(a[1],b[1],t), lerp(a[2],b[2],t)];
    const rgb  = c => `rgb(${c[0]|0},${c[1]|0},${c[2]|0})`;
    const rgba = (c,a) => `rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;

    function hoursFromISO(iso) {
        if (!iso) return null;
        const tp = iso.split('T')[1]; if (!tp) return null;
        const a = tp.split(':');
        return (+a[0]) + (+a[1] || 0) / 60 + (+a[2] || 0) / 3600;
    }

    function genStars() {
        stars = [];
        for (let i = 0; i < 200; i++) {
            stars.push({ x: Math.random(), y: Math.random() * 0.74,
                         r: Math.random() * 1.1 + 0.35,
                         ph: Math.random() * Math.PI * 2, sp: Math.random() * 1.6 + 0.4 });
        }
    }

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth; h = window.innerHeight;
        canvas.width  = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        kick();
    }

    // Palette keyframes anchored to the location's real sunrise/sunset (in hours).
    function schedule() {
        const sr = state.sr, ss = state.ss, noon = (sr + ss) / 2;
        return [
            [0, PAL.night],
            [Math.max(0.4, sr - 1.3), PAL.predawn],
            [sr, PAL.dawn],
            [Math.min(noon - 0.4, sr + 1.4), PAL.morning],
            [noon, PAL.noon],
            [Math.max(noon + 0.4, ss - 1.6), PAL.afternoon],
            [ss, PAL.dusk],
            [Math.min(23.6, ss + 1.0), PAL.twilight],
            [24, PAL.night],
        ];
    }
    function paletteAt(time) {
        const k = schedule();
        let i = 0;
        while (i < k.length - 1 && time >= k[i + 1][0]) i++;
        const a = k[i], b = k[Math.min(i + 1, k.length - 1)];
        const f = clamp01((time - a[0]) / Math.max(1e-4, b[0] - a[0]));
        const A = a[1], B = b[1];
        const stops = A.s.map((st, j) => [lerp(st[0], B.s[j][0], f), mix(st[1], B.s[j][1], f)]);
        const haze  = [lerp(A.haze[0],B.haze[0],f), lerp(A.haze[1],B.haze[1],f),
                       lerp(A.haze[2],B.haze[2],f), lerp(A.haze[3],B.haze[3],f)];
        return { stops, haze, star: lerp(A.star, B.star, f) };
    }

    // Where the sun/moon sit, and how day↔night cross-fades, for a given clock time.
    function celestial(time) {
        const sr = state.sr, ss = state.ss, srNext = state.srNext;
        const isDay = time >= sr && time < ss;
        let p;
        if (isDay) {
            p = (time - sr) / ((ss - sr) || 1);
        } else {
            const nightLen = ((24 - ss) + srNext) || 1;
            const since = time >= ss ? (time - ss) : (time + 24 - ss);
            p = since / nightLen;
        }
        p = clamp01(p);
        const e = isDay ? Math.sin(Math.PI * p) : -Math.sin(Math.PI * p);
        const margin = 0.08 * w;
        const x = margin + p * (w - 2 * margin);
        const HOR = 0.82 * h, AP = 0.15 * h;
        const y = HOR - Math.sin(Math.PI * p) * (HOR - AP);
        const sunW = clamp01((e + 0.05) / 0.10);     // dissolve sun↔moon over |e| < 0.05
        return { p, e, elevAbs: Math.abs(e), isDay, x, y, sunW };
    }

    function drawSun(x, y, R, alpha, p, elevAbs) {
        const warm = 1 - 4 * p * (1 - p);                       // 0 at noon, 1 at horizon
        const core = mix([255,250,235], [255,176,86], warm);
        const halo = mix([255,236,190], [255,150,70], warm);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = alpha;
        // sky-bloom — the sun lights the whole sky around it
        let g = ctx.createRadialGradient(x, y, R * 0.5, x, y, R * 7);
        g.addColorStop(0,    rgba(halo, 0.55 * (0.5 + 0.5 * elevAbs)));
        g.addColorStop(0.25, rgba(halo, 0.22));
        g.addColorStop(0.60, rgba(halo, 0.07));
        g.addColorStop(1,    rgba(halo, 0));
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        // corona ring
        g = ctx.createRadialGradient(x, y, R * 0.8, x, y, R * 2.2);
        g.addColorStop(0, rgba(core, 0.9)); g.addColorStop(1, rgba(core, 0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R * 2.2, 0, 7); ctx.fill();
        // refraction squash near the horizon
        const squash = elevAbs < 0.12 ? (1 - 0.16 * (1 - elevAbs / 0.12)) : 1;
        ctx.translate(x, y); ctx.scale(1, squash); ctx.translate(-x, -y);
        // the disc (limb-brightened, hot centre)
        ctx.globalCompositeOperation = 'source-over';
        g = ctx.createRadialGradient(x - R * 0.18, y - R * 0.18, R * 0.1, x, y, R);
        g.addColorStop(0,    '#FFFDF5');
        g.addColorStop(0.55, rgb(core));
        g.addColorStop(0.86, rgb(mix(core, [255,255,255], 0.22)));
        g.addColorStop(1,    rgb([core[0]*0.86, core[1]*0.74, core[2]*0.55]));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
        // specular pip
        g = ctx.createRadialGradient(x - R*0.3, y - R*0.3, 0, x - R*0.3, y - R*0.3, R * 0.22);
        g.addColorStop(0, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x - R*0.3, y - R*0.3, R * 0.22, 0, 7); ctx.fill();
        ctx.restore();
    }

    function drawMoon(x, y, Rm, alpha, elevAbs) {
        ctx.save();
        ctx.globalAlpha = alpha;
        // cool additive halo
        ctx.globalCompositeOperation = 'lighter';
        let g = ctx.createRadialGradient(x, y, Rm * 0.9, x, y, Rm * 3.4);
        g.addColorStop(0,   rgba([220,230,255], 0.30 * (0.5 + 0.5 * elevAbs)));
        g.addColorStop(0.4, rgba([206,218,250], 0.10));
        g.addColorStop(1,   rgba([200,215,255], 0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, Rm * 3.4, 0, 7); ctx.fill();
        // limb-darkened sphere, lit from upper-left
        ctx.globalCompositeOperation = 'source-over';
        g = ctx.createRadialGradient(x - Rm*0.3, y - Rm*0.3, Rm*0.2, x + Rm*0.1, y + Rm*0.1, Rm * 1.08);
        g.addColorStop(0, '#F4F1E9'); g.addColorStop(0.45, '#DAD7CC');
        g.addColorStop(0.72, '#B9B7AD'); g.addColorStop(0.92, '#8C8A82'); g.addColorStop(1, '#6E6C66');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, Rm, 0, 7); ctx.fill();
        // craters + terminator, clipped to the disc
        ctx.save();
        ctx.beginPath(); ctx.arc(x, y, Rm, 0, 7); ctx.clip();
        MOON_CRATERS.forEach(c => {
            const cx = x + c[0]*Rm, cy = y + c[1]*Rm, cr = c[2]*Rm;
            let cg = ctx.createRadialGradient(cx + cr*0.2, cy + cr*0.2, 0, cx, cy, cr);
            cg.addColorStop(0, 'rgba(60,58,54,0.35)'); cg.addColorStop(1, 'rgba(60,58,54,0)');
            ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, cr, 0, 7); ctx.fill();
            cg = ctx.createRadialGradient(cx - cr*0.3, cy - cr*0.3, 0, cx - cr*0.3, cy - cr*0.3, cr * 0.9);
            cg.addColorStop(0, 'rgba(255,253,245,0.28)'); cg.addColorStop(1, 'rgba(255,253,245,0)');
            ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx - cr*0.3, cy - cr*0.3, cr * 0.9, 0, 7); ctx.fill();
        });
        const tg = ctx.createLinearGradient(x - Rm, y, x + Rm, y);
        tg.addColorStop(0, 'rgba(20,22,34,0)'); tg.addColorStop(0.55, 'rgba(20,22,34,0)');
        tg.addColorStop(0.85, 'rgba(20,22,34,0.18)'); tg.addColorStop(1, 'rgba(14,16,26,0.42)');
        ctx.fillStyle = tg; ctx.fillRect(x - Rm, y - Rm, Rm * 2, Rm * 2);
        // limb kiss on the lit edge
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = 'rgba(255,255,250,0.4)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(x, y, Rm * 0.98, Math.PI * 1.05, Math.PI * 1.55); ctx.stroke();
        ctx.restore();
        ctx.restore();
    }

    function renderSky() {
        if (!w || !h) return;
        const time = state.skyTime;
        const cel = celestial(time);
        const pal = paletteAt(time);
        const cloudAmt = DIM[state.weather] ?? 0;

        // base sky gradient (desaturated toward grey by cloud cover)
        const grey = cel.e > 0 ? [154,163,176] : [16,19,28];
        const dsat = (cel.e > 0 ? 0.55 : 0.50) * cloudAmt;
        const g = ctx.createLinearGradient(0, 0, 0, h);
        pal.stops.forEach(st => g.addColorStop(clamp01(st[0]), rgb(mix(st[1], grey, dsat))));
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);

        // horizon haze
        if (pal.haze[3] > 0.001) {
            const hz = ctx.createLinearGradient(0, h * 0.5, 0, h);
            hz.addColorStop(0, rgba(pal.haze, 0));
            hz.addColorStop(1, rgba(pal.haze, pal.haze[3]));
            ctx.fillStyle = hz; ctx.fillRect(0, h * 0.5, w, h * 0.5);
        }

        // stars (suppressed under cloud)
        const starLevel = pal.star * (1 - cloudAmt);
        if (starLevel > 0.01) {
            ctx.save();
            ctx.fillStyle = '#ffffff';
            const ts = lastDraw / 1000;
            stars.forEach(s => {
                ctx.globalAlpha = starLevel * (0.55 + 0.45 * Math.sin(ts * s.sp + s.ph)) * Math.min(1, s.r);
                ctx.beginPath(); ctx.arc(s.x * w, s.y * h, s.r, 0, 7); ctx.fill();
            });
            ctx.restore();
        }

        // celestial bodies
        const cloudDim = 1 - 0.78 * cloudAmt;
        const R = Math.max(36, Math.min(64, Math.min(w, h) * 0.055));
        if (cel.sunW < 0.99) drawMoon(cel.x, cel.y, R * 0.92, (1 - cel.sunW) * cloudDim, cel.elevAbs);
        if (cel.sunW > 0.01) drawSun(cel.x, cel.y, R, cel.sunW * cloudDim, cel.p, cel.elevAbs);

        // overcast veil + fog wash
        if (cloudAmt > 0) {
            ctx.globalAlpha = 0.25 * cloudAmt;
            ctx.fillStyle = cel.e > 0 ? '#C4CCD6' : '#1A1F2C';
            ctx.fillRect(0, 0, w, h * 0.82);
            if (state.weather === 'fog') {
                ctx.globalAlpha = 1;
                ctx.fillStyle = rgba([200,205,215], 0.35 * cloudAmt);
                ctx.fillRect(0, 0, w, h);
            }
            ctx.globalAlpha = 1;
        }

        applyTheme(cel.e);
    }

    let lastPhase = null;
    function applyTheme(e) {
        const phase = e < -0.30 ? 'night' : e < -0.06 ? 'twilight' : e < 0.10 ? 'golden' : 'day';
        if (phase === lastPhase) return;
        lastPhase = phase;
        document.body.dataset.skyphase = phase;
        document.body.dataset.daylight = e >= 0 ? 'day' : 'night';
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', META[phase]);
    }

    function step() {
        if (state.mode === 'live') {
            state.target = ((state.anchorHour + (performance.now() - state.anchorPerf) / 3600000) % 24 + 24) % 24;
        } else if (state.mode === 'play') {
            const now = performance.now();
            const dts = (now - state.playLast) / 1000; state.playLast = now;
            state.target = ((state.target + dts * PLAY_SPEED) % 24 + 24) % 24;
        }
        if (state.snap) { state.skyTime = state.target; state.snap = false; return; }
        let d = state.target - state.skyTime;
        if (d > 12) d -= 24; if (d < -12) d += 24;
        if (Math.abs(d) < 0.008) { state.skyTime = state.target; }
        else state.skyTime = ((state.skyTime + d * 0.18) % 24 + 24) % 24;
    }

    function loop(ts) {
        if (!running) return;
        raf = requestAnimationFrame(loop);
        if (ts - lastDraw < 32) return;
        lastDraw = ts;
        step();
        renderSky();
        if (onFrame) onFrame(state);
    }
    function startLoop() {
        if (reduceQuery.matches) { kick(); return; }
        if (!running) { running = true; lastDraw = 0; raf = requestAnimationFrame(loop); }
    }
    function stopLoop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
    function kick() {
        // single static frame for reduced-motion / event-driven repaint —
        // snap straight to target since there is no loop to finish the easing
        if (reduceQuery.matches) { state.snap = true; step(); renderSky(); if (onFrame) onFrame(state); }
    }

    function init() {
        resize();
        genStars();
        const d = new Date();
        state.anchorHour = d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
        state.anchorPerf = performance.now();
        state.skyTime = state.target = state.anchorHour;
        state.mode = 'live'; state.snap = true;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 150);
        });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) stopLoop();
            else startLoop();
        });
        reduceQuery.addEventListener?.('change', () => { stopLoop(); startLoop(); });
        startLoop();
    }

    function setData(data) {
        const c = data.current;
        state.sr     = hoursFromISO(data.daily?.sunrise?.[0]) ?? state.sr;
        state.ss     = hoursFromISO(data.daily?.sunset?.[0])  ?? state.ss;
        state.srNext = hoursFromISO(data.daily?.sunrise?.[1]) ?? state.sr;
        const loc = hoursFromISO(c.time);
        if (loc != null) {
            state.anchorHour = loc;
            state.anchorPerf = performance.now();
            state.skyTime = state.target = loc;
        }
        state.weather = wmoTheme(c.weather_code);
        state.mode = 'live'; state.snap = true;
        lastPhase = null;          // force a theme refresh for the new location
        kick();
    }

    function scrubTo(hours) { state.mode = 'scrub'; state.target = clamp01(hours / 24) * 24; kick(); }
    // The live clock lives in (anchorHour @ anchorPerf); step() advances it. Just switch modes.
    function goLive() { state.mode = 'live'; kick(); }
    function togglePlay() {
        if (reduceQuery.matches) return false;
        if (state.mode === 'play') { state.mode = 'scrub'; return false; }
        state.mode = 'play'; state.playLast = performance.now(); return true;
    }
    function setHourWeather(code) { state.weather = wmoTheme(code); kick(); }
    function isDaytime() { return state.skyTime >= state.sr && state.skyTime < state.ss; }
    function currentHour() { return Math.round(state.skyTime) % 24; }

    return {
        init, setData, scrubTo, goLive, togglePlay, setHourWeather, isDaytime, currentHour,
        get mode() { return state.mode; },
        get time() { return state.skyTime; },
        set onFrame(fn) { onFrame = fn; },
    };
})();

// ─── Sky Timeline scrubber ─────────────────────────────────────────────────────

const Scrubber = (() => {
    const range   = document.getElementById('scrub-range');
    const liveBtn = document.getElementById('scrub-live');
    const playBtn = document.getElementById('scrub-play');
    const emojiEl = document.getElementById('scrub-emoji');
    const timeEl  = document.getElementById('scrub-time');
    const detailEl= document.getElementById('scrub-detail');
    const tempEl  = document.getElementById('scrub-temp');
    const axisEl  = document.getElementById('scrub-axis');

    let hourMap = {};        // 0..23 -> { temp, code, iso }
    let dragging = false;
    let lastHr = -1;

    range.min = '0'; range.max = '24'; range.step = '0.1';

    function buildMap(data) {
        hourMap = {};
        const today = data.current.time.split('T')[0];
        const H = data.hourly;
        if (H && H.time) {
            H.time.forEach((iso, i) => {
                if (iso.slice(0, 10) === today) {
                    hourMap[+iso.slice(11, 13)] = { temp: H.temperature_2m[i], code: H.weather_code[i], iso };
                }
            });
        }
        for (let hr = 0; hr < 24; hr++) {
            if (!hourMap[hr]) hourMap[hr] = { temp: data.current.temperature_2m, code: data.current.weather_code,
                                              iso: `${today}T${String(hr).padStart(2,'0')}:00` };
        }
    }
    function readout(hr, isNow) {
        const hm = hourMap[hr]; if (!hm) return;
        emojiEl.textContent  = wmoEmoji(hm.code);
        timeEl.textContent   = isNow ? t('now') : formatHour(hm.iso);
        detailEl.textContent = wmoLabel(hm.code);
        tempEl.textContent   = convertTemp(hm.temp) + '°';
    }
    function buildAxis() {
        axisEl.innerHTML = [0,6,12,18,23].map(hr => `<span>${formatHour(hourMap[hr].iso)}</span>`).join('');
    }
    function markLive(on) { liveBtn.classList.toggle('is-live', on); }
    function stopPlay() { playBtn.textContent = '▶'; playBtn.classList.remove('playing'); }

    function setData(data) {
        buildMap(data); buildAxis();
        const hr = SKY.currentHour();
        range.value = hr; lastHr = hr;
        readout(hr, true); markLive(true); stopPlay();
    }

    range.addEventListener('input', () => {
        dragging = true;
        if (SKY.mode === 'play') { SKY.togglePlay(); stopPlay(); }
        const val = parseFloat(range.value);
        const hr = Math.min(23, Math.round(val) % 24);
        SKY.scrubTo(val);
        SKY.setHourWeather(hourMap[hr]?.code ?? 0);
        readout(hr, false); markLive(false);
    });
    range.addEventListener('change', () => { dragging = false; });

    liveBtn.addEventListener('click', () => {
        stopPlay(); SKY.goLive();
        const hr = SKY.currentHour();
        range.value = hr; readout(hr, true); markLive(true);
        SKY.setHourWeather(hourMap[hr]?.code ?? 0);
    });

    playBtn.addEventListener('click', () => {
        const playing = SKY.togglePlay();
        if (playing) { playBtn.textContent = '❚❚'; playBtn.classList.add('playing'); markLive(false); }
        else stopPlay();
    });

    // Keep the thumb + readout following the sky during live / play.
    SKY.onFrame = (s) => {
        if (dragging) return;
        if (s.mode === 'play') {
            range.value = s.skyTime.toFixed(1);
            readout(Math.min(23, Math.round(s.skyTime) % 24), false);
        } else if (s.mode === 'live') {
            const hr = SKY.currentHour();
            if (hr !== lastHr) { lastHr = hr; range.value = hr; readout(hr, true); }
        }
    };

    return { setData };
})();

// ─── Init ─────────────────────────────────────────────────────────────────────

SKY.init();

document.getElementById('sound-toggle').addEventListener('click', (e) => {
    const b = e.currentTarget;
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
});

applyLanguage('en');
renderFavoritesBar();
