# Kehidupan WNI Mod Profesi

An Edge/Chrome extension that adds six extra professions to the Kehidupan WNI
web game: **Artis**, **Pengemis**, **Bandar Judol**, **Tukang Gali** (juru gali
kubur), **Tukang Pijat**, and **Pecandu Judol**.

Only the **room host** needs this extension. Other players do not install
anything: the host adds the professions to the job pool, and clients render the
job id as the label, so their HUD stays readable.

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

| Job | Entry | Salary | BPJS | Perk |
|---|---|---|---|---|
| Artis | Rp1.5jt | Rp4jt | No | +Rp400rb per owned property (max 6, skipped when intern); +Rp600rb if a Kreator Konten is at the table |
| Pengemis | free | Rp1.7jt | No | +Rp200rb when another player crosses your tile (BPJS payer: Rp300rb, Perampok: Rp0); supports 30- and 40-tile boards |
| Bandar Judol | Rp1jt | Rp4.2jt | No | +Rp100rb per Judol spin (Solo & Online; Polisi cuts to Rp50rb, Artis adds Rp50rb), plus 50% of Judol net losses, 20% of Judol net wins, and 10% of Pecandu Judol losses |
| Tukang Gali | free | Rp2.5jt | No | +Rp150rb per 1 HP lost by another player, +Rp500rb on Kritis, +Rp2jt on death (Dukun/Perampok +50%, Dokter -50%) |
| Tukang Pijat | Rp300rb | Rp2.8jt | Yes | +1 HP each payday (max 10) and +Rp250rb per alive opponent with BPJS; same-tile encounter heals opponent +1 HP for Rp150rb (free for teammates, skips Perampok) |
| Pecandu Judol | free | Rp2.2jt | No | Salary and payments roll a die (2x shortfall becomes arrears); forced gamble of Rp100rb each turn; Bandar Judol takes 10% of losses; Polisi neutralises 5-6 on the forced turn gamble |

## Interactions

- Artis + Kreator Konten: +Rp600rb per payday.
- Bandar Judol + Polisi: spin commission drops to Rp50rb.
- Bandar Judol + Artis: spin commission rises by Rp50rb.
- Tukang Gali + Dukun/Perampok: death bonus +50%.
- Tukang Gali + Dokter: death bonus -50%.
- Tukang Pijat + opponents with BPJS: +Rp250rb each; same-tile encounter heals +1 HP for Rp150rb (free for teammates, Perampok skipped).
- Pengemis + BPJS payer: donation Rp300rb; Perampok pays nothing.
- Pecandu Judol + Bandar Judol: 10% of every Pecandu loss goes to the Bandar (vanilla Judol spins also grant Bandar 50% of net losses and 20% of net wins).
- Pecandu Judol + Polisi: 5-6 results on the forced turn-start gamble are treated as neutral.

All interactions are conditional: if the counterpart job is not at the table,
the base numbers apply.

## Notes

- The mod never hooks the dice, cash buttons, or HP of other players; it only
  widens the job pool (showing 4 job offer cards instead of 3 when enabled) and
  applies its own payday/payment/death/encounter/spin effects.
- The HUD paints unknown job ids with the grey "no job" colour, so the mod
  repaints its own chips with a palette that matches the vanilla jobs.
- Job names mostly fit the chip; the HUD splits names on spaces and stacks each
  word, which is why the grave digger is shown as **Tukang Gali**.
- Use it in private rooms with friends who are fine with modded jobs.

## Layout

- `manifest.json` - MV3 manifest declaring `src/ui/panel.css` and ordered classic
  content scripts (`world: "MAIN"`, `all_frames: true` because the game runs
  inside a cross-origin itch.io iframe).
- `src/core/` - job-agnostic infrastructure:
  - `state.js` - double-install guard and shared internal bootstrap state.
  - `game-api.js` - game state, cash, dice, and player helper API (`ctx`).
  - `registry.js` - profession registry, `JOBS` pool management, and hook dispatcher.
  - `hooks.js` - monkey-patches for `Engine`, `Net`, and `I18N`.
  - `watchers.js` - polling watchers for turn changes, movement, and death/crit transitions.
- `src/jobs/` - self-contained profession modules (`artis.js`, `pengemis.js`,
  `bandar-judol.js`, `penggali.js`, `tukang-pijat.js`, `pecandu-judol.js`)
  registered via `mod.registerJob(...)`.
- `src/ui/` - floating control panel (`panel.js`, `panel.css`) and HUD chip
  color painter (`chip-painter.js`).
- `src/main.js` - entry point wiring core, UI, public `window.__wniMod` API, and boot loop.
- `icon128.png` - extension icon.
