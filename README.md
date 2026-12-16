# REHMAT E-RAMADAN

A free, mobile-friendly Ramadan companion built as a static website/PWA for GitHub Pages. No account or backend is required.

## Included features

- English interface by default with an Urdu toggle; language and theme preference are saved.
- Current Gregorian date, selected-date control, and calculated Hijri date.
- Device location with permission, Peshawar fallback, and manual city/country search.
- Daily prayer timings with selectable calculation method and Hanafi/standard Asr setting.
- Manual local-mosque timing overrides for Fajr, sunrise, Dhuhr, Asr, Maghrib and Isha.
- Sehri/Fajr and Iftar/Maghrib display, next-prayer countdown and prayer schedule.
- Quran reader with Arabic, English/Urdu translation, surah selector, audio recitation, translation search and bookmarks.
- Tasbeeh counter with common adhkar, custom dhikr, targets, vibration, daily totals and session history.
- Daily worship checklist, Ramadan fasting calendar, reading-page log and daily notes.
- Duas with Arabic, meanings and references.
- Qibla bearing calculator, illustrative PKR Zakat calculator, Ramadan date override, dark mode and backup/restore.
- Contact links: `muhammad.maooz.dev@gmail.com` and `https://github.com/muhammad-maooz`.

## Publish on GitHub Pages

1. Extract the ZIP.
2. Upload all files and folders inside this project to the root of your GitHub repository. Keep the filenames together in the same folder.
3. Commit the changes to your default branch.
4. Open **Settings → Pages** in the repository, choose **Deploy from a branch**, select the default branch and `/ (root)`, then save.
5. Open the published Pages URL using HTTPS. On mobile, use the browser menu to add it to the home screen.

## Data and privacy

Your checklists, notes, Tasbeeh totals, bookmarks, date choices and settings are stored in your browser's local storage. They are not synced between devices automatically. Use **Tools → Backup & restore** to move your data. Do not clear browser site data unless you have exported a backup.

The app requests device location once on first use if the browser supports it. Location permission can be denied; the app then remains usable with Peshawar as the starting city or another city selected manually. Coordinates are sent to AlAdhan to calculate prayer times and to a reverse-geocoding service to show a city name.

## Free online data sources

- Prayer timings, Qibla/Hijri calendar conversions: [AlAdhan Prayer Times API](https://aladhan.com/prayer-times-api)
- Quran text, translations and search: [AlQuran Cloud API](https://alquran.cloud/api)
- Quran surah audio CDN: [AlQuran Cloud CDN](https://alquran.cloud/cdn)
- City lookup: [Photon](https://photon.komoot.io/) using OpenStreetMap data
- Reverse geocoding: [BigDataCloud reverse-geocode-client](https://www.bigdatacloud.com/geocoding-apis/free-reverse-geocode-to-city-api)

## Important notes

- AlAdhan prayer times are calculated estimates and may differ from the local mosque or Pakistan's official/local timetable. Check Fajr, Maghrib, Sehri and Iftar locally. The manual timing override is provided for this reason.
- Hijri and Ramadan dates are calculated estimates. Replace the first Ramadan date with the official local moon-sighting announcement when available.
- Quran translations represent interpretations of meaning. They are not the Arabic Quran or tafsir.
- The Zakat tool only performs an illustrative 2.5% calculation on the entered net amount. It does not decide nisab, hawl, asset eligibility or individual rulings; consult a qualified scholar.
- The app shell opens offline after it has been cached, but fresh prayer/Hijri data, Quran text and recitation require an internet connection.
- This is a static frontend. There is no server-side account, automatic cross-device sync or background push-notification service.

## Development

No build step is required. Edit `index.html`, `style.css`, `app.js`, `manifest.json`, `sw.js` and `icon.svg` directly. Check JavaScript syntax with:

```bash
node --check app.js
```
