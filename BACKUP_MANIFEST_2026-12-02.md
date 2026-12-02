# FLOY German AI — Backup Manifest
Date: 2026-12-02

## Source snapshot
- Repository: https://github.com/ashkanmohamadalizadeh1-hub/FLOY-Super-App-
- Working branch: `floyd-a1-completion`
- Snapshot branch: `backup/floy-language-lab-2026-12-02-v2`
- Snapshot commit: `1690b186a3802a716cebdd3b412c6453e927d758`
- Scope: current FLOY German AI A1 source, including the local JSON export/import backup feature.

## Render
- Preview service: `floyd-german-a1-preview`
- URL: https://floyd-german-a1-preview.onrender.com
- Service ID: `srv-dc7u476k1f9s73b9lhgg`
- Branch: `floyd-a1-completion`
- Auto deploy: enabled (commit trigger)
- Last observed deployment at audit time: `dep-dc7u47ek1f9s73b9lia0`, live, commit `71a1f8e04eab07675203a4794d8c85fb9d761d79`.
- Important: that deployment predates the backup-feature commit. Do not assume the preview site is serving this snapshot until a deployment for commit `1690b186a3802a716cebdd3b412c6453e927d758` is confirmed.

## Learner data and backup
- Learner state is stored in browser `localStorage` under key `floydA1`.
- State includes completed lessons, reviewed words, start date, active dates, daily task completion, quiz scores, and quiz history.
- Browser localStorage is device/browser-specific. It is not automatically stored in GitHub or Render.
- The app now provides JSON export and import on the working branch. Import validates the file structure, asks for confirmation, and downloads a pre-restore backup before replacing current state.
- The export/import flow has passed JavaScript syntax validation only; browser round-trip testing is still required.
- No Render Postgres instance was found during this audit. No cloud learner-data database or automatic cloud sync is configured.
- Never commit user backup JSON files, credentials, API keys, or other secrets to this repository.

## Next data-protection steps
1. Confirm preview deployment for the snapshot commit.
2. Test export → clear storage → import → verify all state fields in a real browser.
3. Design authenticated cloud sync and database backups only after reviewing costs and obtaining approval for any paid resource.
