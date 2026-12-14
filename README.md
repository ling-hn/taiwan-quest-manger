# Taiwan Quest — Mission Control v0.1

Mobile-first, static, offline-capable operator console. No dependencies, server, credentials, or build step.

## GitHub Pages

1. Create a repository named `taiwan-quest-mission-control` (public is sufficient for the empty application shell).
2. Upload the contents of this folder to the repository root, not the parent folder. Keep `.nojekyll` if possible.
3. Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/(root)` → Save.
4. Open the published HTTPS address shown in Settings → Pages. On a phone, use Safari or Chrome and add to the home screen.
5. Import private mission data through Backup → Import JSON. Never upload private backups or real assets to the repository.

## Features

- Dashboard and six editable empty F-series mission entries; add M-series missions yourself.
- Status, start/end timestamps, player answers, notes, solution dossiers, four hint levels and usage tracking.
- Local backup attachments (20 MB total), Field Device URL, operation log.
- IndexedDB storage; full JSON export/import including attachments. Import replaces all existing records.
- Service worker caches the app shell only; first online load required. No cross-device synchronization.

## Privacy and limitations

This is a public application shell, not a password-protected portal. Private information is stored locally in the browser, unencrypted, and is not uploaded by the app. A person with access to the device/browser or other code on the same origin may access it. Use a separate browser profile or device; avoid publishing other untrusted pages on the same GitHub Pages origin. Export backups frequently and store them securely. Browser data can be cleared or evicted. Do not upload private JSON to GitHub. External Field Device links do not guarantee offline operation. Actual Field Device integration, PIN lock, and final assets are not included. One active operator tab at a time.

## Acceptance test on phone

1. Open once online; add a mission and edit an answer and hint.
2. Change state and use a hint; verify dashboard and operation log.
3. Add a small file and export JSON. Restore JSON (replacement confirmed).
4. Close/reopen, then activate airplane mode and reopen; confirm data and app shell remain accessible.
5. Verify file preview/download and home-screen icon. Repeat on the intended iOS or Android device.

## Local testing

Serve the folder with `python -m http.server 8000` and open `http://localhost:8000`. A standalone preview HTML may also be supplied separately; local file storage behavior depends on the browser and the service worker is disabled in file mode.

## Release maintenance

When changing shell files, increment `CACHE` in `sw.js` to invalidate the previous shell. Back up operator data before updating.
