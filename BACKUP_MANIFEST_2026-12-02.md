# FLOY backup manifest — 2026-12-02

This file records the known source-control and Render deployment state for recovery.
It is metadata, not a backup of learner data stored in individual browsers.

## FLOY German AI / Language Lab

- Repository: https://github.com/ashkanmohamadalizadeh1-hub/FLOY-Super-App-
- Working branch: `floyd-a1-completion`
- Snapshot branch: `backup/floy-language-lab-2026-12-02`
- Working branch head at backup inventory: `c053274d8a664f731035d4be9ea2139069fb7010` (includes the latest dictionary and cache updates).
- Preview service: `floyd-german-a1-preview`
  - Render service ID: `srv-dc7u476k1f9s73b9lhgg`
  - URL: https://floyd-german-a1-preview.onrender.com
  - Dashboard: https://dashboard.render.com/static/srv-dc7u476k1f9s73b9lhgg
  - Branch: `floyd-a1-completion`
  - Auto deploy: enabled on commit
  - Last verified deployment at inventory time: `dep-dc7u47ek1f9s73b9lia0`, status `live`
  - Deployed commit at inventory time: `71a1f8e04eab07675203a4794d8c85fb9d761d79` (app icon change)
  - IMPORTANT: this live deployment is older than the current GitHub branch head above; the Render service is connected to the correct branch, but the latest code was not yet present in its latest recorded deployment when checked.
- Main service: `floyd-german-ai`
  - Render service ID: `srv-dc7hnl67bikc73fp7n5g`
  - URL: https://floyd-german-ai.onrender.com
  - Dashboard: https://dashboard.render.com/static/srv-dc7hnl67bikc73fp7n5g
  - Branch: `main`
  - Auto deploy: enabled on commit
  - Last verified deployment at inventory time: `dep-dc7i07ui0phs73f28lbg`, status `live`
  - Deployed commit: `5723fc8758e209bec5d836950e0fa3c38b4afa61`

## RejimYar Render services (same Render workspace)

- Preview service: `rejimyar-v2-preview`, ID `srv-dc7a0oeq1p3s73efg240`, URL https://rejimyar-v2-preview.onrender.com, branch `v2-bmr-tdee`, last observed deploy `dep-dc7evamk1f9s73dj46b0` = `live`.
- Main service: `rejimyar`, ID `srv-dc781n40916s73esf9pg`, URL https://rejimyar.onrender.com, branch `main`, last observed deploy `dep-dc781nk0916s73esfbg0` = `live`.

## Important data-retention notes

1. GitHub stores source files and commit history. The snapshot branch preserves the Language Lab working tree as it existed when the branch was created.
2. Render Static Sites serve files from GitHub; they are not a persistent database or a backup location for browser storage.
3. The current German learning app stores progress, completed lessons, reviewed words, daily activity and quiz history in browser `localStorage` under key `floydA1`. That data belongs to each learner's browser/device and is NOT automatically uploaded to GitHub or Render. Clearing browser data, changing browser/device, or using private mode can make it unavailable.
4. This manifest does not contain a copy of any learner's `localStorage`, Render secrets/environment values, or a full downloadable ZIP. No secrets should be committed to GitHub.
5. Before calling the project fully backed up, implement and test an explicit learner-data export/import (JSON) feature, and decide on a secure cloud database/backup policy for multi-device sync. Export must be initiated by the learner; no browser data is accessible to this backup operation.

## Recovery order

1. Restore source from `backup/floy-language-lab-2026-12-02`.
2. Reconnect/recreate the Render preview service from the repository and branch above if needed.
3. Restore learner progress only from a learner-created JSON export (not available in this repository snapshot).
4. Keep `main` unchanged until the user explicitly approves release.
