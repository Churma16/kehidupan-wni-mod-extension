# Kehidupan WNI — Referensi 26 Profesi Vanilla & Hook Points Mod

> Diekstrak langsung dari live build `https://html-classic.itch.zone/html/21846012/index.html?v=1798091560` (`js/*?v=16.012175`).

## 1. Tabel 26 Profesi Vanilla vs 6 Profesi Mod

### 26 Profesi Vanilla

| ID | Nama | Masuk | Gaji | BPJS | Warna | Perk Utama | Team Synergy |
|---|---|---|---|---|---|---|---|
| `JOB-PARKIR` | **Tukang Parkir** | Gratis | Rp2 jt | Tidak | `#8B5E34` | Sewa properti Komersial milik lawan 50% lebih murah; bebas biaya parkir; biaya parkir naik 3× dan semua uang parkir masuk ke kamu, baik di propertimu maupun milik lawan | Rekan bebas biaya parkir. Sewa hunian lawan 30% lebih murah untuk rekan |
| `JOB-KULI` | **Kuli Bangunan** | Gratis | Rp3 jt | Tidak | `#2BA8E0` | Dapat 50% dari biaya upgrade setiap kali lawan meng-upgrade properti; upgrade propertimu sendiri 50% lebih murah | Rekan upgrade properti: diskon 25% |
| `JOB-OJOL` | **Driver Ojol** | Rp200 rb | Rp2.5 jt | Tidak | `#65A30D` | +Rp50rb untuk setiap angka dadu saat kamu berjalan di giliran normal | Rekan berjalan: +Rp20rb per angka dadunya |
| `JOB-PKL` | **Pedagang Kaki Lima** | Rp300 rb | Rp3–7 jt (variabel) | Tidak | `#1E4FA3` | Semakin lama sampai ke Tanggal 1, semakin besar gajinya: Rp1jt untuk tiap kali melempar dadu dalam 1 putaran (paling sedikit Rp3jt, paling banyak Rp7jt) | Rekan +1 HP tiap gajian. Rekan butuh 5 lemparan atau lebih untuk satu putaran: gajinya +Rp1jt |
| `JOB-BERSIH` | **Petugas Kebersihan** | Gratis | Rp2.5 jt | Tidak | `#65A30D` | Sewa properti Hunian milik lawan 50% lebih murah; bebas biaya pemeliharaan; biaya pemeliharaan lawan jadi 2× lipat dan semuanya masuk ke kamu | Rekan bebas biaya pemeliharaan. Sewa komersial lawan 10% lebih murah untuk rekan |
| `JOB-KURIR` | **Kurir Paket** | Rp300 rb | Rp3.5 jt | Tidak | `#EC5FA0` | Tiap mendarat di properti lawan atau properti kosong, gaji bulan itu naik Rp1jt (maksimal 4×, ikut dihitung di THR) | Rekan mendarat di properti lawan atau properti kosong: gaji rekan bulan ini +Rp500rb (maks. 2×) |
| `JOB-KASIR` | **Kasir** | Rp300 rb | Rp3 jt | Ya | `#EC5FA0` | Sewa properti komersialmu 25% lebih mahal | Sewa properti komersial rekan +20% |
| `JOB-SATPAM` | **Satpam** | Rp500 rb | Rp3.5 jt | Ya | `#8F1D3F` | Gaji +Rp100rb untuk tiap properti yang sudah terbeli di papan, milik siapa pun dan level berapa pun (maksimal +Rp3jt). Perampok yang bertemu kamu berkurang −4 HP & profesinya dicabut; kamu dapat honor Rp4jt. Di penjara cukup 2 kesempatan (denda Rp300rb atau tebusan Rp2jt tetap sama). | Gaji rekan +Rp15rb per properti yang sudah terbeli di papan. Rekan dipenjara paling lama 2 kesempatan |
| `JOB-BURUH` | **Buruh Pabrik** | Rp500 rb | Rp4 jt | Ya | `#F27B1A` | Peringkat kekayaanmu paling bawah saat gajian: gaji naik Rp2jt. Paling atas: gaji naik Rp1jt. Tiap dadu double saat jalan normal, gaji bulan itu naik Rp500rb (maksimal 6×, ikut dihitung di THR) | Rekan dapat double saat jalan normal: gajinya +Rp400rb (maks. 6×) |
| `JOB-HONORER` | **Guru Honorer** | Rp100 rb | Rp2 jt | Tidak | `#65A30D` | +Rp4jt tiap lawan lolos magang (termasuk selesai Magang di Awal), +Rp2jt tiap lawan gagal magang | Rekan magang tanpa batas lemparan dengan gaji penuh. Lawan lolos magang: rekan +Rp2jt, gagal: rekan +Rp1jt |
| `JOB-PNS` | **PNS** | Rp1.5 jt | Rp5 jt | Ya | `#F27B1A` | Kebal SATU KALI dari kartu Aksi, Nasib, Penalti yang membuatmu kehilangan pekerjaan. Wild Ijazah Dipertanyakan & Tukar Nasib tetap mempan. | Rekan dipecat: dapat pesangon 1× gaji (kecuali SP3) |
| `JOB-SWASTA` | **Karyawan Swasta** | Rp1 jt | Rp5 jt | Ya | `#F27B1A` | Gaji naik Rp500rb tiap 2 bulan bekerja (maksimal +Rp2jt) | Gaji rekan +5% |
| `JOB-SALES` | **Sales** | Rp200 rb | Rp2–6 jt (variabel) | Ya | `#EC5FA0` | Gaji 2–6jt: makin sedikit lemparan dadu per putaran, makin besar gajinya; komisi Rp200rb untuk tiap Rp1jt penjualan aset lawan dan jual-beli properti antarpemain | Rekan jual aset: hasilnya +10%. Properti rekan dibeli lawan: rekan dan Sales sama-sama dapat komisi 20% dari bank |
| `JOB-PROGRAMMER` | **Programmer** | Rp1.5 jt | Rp6 jt | Ya | `#F27B1A` | Begadang: tiap 1 HP yang berkurang, gaji naik Rp200rb | Gaji rekan +Rp100rb tiap 1 HP rekan yang berkurang |
| `JOB-POLISI` | **Polisi** | Rp2 jt | Rp5.5 jt | Ya | `#8F1D3F` | +Rp150rb tiap lawan urus surat di Kantor Polisi atau masuk penjara; +Rp1jt tiap lawan mengambil Kartu Penalti atau menebus diri keluar penjara; bebas penjara 1×. Perampok yang bertemu kamu langsung dipenjara & kamu dapat honor Rp3jt. | Rekan dipenjara: tebusannya cukup Rp1jt |
| `JOB-DOKTER` | **Dokter** | Rp3 jt | Rp7 jt | Ya | `#65A30D` | Dapat 50% biaya Rumah Sakit lawan (bukan beli BPJS), atau 100% bila lawan berobat pakai BPJS; +Rp3jt tiap lawan bangkit dari Kritis atau wafat. Bertemu lawan di petak yang sama: dia +2 HP dan membayarmu Rp200rb (hanya bila HP-nya belum penuh & uangnya lebih dari Rp200rb; Perampok tidak bisa diobati). | Biaya Rumah Sakit rekan diskon 50%, termasuk bangkit dari Kritis |
| `JOB-PENGUSAHA` | **Pengusaha** | Rp2.5 jt | Rp5 jt | Tidak | `#1E4FA3` | Gaji naik Rp750rb untuk tiap properti komersial yang kamu miliki (maksimal +Rp3jt); cicilan pemain yang mengambil alih kredit propertimu dibayar kepadamu | Gaji rekan +Rp300rb tiap properti komersial miliknya (maks. Rp1,5jt) |
| `JOB-PEJABAT` | **Pejabat** | Rp4 jt | Rp8 jt | Ya | `#8B5E34` | Gaji jadi Rp9jt selama ada Pegawai Pajak, Polisi, atau Ormas di permainan; jabatan dicabut jika menjalani hukuman penjara sampai habis | Biaya masuk kerja rekan diskon 50%, tapi rekan yang masuk penjara langsung dipecat |
| `JOB-PENGACARA` | **Pengacara** | Rp2 jt | Rp5.5 jt | Ya | `#8F1D3F` | Honor Rp1jt dari lawan yang masuk penjara; Rp1jt tiap lawan keluar penjara (dari tebusan Rp2jt bila lawan menebus diri, dari bank bila bebas lewat dadu double atau masa tahanan habis); Rp1jt dari biaya Laporan dan Rp2jt dari uang suap | Rekan melapor gratis. Tiap ada pemain lain yang melapor: rekan +Rp1jt. Denda Korupsi rekan diskon 50% |
| `JOB-PERAMPOK` | **Perampok** | Gratis | Rp1.5 jt | Tidak | `#DC2626` | Rampok lawan di petakmu: −3 HP & 50% uangnya (maks. Rp8jt); kalau lawan tewas, semua uangnya jadi milikmu. Bank: +Rp4jt, tak bisa pinjam. Kebal dari kartu yang mencabut pekerjaan (kecuali Ketagihan Nganggur & Memutuskan Resign) dan tidak bisa jadi sasaran Ijazah Dipertanyakan. Masuk penjara lewat cara apa pun (termasuk ke Kantor Polisi): denda 50% uang & dipecat. | Rekan dapat 10% dari hasil rampokan (dari bank). Kalau rekan dipenjara, Perampok ikut dipenjara |
| `JOB-ORMAS` | **Ormas** | Rp1.5 jt | Rp3 jt | Tidak | `#8B5E34` | Saat lawan membeli properti komersial, lawan wajib membayar tambahan 25% dari harga dasar kepadamu, di luar harga beli properti | Rekan Beli Langsung properti lawan 10% lebih murah. Properti rekan 5% lebih mahal kalau dibeli langsung lawan |
| `JOB-PAJAK` | **Pegawai Pajak** | Rp1 jt | Rp4.5 jt | Ya | `#1FB5A3` | Semua pajak yang dibayar pemain lain di petak Kantor Pajak masuk ke kamu. Mendarat di Kantor Pajak, kamu justru menerima Rp100rb + Rp50rb untuk tiap aset yang kamu punya. Setiap gajian, gaji pemain lain (termasuk THR) dipotong 5% dan potongannya masuk ke kamu. Tiap sewa yang diterima lawan juga dipotong 5% untukmu. Uang yang berpindah antarpemain lewat Pinjem, Minta, dan Beri Duit dipotong 10% untukmu. | Gaji dan THR rekan tidak dipotong pajak. Rekan di Kantor Pajak dan kena Pajak Bumi dan Bangunan: diskon 50% |
| `JOB-BANK` | **Pegawai Bank** | Rp1.5 jt | Rp5 jt | Ya | `#1FB5A3` | Komisi 10% tiap lawan mencairkan Pinjaman Bank dan 10% dari sisa kredit tiap lawan membeli properti dengan DP. Semua bunga Pinjaman Bank lawan masuk ke kamu. Pinjaman Bank-mu sendiri tanpa bunga. Komisi dibayar oleh bank, bukan dari uang lawan. | Rekan mendarat di Kantor Bank: dapat 10% dari nilai semua propertinya (maks. Rp5jt). Pinjaman Bank rekan bebas bunga |
| `JOB-JURAGAN` | **Juragan** | Rp2 jt | Rp4 jt | Tidak | `#1E4FA3` | Gaji naik Rp1jt untuk tiap properti Hunian yang kamu miliki (maksimal +Rp4jt). Beli hunian dengan kredit cukup DP 15%. | Gaji rekan +Rp200rb tiap hunian miliknya (maks. Rp1jt) |
| `JOB-KREATOR` | **Kreator Konten** | Rp500 rb | Rp3 jt | Tidak | `#2BA8E0` | Tiap kartu Aksi, Nasib, atau Penalti yang diambil menaikkan gaji bulan ini +Rp750rb, baik kamu sendiri maupun pemain lain yang ambil (maksimal 8 kartu, ikut dihitung di THR). Berhenti atau dipecat? Bonusnya tetap cair di Tanggal 1 berikutnya. | Rekan mengambil kartu: gaji rekan bulan ini +Rp500rb (maks. 2×) |
| `JOB-DUKUN` | **Dukun** | Gratis | Rp2 jt | Tidak | `#6B2FA0` | Lawan di petak yang sama kena santet: −1 HP tiap gilirannya selama 3 giliran, bisa hingga Kritis (termasuk Wild Santet milikmu); pemain di Rumah Sakit aman. Tuyul: +Rp400rb dari uang lawan tiap HP-nya berkurang karena santet (kurang = ditambah bank), dan +Rp2jt kalau santetmu membuatnya Kritis. Kebal Santet, Pesugihan, Mencari Tumbal, dan Kesurupan. Tiap ada yang berobat Ruqyah, kamu −2 HP. Masuk penjara atau Kritis: dipecat. | Tiap HP lawan yang hilang karena santet: rekan +1 HP, atau +Rp100rb kalau HP-nya sudah penuh. Rekan kebal Santet dari kartu Wild |

### Perbandingan Balance: Vanilla vs 6 Profesi Mod

| Metrik | 26 Profesi Vanilla | 6 Profesi Mod (`src/jobs/`) |
|---|---|---|
| **Rentang Gaji Dasar** | Rp1,5 jt (Perampok) – Rp8 jt (Pejabat), rata-rata ~Rp4,2 jt | Rp1,7 jt (Pengemis) – Rp3 jt (Artis), rata-rata ~Rp2,28 jt |
| **Biaya Masuk** | Gratis (5 job) s.d. Rp4 jt (Pejabat) | Gratis (4 job), Rp500 rb (Bandar), Rp800 rb (Artis) |
| **BPJS** | 13/26 profesi (50%) | 0/6 profesi (semua non-BPJS) |
| **Team Synergy (`jsyn`)** | 26/26 profesi punya bonus khusus untuk rekan setim | Belum ada (`I18N.tm("jsyn", id)` belum di-override) |
| **Interaksi Antar-Profesi** | Banyak langsung di `board.js`/`engine.js`/`turn.js`/`crit.js` (Perampok vs Satpam/Polisi, Dukun vs Dokter/Ruqyah, Pajak vs semua) | 10 interaksi lintas meja (Kreator, Polisi, Dokter, Dukun, Perampok, BPJS, Bandar↔Pecandu) |

## 2. Arsitektur Implementasi Profesi di Kode Vanilla

Game memisahkan **data statis** (`window.JOBS` di `js/core/data.js`), **teks & terjemahan** (`I18N.t`/`I18N.tm` di `js/core/i18n-data.js`), dan **logika perk** yang tersebar di modul gameplay:

- `js/core/engine.js`: `salaryNow`, `payday`, `checkTHR`, `upkeep`, `dpPct`, `bankRate`, `rentTax`, `bankCommission`, `jobShield`, `jobBonus`, `upCost`, `hospFee`, `syn` (Team Synergy).
- `js/game/board.js`: efek mendarat di petak & bertemu lawan (`encounter`, `dukunSantet`, `tuyul`, `robOne`, `robberCaught`, `robberGuarded`, `doctorHeal`, `landProp`, `landPolice`, `landBank`, `landHospital`, `landTax`, `payParking`, `tradeComm`, `rentTax`, `bankerComm`).
- `js/game/turn.js`: giliran, penjara & tebusan (`jailPlayer`, `lawyerOut`, `passStart`, `play`).
- `js/game/cards.js`: kartu Aksi/Nasib/Penalti (`drawAndShow`, `payPenaltyCop`).
- `js/game/jobs.js`: `JOB_COLORS`, `G.jobColor`, `G.salText`, `G.jobOffers`, `G.jobCardHTML`, `G.jobButtons`, `G.takeJob`, `G.canIntern`.
- `js/game/crit.js`, `report.js`, `p2p.js`, `wild.js`, `teams.js`, `judol.js`: kritis, laporan/suap, transfer P2P, kartu Wild, tim, dan mesin Judol.

## 3. Peta Referensi Kode per Profesi Vanilla (`file:line`)

### Tukang Parkir (`JOB-PARKIR`) — 6 lokasi perk
- `js/online/social.js:103` — `const jobs = ['JOB-PARKIR', 'JOB-KULI', 'JOB-OJOL', 'JOB-PKL', 'JOB-KURIR', 'JOB-KASIR'], n = 6 + Math.floor(rnd() * 30), g = [];`
- `js/ui/cue.js:93` — `'JOB-PARKIR': ['properti Komersial', 'uang parkir', 'Commercial property', 'parking fees are tripled', '商業物件', '駐車料金は3倍'],`
- `js/core/engine.js:504` — `if (kind === 'RES' && syn(state, payer, 'JOB-PARKIR')) fee *= 1 - CFG.SYN.RENT_RES;`
- `js/game/board.js:328` — `const avail = Math.min(p.cash, fee), rs = Engine.syn(G.state, p, prop.kind === 'COM' ? 'JOB-BERSIH' : 'JOB-PARKIR');   // v1.91 diskon sewa dari rekan`
- `js/game/board.js:582` — `const pk = Engine.syn(G.state, p, 'JOB-PARKIR');`
- `js/game/career.js:20` — `const jobs = ['JOB-PARKIR', 'JOB-KULI', 'JOB-OJOL', 'JOB-PKL', 'JOB-KURIR', 'JOB-KASIR'], g = [];`

### Kuli Bangunan (`JOB-KULI`) — 5 lokasi perk
- `js/online/social.js:103` — `const jobs = ['JOB-PARKIR', 'JOB-KULI', 'JOB-OJOL', 'JOB-PKL', 'JOB-KURIR', 'JOB-KASIR'], n = 6 + Math.floor(rnd() * 30), g = [];`
- `js/ui/cue.js:94` — `'JOB-KULI': ['lawan meng-upgrade', 'upgrade propertimu', 'a rival upgrades', 'your own upgrades', '相手がアップグレード', '自分のアップグレード'],`
- `js/core/engine.js:129` — `(jobOf(p, 'Kuli Bangunan') ? 1 - CFG.KULI_UP_DISC : syn(state, p, 'JOB-KULI') ? 1 - CFG.SYN.UP_DISC : 1));`
- `js/game/board.js:364` — `const syn = isKuli ? '' : G.synChip(p, 'JOB-KULI', 'syn.disc', 25);`
- `js/game/career.js:20` — `const jobs = ['JOB-PARKIR', 'JOB-KULI', 'JOB-OJOL', 'JOB-PKL', 'JOB-KURIR', 'JOB-KASIR'], g = [];`

### Driver Ojol (`JOB-OJOL`) — 6 lokasi perk
- `js/core/config.js:130` — `INTERN_PCT: { 'JOB-OJOL': .5, 'JOB-PKL': .5, 'JOB-KURIR': .5, 'JOB-KREATOR': .5, 'JOB-KASIR': .5, 'JOB-HONORER': .5, 'JOB-SALES': .5,`
- `js/online/social.js:103` — `const jobs = ['JOB-PARKIR', 'JOB-KULI', 'JOB-OJOL', 'JOB-PKL', 'JOB-KURIR', 'JOB-KASIR'], n = 6 + Math.floor(rnd() * 30), g = [];`
- `js/ui/cue.js:95` — `'JOB-OJOL': ['angka dadu', 'every pip you roll', '出た目'],`
- `js/game/turn.js:230` — `const oj = Engine.syn(G.state, p, 'JOB-OJOL');        // v1.91 rekan Driver Ojol: +Rp20rb per angka dadu`
- `js/game/turn.js:231` — `if (oj){ G.txNote(TM('tx.syn', TM('jn', 'JOB-OJOL')), null); p.cash += steps * CFG.SYN.OJOL; G.synPaid(p, oj, steps * CFG.SYN.OJOL); }`
- `js/game/career.js:20` — `const jobs = ['JOB-PARKIR', 'JOB-KULI', 'JOB-OJOL', 'JOB-PKL', 'JOB-KURIR', 'JOB-KASIR'], g = [];`

### Pedagang Kaki Lima (`JOB-PKL`) — 9 lokasi perk
- `js/core/config.js:130` — `INTERN_PCT: { 'JOB-OJOL': .5, 'JOB-PKL': .5, 'JOB-KURIR': .5, 'JOB-KREATOR': .5, 'JOB-KASIR': .5, 'JOB-HONORER': .5, 'JOB-SALES': .5,`
- `js/online/social.js:103` — `const jobs = ['JOB-PARKIR', 'JOB-KULI', 'JOB-OJOL', 'JOB-PKL', 'JOB-KURIR', 'JOB-KASIR'], n = 6 + Math.floor(rnd() * 30), g = [];`
- `js/ui/cue.js:96` — `'JOB-PKL': ['tiap kali melempar dadu', 'every time you roll the dice', 'サイコロを振るたび'],`
- `js/core/engine.js:222` — `add('JOB-PKL', () => (p.rollCount || 0) >= S.PKL_ROLLS ? S.PKL_PAY : 0);`
- `js/core/engine.js:742` — `if (p.job.id === 'JOB-PKL') salary = Math.min(7, Math.max(3, p.rollCount || 0)) * 1e6 + (p.salaryMod || 0);`
- `js/core/engine.js:772` — `if (p.job.id === 'JOB-PKL') salary = Math.min(7, Math.max(3, p.rollCount || 0)) * 1e6 + (p.salaryMod || 0);`
- `js/core/engine.js:847` — `const pkl = !p.dead && !p.crit && p.hp < CFG.MAX_HP ? syn(state, p, 'JOB-PKL') : null;`
- `js/game/jobs.js:31` — `const SAL_RANGE = { 'JOB-PKL': [3, 7], 'JOB-SALES': [2, 6] };`
- `js/game/career.js:20` — `const jobs = ['JOB-PARKIR', 'JOB-KULI', 'JOB-OJOL', 'JOB-PKL', 'JOB-KURIR', 'JOB-KASIR'], g = [];`

### Petugas Kebersihan (`JOB-BERSIH`) — 5 lokasi perk
- `js/ui/cue.js:97` — `'JOB-BERSIH': ['properti Hunian', 'biaya pemeliharaan lawan', 'Residential property', "rivals' upkeep", '住宅物件', '相手の維持費'],`
- `js/core/engine.js:503` — `if (kind === 'COM' && syn(state, payer, 'JOB-BERSIH')) fee *= 1 - CFG.SYN.RENT_COM;   // v1.91 bonus tim`
- `js/core/engine.js:861` — `const upkeepSum = jobOf(p, 'Petugas Kebersihan') || syn(state, p, 'JOB-BERSIH') ? 0 : owned.reduce((s,id) => s + upkeep(state, id), 0) * (cleaner && i`
- `js/game/board.js:328` — `const avail = Math.min(p.cash, fee), rs = Engine.syn(G.state, p, prop.kind === 'COM' ? 'JOB-BERSIH' : 'JOB-PARKIR');   // v1.91 diskon sewa dari rekan`
- `js/game/profile.js:32` — `const upkeep = Engine.syn(G.state, p, 'JOB-BERSIH') ? 0 : own.reduce((s, id) => s + Engine.upkeep(G.state, id), 0);   // v1.91: rekan Petugas Kebersih`

### Kurir Paket (`JOB-KURIR`) — 8 lokasi perk
- `js/core/config.js:130` — `INTERN_PCT: { 'JOB-OJOL': .5, 'JOB-PKL': .5, 'JOB-KURIR': .5, 'JOB-KREATOR': .5, 'JOB-KASIR': .5, 'JOB-HONORER': .5, 'JOB-SALES': .5,`
- `js/online/social.js:103` — `const jobs = ['JOB-PARKIR', 'JOB-KULI', 'JOB-OJOL', 'JOB-PKL', 'JOB-KURIR', 'JOB-KASIR'], n = 6 + Math.floor(rnd() * 30), g = [];`
- `js/ui/cue.js:98` — `'JOB-KURIR': ['properti lawan atau properti kosong', "a rival's or an unowned property", '相手の物件か空き物件'],`
- `js/core/engine.js:179` — `const kurirRate = (state, p) => !p.job ? null : p.job.id === 'JOB-KURIR' ? { amt: CFG.KURIR_STK, max: CFG.KURIR_STK_MAX }`
- `js/core/engine.js:180` — `: syn(state, p, 'JOB-KURIR') ? { amt: CFG.SYN.KURIR, max: CFG.SYN.KURIR_MAX } : null;`
- `js/core/engine.js:219` — `if (p.job.id !== 'JOB-KURIR') add('JOB-KURIR', () => Math.min(S.KURIR_MAX, stk(p).k) * S.KURIR);`
- `js/core/engine.js:633` — `case 'JOB-KURIR': return stk(p).k * CFG.KURIR_STK;   // v1.91: tiap properti lawan / kosong yang didatangi`
- `js/game/career.js:20` — `const jobs = ['JOB-PARKIR', 'JOB-KULI', 'JOB-OJOL', 'JOB-PKL', 'JOB-KURIR', 'JOB-KASIR'], g = [];`

### Kasir (`JOB-KASIR`) — 6 lokasi perk
- `js/core/config.js:130` — `INTERN_PCT: { 'JOB-OJOL': .5, 'JOB-PKL': .5, 'JOB-KURIR': .5, 'JOB-KREATOR': .5, 'JOB-KASIR': .5, 'JOB-HONORER': .5, 'JOB-SALES': .5,`
- `js/online/social.js:103` — `const jobs = ['JOB-PARKIR', 'JOB-KULI', 'JOB-OJOL', 'JOB-PKL', 'JOB-KURIR', 'JOB-KASIR'], n = 6 + Math.floor(rnd() * 30), g = [];`
- `js/ui/cue.js:99` — `'JOB-KASIR': ['properti komersialmu', 'your commercial properties', '自分の商業物件'],`
- `js/core/engine.js:499` — `if (kind === 'COM' && syn(state, owner, 'JOB-KASIR')) fee *= 1 + CFG.SYN.KASIR;        // v1.91 rekan Kasir: +20%`
- `js/game/career.js:20` — `const jobs = ['JOB-PARKIR', 'JOB-KULI', 'JOB-OJOL', 'JOB-PKL', 'JOB-KURIR', 'JOB-KASIR'], g = [];`
- `js/ui/devtools.js:67` — `if (!m.has(d)) m.set(d, { d, kol: 5 + i, g: [] }); m.get(d).g.push({ id: 'DEMO' + i, t, m: i % 3 ? 'solo' : 'tim', b: i % 2 ? 'tradisional40' : 'class`

### Satpam (`JOB-SATPAM`) — 5 lokasi perk
- `js/core/config.js:131` — `'JOB-SATPAM': .4, 'JOB-BURUH': .4, 'JOB-ORMAS': .5, 'JOB-SWASTA': .25, 'JOB-PROGRAMMER': .25,`
- `js/ui/cue.js:100` — `'JOB-SATPAM': ['properti yang sudah terbeli', 'Perampok yang bertemu kamu', 'every property bought on the board', 'A Robber who meets you', '盤上で購入済みの物`
- `js/core/engine.js:221` — `add('JOB-SATPAM', () => Object.keys(state.props).length * S.SATPAM);`
- `js/core/engine.js:640` — `case 'JOB-SATPAM': {                                 // v1.9: +Rp100rb tiap properti terbeli di papan (milik siapa pun, level berapa pun); maks. +Rp3j`
- `js/core/engine.js:1606` — `p.jail = jobOf(p, 'Satpam') || syn(state, p, 'JOB-SATPAM') ? Math.min(turns, CFG.SATPAM_JAIL) : turns;   // Satpam (& rekannya, v1.91): paling lama 2 `

### Buruh Pabrik (`JOB-BURUH`) — 8 lokasi perk
- `js/core/config.js:131` — `'JOB-SATPAM': .4, 'JOB-BURUH': .4, 'JOB-ORMAS': .5, 'JOB-SWASTA': .25, 'JOB-PROGRAMMER': .25,`
- `js/ui/cue.js:101` — `'JOB-BURUH': ['paling bawah', 'dadu double', 'ranks last', 'Each double', '最下位', 'ゾロ目'],`
- `js/core/engine.js:172` — `if (!p.job || !(p.job.id === 'JOB-BURUH' || syn(state, p, 'JOB-BURUH'))) return 0;`
- `js/core/engine.js:217` — `add('JOB-BURUH', () => stk(p).d * S.DBL);`
- `js/core/engine.js:634` — `case 'JOB-BURUH': {                                  // v1.91: peringkat kekayaan paling bawah +Rp2jt, paling atas +Rp1jt; + tiap double`
- `js/game/turn.js:225` — `if (dn) UI.toast(TM('toast.stkDbl', p.name, UI.money(p.job.id === 'JOB-BURUH' ? CFG.BURUH_DBL : CFG.SYN.DBL), dn, CFG.BURUH_DBL_MAX));`
- `js/game/profile.js:39` — `const sk = Engine.stk(p), isBu = p.job && p.job.id === 'JOB-BURUH';`
- `js/game/profile.js:41` — `const stkRows = (isBu || Engine.syn(G.state, p, 'JOB-BURUH') ? R(TM('r.stkD'), TM('stk.v', sk.d, CFG.BURUH_DBL_MAX, UI.money(sk.d * (isBu ? CFG.BURUH_`

### Guru Honorer (`JOB-HONORER`) — 8 lokasi perk
- `js/core/config.js:130` — `INTERN_PCT: { 'JOB-OJOL': .5, 'JOB-PKL': .5, 'JOB-KURIR': .5, 'JOB-KREATOR': .5, 'JOB-KASIR': .5, 'JOB-HONORER': .5, 'JOB-SALES': .5,`
- `js/ui/cue.js:102` — `'JOB-HONORER': ['lolos magang', 'gagal magang', 'passes an internship', 'whenever one fails', 'インターン合格', '不合格'],`
- `js/core/engine.js:163` — `const internPct = (state, p) => !p.intern ? 1 : syn(state, p, 'JOB-HONORER') ? 1 : p.intern.pct;`
- `js/game/jobs.js:46` — `html: G.jobCardHTML(j, free, (mode === 'normal' || mode === 'forced') && G.canIntern(p, j) ? TM('b.internPay', Engine.syn(G.state, p, 'JOB-HONORER') ?`
- `js/game/jobs.js:87` — `G.internMax = p => Engine.syn(G.state, p, 'JOB-HONORER') ? Infinity : (p.intern && p.intern.max) || CFG.INTERN_ROLLS;`
- `js/game/jobs.js:121` — `for (const m of G.state.players.filter(m => !m.done && !m.dead && !m.bk && Engine.syn(G.state, m, 'JOB-HONORER') === h)){`
- `js/game/jobs.js:122` — `G.txNote(TM('tx.syn', TM('jn', 'JOB-HONORER')), null); m.cash += cut; G.renderHUD(); await G.synPaid(m, h, cut);`
- `js/game/jobs.js:155` — `const info = offers.some(j => G.canIntern(p, j)) ? TM('job.internInfo', Engine.syn(G.state, p, 'JOB-HONORER') ? '∞' : CFG.internRollsFrom(p.pos)) : ''`

### PNS (`JOB-PNS`) — 4 lokasi perk
- `js/core/config.js:132` — `'JOB-PAJAK': .25, 'JOB-PNS': .1, 'JOB-POLISI': .1, 'JOB-DOKTER': .1, 'JOB-PENGUSAHA': .1, 'JOB-PEJABAT': .1, 'JOB-PENGACARA': .1,`
- `js/ui/cue.js:103` — `'JOB-PNS': ['Kebal SATU KALI', 'Immune ONE TIME', '1回だけ無効'],`
- `js/core/engine.js:229` — `const job = p.job, by = !noSev && job && !p.intern ? syn(state, p, 'JOB-PNS') : null;`
- `js/core/engine.js:483` — `if (p.job.id === 'JOB-PNS' && !p.pnsUsed){ p.pnsUsed = 1; return 'pns'; }`

### Karyawan Swasta (`JOB-SWASTA`) — 6 lokasi perk
- `js/core/config.js:131` — `'JOB-SATPAM': .4, 'JOB-BURUH': .4, 'JOB-ORMAS': .5, 'JOB-SWASTA': .25, 'JOB-PROGRAMMER': .25,`
- `js/ui/cue.js:104` — `'JOB-SWASTA': ['tiap 2 bulan bekerja', 'every 2 months on the job', '勤続2か月ごと'],`
- `js/core/engine.js:220` — `add('JOB-SWASTA', () => base * S.SWASTA);`
- `js/core/engine.js:606` — `if (!p.job || p.job.id !== 'JOB-SWASTA') return 0;`
- `js/core/engine.js:740` — `const pays = p.job.id === 'JOB-SWASTA' && !p.intern ? (p.swastaPays || 0) + 1 : 0;`
- `js/core/engine.js:764` — `p.swastaPays = p.job && p.job.id === 'JOB-SWASTA' && !p.intern ? (p.swastaPays || 0) + 1 : 0;`

### Sales (`JOB-SALES`) — 7 lokasi perk
- `js/core/config.js:130` — `INTERN_PCT: { 'JOB-OJOL': .5, 'JOB-PKL': .5, 'JOB-KURIR': .5, 'JOB-KREATOR': .5, 'JOB-KASIR': .5, 'JOB-HONORER': .5, 'JOB-SALES': .5,`
- `js/ui/cue.js:105` — `'JOB-SALES': ['makin sedikit lemparan dadu', 'jual-beli properti antarpemain', 'the fewer dice rolls', 'property trades between other players', 'サイコロ回`
- `js/core/engine.js:428` — `if (syn(state, seller, 'JOB-SALES')){`
- `js/core/engine.js:429` — `const both = isOpp(state, buyer.i, seller.i) ? Math.round(amount * CFG.SALES_COMMISSION) : 0, s = both ? syn(state, seller, 'JOB-SALES') : null;`
- `js/core/engine.js:1659` — `const value = Math.round(propValue(state, propId) * CFG.LIQUIDATION_PCT * (syn(state, p, 'JOB-SALES') ? 1 + CFG.SYN.SALES : 1));   // v1.91 rekan Sale`
- `js/core/engine.js:1679` — `const gross = Math.round(propValue(state, propId) * CFG.LIQUIDATION_PCT * (syn(state, p, 'JOB-SALES') ? 1 + CFG.SYN.SALES : 1));`
- `js/game/jobs.js:31` — `const SAL_RANGE = { 'JOB-PKL': [3, 7], 'JOB-SALES': [2, 6] };`

### Programmer (`JOB-PROGRAMMER`) — 4 lokasi perk
- `js/core/config.js:131` — `'JOB-SATPAM': .4, 'JOB-BURUH': .4, 'JOB-ORMAS': .5, 'JOB-SWASTA': .25, 'JOB-PROGRAMMER': .25,`
- `js/ui/cue.js:106` — `'JOB-PROGRAMMER': ['yang berkurang', 'you are missing', '減っている'],`
- `js/core/engine.js:216` — `add('JOB-PROGRAMMER', () => Math.max(0, CFG.MAX_HP - p.hp) * S.HP);`
- `js/core/engine.js:648` — `case 'JOB-PROGRAMMER':                               // Begadang: +Rp200rb per HP yang berkurang`

### Polisi (`JOB-POLISI`) — 5 lokasi perk
- `js/core/config.js:132` — `'JOB-PAJAK': .25, 'JOB-PNS': .1, 'JOB-POLISI': .1, 'JOB-DOKTER': .1, 'JOB-PENGUSAHA': .1, 'JOB-PEJABAT': .1, 'JOB-PENGACARA': .1,`
- `js/ui/cue.js:107` — `'JOB-POLISI': ['masuk penjara', 'mengambil Kartu Penalti', 'Perampok yang bertemu kamu', 'goes to jail', 'draws a Penalty card', 'A Robber who meets y`
- `js/core/engine.js:131` — `const bailFee = (state, p) => syn(state, p, 'JOB-POLISI') ? CFG.SYN.BAIL : CFG.JAIL_BAIL;`
- `js/core/engine.js:651` — `return others.some(q => q.job && ['JOB-PAJAK', 'JOB-POLISI', 'JOB-ORMAS'].includes(q.job.id)) ? CFG.PEJABAT_BOOST - p.job.salary : 0;`
- `js/game/turn.js:138` — `const pick = await G.ask(G.dhHead(TM('h.jailChoice', p.jail, UI.money(bail))) + G.dhWho(p, [['dh.left', p.jail]]) + G.synChip(p, 'JOB-POLISI', 'syn.ba`

### Dokter (`JOB-DOKTER`) — 5 lokasi perk
- `js/core/config.js:132` — `'JOB-PAJAK': .25, 'JOB-PNS': .1, 'JOB-POLISI': .1, 'JOB-DOKTER': .1, 'JOB-PENGUSAHA': .1, 'JOB-PEJABAT': .1, 'JOB-PENGACARA': .1,`
- `js/ui/cue.js:108` — `'JOB-DOKTER': ['biaya Rumah Sakit', 'berobat pakai BPJS', 'bangkit dari Kritis', 'petak yang sama', 'Hospital fees', 'treated with BPJS', 'recovers fr`
- `js/core/engine.js:130` — `const hospFee = (state, p, fee) => syn(state, p, 'JOB-DOKTER') ? Math.round(fee * CFG.SYN.HOSP) : fee;       // pengobatan & bangkit dari Kritis`
- `js/game/board.js:679` — `G.dhWho(p, [['dh.cash', UI.money(p.cash), 'under'], ['dh.hp', 'HP ' + p.hp + '/' + CFG.MAX_HP, 'hp']]) + G.synChip(p, 'JOB-DOKTER', 'syn.disc', 50) +`
- `js/game/crit.js:87` — `<div class="kr-info"><span>${TM('crit.up', CFG.CRIT_HP)}</span>${bpjs ? '<span class="ok">${TM('crit.bpjs')}</span>' : '<span>${TM('crit.fee', UI.mone`

### Pengusaha (`JOB-PENGUSAHA`) — 4 lokasi perk
- `js/core/config.js:132` — `'JOB-PAJAK': .25, 'JOB-PNS': .1, 'JOB-POLISI': .1, 'JOB-DOKTER': .1, 'JOB-PENGUSAHA': .1, 'JOB-PEJABAT': .1, 'JOB-PENGACARA': .1,`
- `js/ui/cue.js:109` — `'JOB-PENGUSAHA': ['properti komersial', 'commercial property', '商業物件'],`
- `js/core/engine.js:214` — `add('JOB-PENGUSAHA', () => Math.min(S.COM_MAX, n('COM') * S.COM));`
- `js/core/engine.js:646` — `case 'JOB-PENGUSAHA':                                // +Rp750rb per properti komersial, maks. Rp3jt`

### Pejabat (`JOB-PEJABAT`) — 5 lokasi perk
- `js/core/config.js:132` — `'JOB-PAJAK': .25, 'JOB-PNS': .1, 'JOB-POLISI': .1, 'JOB-DOKTER': .1, 'JOB-PENGUSAHA': .1, 'JOB-PEJABAT': .1, 'JOB-PENGACARA': .1,`
- `js/ui/cue.js:110` — `'JOB-PEJABAT': ['Pegawai Pajak, Polisi, atau Ormas', 'a Tax Officer, Police Officer, or Mass Organization', '税務職員・警察官・地元団体'],`
- `js/core/engine.js:166` — `const entryFee = (state, p, job) => syn(state, p, 'JOB-PEJABAT') ? Math.round(job.entry * CFG.SYN.ENTRY) : job.entry;`
- `js/core/engine.js:650` — `case 'JOB-PEJABAT':                                  // ada Pegawai Pajak / Polisi / Ormas: gaji jadi Rp9jt`
- `js/core/engine.js:1624` — `const pej = p.job ? syn(state, p, 'JOB-PEJABAT') : null;`

### Pengacara (`JOB-PENGACARA`) — 9 lokasi perk
- `js/core/config.js:132` — `'JOB-PAJAK': .25, 'JOB-PNS': .1, 'JOB-POLISI': .1, 'JOB-DOKTER': .1, 'JOB-PENGUSAHA': .1, 'JOB-PEJABAT': .1, 'JOB-PENGACARA': .1,`
- `js/ui/cue.js:111` — `'JOB-PENGACARA': ['masuk penjara', 'keluar penjara', 'biaya Laporan', 'uang suap', 'goes to jail', 'gets out', 'Report fee', 'bribe', '刑務所に入った', '出所する`
- `js/core/engine.js:132` — `const reportFee = (state, p, amt) => syn(state, p, 'JOB-PENGACARA') ? 0 : amt;      // rekan Pengacara melapor gratis`
- `js/core/engine.js:137` — `const got = state.players.filter(m => m.i !== rep && m.i !== tgt && !m.done && !m.dead && !m.bk && syn(state, m, 'JOB-PENGACARA'));`
- `js/core/engine.js:149` — `const law = state.players.filter(q => q.job && q.job.id === 'JOB-PENGACARA' && q.i !== rep && q.i !== tgt && !q.done && !q.dead && !q.bk).slice(0, 1);`
- `js/core/engine.js:1426` — `const pct = (p.job && p.job.name === 'Pejabat' ? .75 : .5) * (syn(state, p, 'JOB-PENGACARA') ? CFG.SYN.LAW : 1);   // v1.91 rekan Pengacara: denda sep`
- `js/game/report.js:217` — `if (yes.length + 1 <= no){ unuse(r.rep); P(r.rep).reportBlock = true; G.txNote(TM('tx.syn', TM('jn', 'JOB-PENGACARA')), null); r.law = Engine.reportFa`
- `js/game/report.js:238` — `G.txNote(TM('tx.syn', TM('jn', 'JOB-PENGACARA')), null);`
- `js/game/report.js:447` — `<button class="btn alt rp-cancel" data-a="cancel" data-actor="${r.rep}">${T('b.cancel')}</button></div>${cut(r.rep, 2) < 2 ? '<p class="rp-note">${T('`

### Perampok (`JOB-PERAMPOK`) — 10 lokasi perk
- `js/core/engine.js:482` — `if (p.job.id === 'JOB-PERAMPOK' && kind !== 'quit') return 'rob';`
- `js/core/engine.js:1529` — `const rob = state.players.find(q => q.job && q.job.id === 'JOB-PERAMPOK' && q.i !== p.i && !q.done && !q.dead && !q.bk);`
- `js/core/engine.js:1612` — `if (p.job && p.job.id === 'JOB-PERAMPOK'){`
- `js/game/turn.js:391` — `const rob = (events || []).some(e => e.label === 'jailed') ? Engine.syn(G.state, p, 'JOB-PERAMPOK') : null;`
- `js/game/board.js:35` — `const isRob = q => !!(q && q.job && q.job.id === 'JOB-PERAMPOK');`
- `js/game/board.js:125` — `if (cut > 0) for (const m of G.state.players.filter(m => !m.done && !m.dead && !m.bk && Engine.syn(G.state, m, 'JOB-PERAMPOK') === r)){`
- `js/game/board.js:126` — `G.txNote(TM('tx.syn', TM('jn', 'JOB-PERAMPOK')), null);`
- `js/game/jobs.js:79` — `const offers = G.jobOffers(j => j.id !== 'JOB-PERAMPOK');   // v1.85: selesai magang awal → Perampok tidak ditawarkan`
- `js/game/wild.js:183` — `if (t.type === 'POLICE' && q.job && q.job.id === 'JOB-PERAMPOK' && !(q.jail > 0)){`
- `js/game/wild.js:336` — `const shielded = q => q.job && q.job.id === 'JOB-PERAMPOK' && (id === 8 || !p.job);`

### Ormas (`JOB-ORMAS`) — 6 lokasi perk
- `js/core/config.js:131` — `'JOB-SATPAM': .4, 'JOB-BURUH': .4, 'JOB-ORMAS': .5, 'JOB-SWASTA': .25, 'JOB-PROGRAMMER': .25,`
- `js/ui/cue.js:112` — `'JOB-ORMAS': ['membeli properti komersial', 'buys a commercial property', '商業物件を買う'],`
- `js/core/engine.js:398` — `const guard = syn(state, seller, 'JOB-ORMAS');                          // v1.91 rekan Ormas: Beli Langsung 5% lebih mahal …`
- `js/core/engine.js:401` — `if (syn(state, buyer, 'JOB-ORMAS')) force = Math.round(force * (1 - CFG.SYN.ORMAS_BUY));   // … dan 10% lebih murah saat dia yang membeli`
- `js/core/engine.js:651` — `return others.some(q => q.job && ['JOB-PAJAK', 'JOB-POLISI', 'JOB-ORMAS'].includes(q.job.id)) ? CFG.PEJABAT_BOOST - p.job.salary : 0;`
- `js/game/board.js:411` — `const extra = (q.credit ? '<div class="ps-rows ps-deal"><div class="ps-row"><span>${TM('r.tradeCredit')}</span><b>${TM('trade.creditLeft', UI.money(q.`

### Pegawai Pajak (`JOB-PAJAK`) — 12 lokasi perk
- `js/core/config.js:132` — `'JOB-PAJAK': .25, 'JOB-PNS': .1, 'JOB-POLISI': .1, 'JOB-DOKTER': .1, 'JOB-PENGUSAHA': .1, 'JOB-PEJABAT': .1, 'JOB-PENGACARA': .1,`
- `js/ui/cue.js:113` — `'JOB-PAJAK': ['Kantor Pajak', 'Setiap gajian', 'sewa yang diterima lawan', 'Tax Office', 'On every payday', 'Every rent a rival receives', '税務署', '給料日`
- `js/core/engine.js:651` — `return others.some(q => q.job && ['JOB-PAJAK', 'JOB-POLISI', 'JOB-ORMAS'].includes(q.job.id)) ? CFG.PEJABAT_BOOST - p.job.salary : 0;`
- `js/core/engine.js:678` — `const tm = state.players.find(q => q.job && q.job.id === 'JOB-PAJAK' && q.i !== owner.i && isOpp(state, q.i, owner.i) && !q.dead && !q.bk);`
- `js/core/engine.js:687` — `const giveTaxman = (state, a, b) => state.players.find(q => q.job && q.job.id === 'JOB-PAJAK' && !q.dead && !q.bk && isOpp(state, q.i, a.i) && isOpp(s`
- `js/core/engine.js:729` — `const taxman = (state, p) => state.players.find(q => q.job && q.job.id === 'JOB-PAJAK' && isOpp(state, q.i, p.i) && !q.dead && !q.bk);`
- `js/core/engine.js:1326` — `const ids = ownedProps(state, p.i), amt = Math.round(ids.reduce((s, id) => s + PROPS[id].price, 0) * .1 * (syn(state, p, 'JOB-PAJAK') ? CFG.SYN.TAX : `
- `js/core/engine.js:1327` — `if (p.job && p.job.id === 'JOB-PAJAK'){`
- `js/game/board.js:738` — `if (p.job && p.job.id === 'JOB-PAJAK'){`
- `js/game/board.js:746` — `const tj = Engine.syn(G.state, p, 'JOB-PAJAK');                        // v1.91: rekan Pegawai Pajak separuh`
- `js/game/board.js:753` — `const tm = G.state.players.find(q => q.job && q.job.id === 'JOB-PAJAK' && q.i !== p.i && !q.dead && !q.bk);`
- `js/game/cards.js:551` — `if (p.job && p.job.id === 'JOB-PAJAK') await UI.toast(TM('toast.taxmanSkip', p.name));`

### Pegawai Bank (`JOB-BANK`) — 8 lokasi perk
- `js/core/config.js:133` — `'JOB-BANK': .25, 'JOB-JURAGAN': .1 },   // profesi mahal: uang magang terkecil (10%)`
- `js/ui/cue.js:89` — `const PCT_GAIN = { 'JOB-BANK': 1 };`
- `js/ui/cue.js:114` — `'JOB-BANK': ['mencairkan Pinjaman Bank', 'membeli properti dengan DP', 'takes out a Bank Loan', 'buys property with a down payment', '銀行ローンを借りる', '頭金で`
- `js/core/engine.js:165` — `const bankYield = (state, p) => syn(state, p, 'JOB-BANK') ? Math.min(CFG.SYN.BANK_MAX, Math.round(wealth(state, p).assets * CFG.SYN.BANK / 1e3) * 1e3)`
- `js/core/engine.js:659` — `return state.players.find(q => q.job && q.job.id === 'JOB-BANK' && isOpp(state, q.i, p.i) && !q.done && !q.dead && !q.bk) || null;`
- `js/core/engine.js:672` — `const bankRate = (p, state) => (p && p.job && p.job.id === 'JOB-BANK') || syn(state, p, 'JOB-BANK') ? 0 : CFG.BANK_INTEREST;   // v1.91: rekannya juga`
- `js/game/board.js:599` — `if (by > 0){ G.txNote(TM('tx.syn', TM('jn', 'JOB-BANK')), null); p.cash += by; G.renderHUD(); await G.synPaid(p, Engine.syn(G.state, p, 'JOB-BANK'), b`
- `js/game/board.js:622` — `G.dhHead(TM('h.bank', UI.money(CFG.PERSONAL_LOAN_MAX)), TM('bank.tenor')) + G.dhWho(p, [['dh.cash', UI.money(p.cash)]]) + G.synChip(p, 'JOB-BANK', 'sy`

### Juragan (`JOB-JURAGAN`) — 5 lokasi perk
- `js/core/config.js:133` — `'JOB-BANK': .25, 'JOB-JURAGAN': .1 },   // profesi mahal: uang magang terkecil (10%)`
- `js/ui/cue.js:115` — `'JOB-JURAGAN': ['properti Hunian', 'kredit cukup DP', 'Residential property', 'on credit', '住宅物件', '頭金'],`
- `js/core/engine.js:215` — `add('JOB-JURAGAN', () => Math.min(S.RES_MAX, n('RES') * S.RES));`
- `js/core/engine.js:644` — `case 'JOB-JURAGAN':                                  // v1.9: +Rp1jt per properti hunian, maks. Rp4jt`
- `js/core/engine.js:670` — `const dpPct = (p, propId) => p && p.job && p.job.id === 'JOB-JURAGAN' && PROPS[propId] && PROPS[propId].kind === 'RES' ? CFG.JURAGAN_DP : CFG.DP_PCT;`

### Kreator Konten (`JOB-KREATOR`) — 9 lokasi perk
- `js/core/config.js:130` — `INTERN_PCT: { 'JOB-OJOL': .5, 'JOB-PKL': .5, 'JOB-KURIR': .5, 'JOB-KREATOR': .5, 'JOB-KASIR': .5, 'JOB-HONORER': .5, 'JOB-SALES': .5,`
- `js/ui/cue.js:129` — `if (id === 'JOB-KREATOR') out = out.replace(/baik kamu sendiri maupun pemain lain|maksimal 8 kartu|Berhenti atau dipecat\?|tetap cair|whether you or a`
- `js/core/engine.js:191` — `const kontenLeft = p => p && p.kon && !(p.job && p.job.id === 'JOB-KREATOR') ? Math.round(kontenPay(p) * p.kon.pct) : 0;   // menunggu cair`
- `js/core/engine.js:195` — `if (!q.job || q.job.id !== 'JOB-KREATOR' || q.done || q.dead || q.bk) return;`
- `js/core/engine.js:202` — `if (drawer.job && syn(state, drawer, 'JOB-KREATOR') && (stk(drawer).c || 0) < CFG.SYN.KREATOR_MAX){`
- `js/core/engine.js:218` — `add('JOB-KREATOR', () => (stk(p).c || 0) * S.KREATOR);`
- `js/core/engine.js:632` — `case 'JOB-KREATOR': return kontenPay(p);             // v1.91: kartu yang diambil siapa pun bulan ini`
- `js/game/profile.js:43` — `(p.job && p.job.id === 'JOB-KREATOR' ? R(TM('r.stkC'), TM('stk.v', p.kon ? p.kon.a + p.kon.b : 0, CFG.KREATOR_MAX, UI.money(Engine.kontenPay(p))))`
- `js/game/profile.js:44` — `: Engine.syn(G.state, p, 'JOB-KREATOR') ? R(TM('r.stkC'), TM('stk.v', sk.c || 0, CFG.SYN.KREATOR_MAX, UI.money((sk.c || 0) * CFG.SYN.KREATOR))) : '');`

### Dukun (`JOB-DUKUN`) — 7 lokasi perk
- `js/ui/cue.js:122` — `if (id === 'JOB-DUKUN'){`
- `js/core/engine.js:64` — `if (p.job && p.job.id === 'JOB-DUKUN'){ fire((typeof window !== 'undefined' && window.WNI && window.WNI.state) || null, p); p.dukunFired = 1; }`
- `js/core/engine.js:656` — `const isDukun = q => !!(q && q.job && q.job.id === 'JOB-DUKUN');`
- `js/core/engine.js:1619` — `if (p.job && p.job.id === 'JOB-DUKUN'){`
- `js/game/board.js:69` — `for (const m of G.state.players.filter(m => !m.done && !m.dead && !m.bk && !m.crit && Engine.syn(G.state, m, 'JOB-DUKUN') === d)){`
- `js/game/board.js:72` — `if (cash > 0){ G.txNote(TM('tx.syn', TM('jn', 'JOB-DUKUN')), null); m.cash += cash; G.renderHUD(); await G.synPaid(m, d, cash); }`
- `js/game/wild.js:367` — `const why = q => q.crit ? 'b.santetCrit' : Engine.isDukun(q) ? 'b.santetDukun' : Engine.syn(G.state, q, 'JOB-DUKUN') ? 'b.santetSyn' : q.santet ? 'b.s`

## 4. Hook Points Siap Pakai untuk Pengembangan Mod Baru

Semua fungsi penting diekspos di `window.WNI` (354 properti) dan `window.Engine` (112 properti). Berikut hook paling berguna yang **belum** dimanfaatkan mod saat ini:

| Target Hook | Kapan Terpanggil | Contoh Ide Profesi / Peningkatan Mod |
|---|---|---|
| `WNI.judolRun` | Setiap spin Judol di **Solo, Hotseat, maupun Online** | Membuat **Bandar Judol** juga aktif di mode Solo/Hotseat (tidak hanya lewat `Net.broadcast("JUDOL_SPIN")` saat Online Host) |
| `WNI.encounter(p)` | Saat pion berhenti di petak yang sama dengan lawan | Profesi pencopet, sales door-to-door, atau healer satu petak (pola sama dengan Perampok/Dukun/Dokter) |
| `WNI.drawAndShow` | Saat pemain menarik kartu Aksi/Nasib/Penalti | Profesi yang bereaksi terhadap kartu (pola sama dengan Kreator Konten) |
| `WNI.landProp` / `WNI.landTax` / `WNI.landBank` / `WNI.landHospital` | Saat mendarat di petak spesifik | Profesi properti, konsultan pajak, bankir, atau tabib alternatif |
| `WNI.jailPlayer` / `WNI.lawyerOut` | Saat pemain masuk/keluar penjara | Profesi hukum/kriminal baru (pola sama dengan Pengacara/Perampok) |
| `WNI.p2pBorrowRun` / `WNI.p2pGiveRun` / `WNI.p2pCollectRun` | Saat transaksi uang P2P antarpemain | Profesi rentenir / debt collector / calo |
| `Engine.jobShield` / `Engine.jobBonus` / `Engine.dpPct` / `Engine.upCost` / `Engine.hospFee` | Perhitungan pasif pelindung kartu, DP kredit, diskon upgrade, biaya RS | Memberi perk pasif terintegrasi langsung ke rumus ekonomi game (bukan cuma tambah/potong kas) |
| `I18N.tm("jsyn", id)` + `Engine.syn` | Mode Tim (Team Synergy) | Menambahkan bonus Team Synergy untuk 6 profesi mod agar tampil rapi di kartu modal mode Tim |
| `WNI.salText` | Tampilan teks gaji di kartu kerja | Jika ingin membuat profesi mod bergaji variabel seperti PKL/Sales |


> **Catatan teknis hook**: Di js/core/engine.js, beberapa pemanggilan internal (seperti pay() untuk upkeep/cicilan di dalam payday()) memakai fungsi closure lokal, sedangkan 27 pemanggilan dari js/game/*.js melewati window.Engine.pay. Untuk hook baru, selalu cek apakah target fungsi dipanggil lewat Engine.*/WNI.* atau closure lokal.
