# Kehidupan WNI Mod Profesi

An Edge/Chrome extension that adds five extra professions to the Kehidupan WNI
web game: **Artis**, **Bankir**, **Pemulung**, **Kurir Kilat**, and **Guru Les**.

Only the **room host** needs this extension. Other players do not install
anything: the host adds the professions to the job pool, and clients render the
job id as the label ("Artis", "Bankir", ...), so their HUD stays readable.

## Install (host only)

1. Download the zip from the latest release and extract it.
2. Open `edge://extensions`, enable **Developer mode**.
3. Click **Load unpacked** and select the extracted folder.
4. Open the game (the itch.io page or the direct game URL), go online, and create
   the room.
5. Click **AKTIFKAN PROFESI+** on the green panel at the top-left.

The panel tag shows `ON` when the professions are in the job pool. The panel
only matters on the host; on a client it says "Online: klien".

## Professions

| Job | Entry | Salary | Passive |
|---|---|---|---|
| Artis | Rp800rb | Rp3jt | +Rp300rb per owned property (max 9) |
| Bankir | Rp1jt | Rp2.5jt | 2% cash interest each payday (max Rp3jt) |
| Pemulung | free | Rp1.8jt | +Rp250rb every time you pass Tanggal 1 |
| Kurir | Rp150rb | Rp2.6jt | none |
| Guru | Rp250rb | Rp2.4jt | none |

Passives are applied by the host inside `Engine.payday` / `Engine.salaryNow`, so
the money still syncs to every client through the normal cash broadcast.

## Notes

- The mod never hooks the dice, cash buttons, or HP. It only widens the job pool.
- The HUD paints unknown job ids with the grey "no job" colour, so the mod
  repaints its own chips with a palette that matches the vanilla jobs.
- Job names are single words (`Artis`, `Bankir`, `Pemulung`, `Kurir`, `Guru`)
  because the HUD splits names on spaces and stacks each word on its own line.
- Job ids are plain words (`Artis`, `Bankir`, ...) because an unmodded client
  falls back to the id when it has no translation for it.
- The game updates its bundle often. If the panel stops appearing after an
  update, check that `Engine.payday`, `Engine.salaryNow`, `I18N.tm`, and `JOBS`
  still exist, then adjust `mod.js`.
- Use it in private rooms with friends who are fine with modded jobs.

## Layout

- `manifest.json` - MV3 manifest, content script with `all_frames` because the
  game runs inside a cross-origin itch.io iframe.
- `mod.js` - jobs, passives, i18n overrides, and the panel.
- `icon128.png` - extension icon.
