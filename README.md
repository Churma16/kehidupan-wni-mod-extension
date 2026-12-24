# Kehidupan WNI Mod Profesi

An Edge/Chrome extension that adds six extra professions to the Kehidupan WNI
web game: **Artis**, **Pengemis**, **Bandar Judol**, **Penggali** (juru gali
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

| Job | Entry | Salary | Perk |
|---|---|---|---|
| Artis | Rp800rb | Rp3jt | +Rp250rb per owned property (max 9); +Rp400rb if a Kreator Konten is at the table |
| Pengemis | free | Rp1.7jt | +Rp200rb when another player crosses your tile (BPJS payer: Rp300rb, Perampok: Rp0) |
| Bandar Judol | Rp500rb | Rp2.8jt | +Rp100rb per Judol spin at the table; Polisi cuts it to Rp50rb, Artis adds Rp50rb |
| Penggali | free | Rp2jt | +Rp2jt when another player dies, +Rp500rb on Kritis; Dukun/Perampok +50%, Dokter -50% |
| Tukang Pijat | free | Rp2jt | +1 HP each payday (max 10); +Rp150rb per opponent with BPJS |
| Pecandu Judol | free | Rp2.2jt | Salary and every payment roll a die; forced gamble of Rp250rb each turn; Bandar Judol takes 10% of his losses; Polisi neutralises 5-6 |

## Interactions

- Artis + Kreator Konten: +Rp400rb per payday.
- Bandar Judol + Polisi: commission drops to Rp50rb.
- Bandar Judol + Artis: commission rises by Rp50rb.
- Penggali + Dukun/Perampok: death bonus +50%.
- Penggali + Dokter: death bonus -50%.
- Tukang Pijat + opponents with BPJS: +Rp150rb each.
- Pengemis + BPJS payer: donation Rp300rb; Perampok pays nothing.
- Pecandu Judol + Bandar Judol: 10% of every Pecandu loss goes to the Bandar.
- Pecandu Judol + Polisi: 5-6 results are treated as neutral.

All interactions are conditional: if the counterpart job is not at the table,
the base numbers apply.

## Notes

- The mod never hooks the dice, cash buttons, or HP of other players; it only
  widens the job pool and applies its own payday/payment/death/spin effects.
- The HUD paints unknown job ids with the grey "no job" colour, so the mod
  repaints its own chips with a palette that matches the vanilla jobs.
- Job names mostly fit the chip; the HUD splits names on spaces and stacks each
  word, which is why the grave digger is shown as **Penggali**.
- Use it in private rooms with friends who are fine with modded jobs.

## Layout

- `manifest.json` - MV3 manifest, content script with `all_frames` because the
  game runs inside a cross-origin itch.io iframe.
- `mod.js` - jobs, hooks, interactions, and the panel.
- `icon128.png` - extension icon.
