import Sim from './engine.js';
const P = Sim.PLAN;
const num = v => Math.round(v).toLocaleString('en-US');

export const T = {
en: {
  title: "Product X business simulator",
  sub: "Start with cash, choose how many customers and enrolment packs you get each week, and see what a full compensation plan pays as your team grows.",
  disc: "This is a learning game about how the plan pays. It is not a promise of income. The game models drop-outs: many agents stop within months, and most earn less than they spend.",
  // Setup
  setupH: "Set up your game", sCash: "Starting cash", sPack: "Your joining pack", sMode: "How you win", mRank: "Reach a rank", mInc: "Reach a monthly income",
  sRank: "Target rank (level 1 to 14)", sInc: "Target income per 4 weeks", sWeeks: "Game length (years)", sCost: "Cost of each new customer and agent", cPay: "With cost", cFree: "Free",
  sDiff: "Difficulty", dE: "Easy", dN: "Normal", dH: "Hard", start: "Start the game",
  // Top bar
  b1: "Play this week", b4: "Play 4 weeks", bUndo: "Reset last week", bNew: "New game", ncShort: "Customers",
  goalR: r => `Goal: ${P.ranks[r].n}`, goalI: v => `Goal: ${v} per 4 weeks`,
  // Your week
  planH: "Your week", pickNote: "Pick this week's customers and packs in the bar at the top. Your team keeps building at its own pace.",
  costNoteP: (c, a, tot, n) => `Each customer costs ${c} and each new agent ${a} in meetings and samples, at $3 for each hour of effort. This week: ${tot}. Up to 50 customers and ${n} packs a week.`,
  costNoteF: n => `New customers and agents cost nothing in this game. Up to 50 customers and ${n} packs a week.`,
  auto: "Monthly Product X order ($100, keeps you active)", place: "Place your new agents", pA: "Auto (smaller leg)", pL: "Left leg", pR: "Right leg",
  // Stats
  statsH: "Game stats", week: "Week", cash: "Cash", m4: "Income, last 4 weeks", rank: "Paid rank this week", title2: "Career title", team: "Team: active / joined", cust: "Your customers",
  // Next rank
  next: "Next rank", top: "You are at the top rank", reqPV: "Personal volume (PV)", reqGV: "Group volume (GV), 50% leg rule", reqBB: "Binary balance, each side", reqOL: "Outside two largest groups",
  pvNote: "Up to 110 of your own PV counts at this rank; the rest must come from customers.",
  // Path
  pathH: "Path to the next ranks",
  pathNote: "What you still need to add this week, on top of your picks, worked out by playing it in the game. All in this week; packs spread over more weeks only if more than 20 are needed. Covers ranks up to Single Ruby.",
  pathCols: ["Way", "Add", "Sales value"], mixH: "Lowest total sales", custOnly: "Customers only", custN: n => `${n} customer${n > 1 ? "s" : ""}`, met: "Your picks already get you there",
  pathNo: "Not reachable this way", pathNoBin: "Not reachable with customers alone: this rank needs binary volume, and customer SV adds none",
  withAuto: ", placed with Auto (smaller leg)", overWeeks: (s, k) => `, spread over ${k} weeks (${s})`,
  pathReq: (pv, q, bb) => `Needs ${pv} PV and ${q} group volume, no more than half from one leg` + (bb ? `, plus ${bb} binary volume on each side` : "") + ".",
  pathHave: (pv, q) => ` With your picks: ${pv} PV and ${q} group volume.`,
  pathActive: "Keep your monthly Product X order to stay active (55 PV).", pathDone: "You are at Single Ruby or above. This guide covers ranks up to Single Ruby.",
  // Tree
  treeH: "Your team tree", leftLeg: "Left leg carry", rightLeg: "Right leg carry", tLeg: (s, n) => `${s === "l" ? "Left" : "Right"} leg · ${num(n)} agent${n === 1 ? "" : "s"}`,
  you: "You", treeEmpty: "Your team will appear here", tLv: "Levels shown", tZm: "Zoom", tYou: "Find me",
  keyA: "Black: active agent", keyI: "Grey ring: not active this month", keyQ: "Pale dashed: quit",
  tMore: "Orange: people you enrolled yourself (orange ring if not active). Gold ring: Single Ruby or higher. Numbers show the order people joined.",
  // Results
  pvH: w => `Week ${w}: your results with these picks`, pvNote2: "Updates as soon as you change your picks. Nothing is final until you play the week.",
  pvS: ["Paid rank this week", "Income this week", "Cash after this week"], volH: "Volume this week",
  vol: ["Your own Product X order", "Customer orders (SV)", "New volume to your left leg", "New volume to your right leg", "Your PV, rolling 4 weeks", "Your group volume, rolling 4 weeks"],
  calcH: "Pay this week and how it is worked out", cBonus: "Bonus", cHow: "How it is worked out", cAmt: "Amount",
  salesH: "Sales revenue", sales: parts => (parts || "No sales this week") + " (your own sales this week, not pay, so not in the total)", custOrd: (n, p) => `${n} customer order${n > 1 ? "s" : ""} × ${p}`,
  earn: ["Retail profit", "Customer bonus", "Pack sale bonus", "Team level bonus", "Binary bonus", "Leader matching bonus", "Promotion bonus"],
  tot: "Total earned", paid: "Paid to cash (minimum $25)", costs: "Your costs this week", tlp: "Top leader pool shares",
  // calc: pass money and volumes already formatted as text, except n, p, miss, pay, pct and sc, which are plain numbers
  calc: {
    retail: (n, r) => n ? `${n} customer order${n > 1 ? "s" : ""} × ${r}` : "No customer orders this week",
    cp: (p, q, roll) => p ? `${p}% of ${q} customer SV this week (you have ${roll} customer SV in 4 weeks)` : `Needs 300 customer SV in 4 weeks; you have ${roll}`,
    psb: (list, miss) => list || (miss ? `You need 55 PV (active) to earn this; ${miss} pack${miss > 1 ? "s" : ""} paid nothing` : "No packs sold this week"),
    tlb: (on, bv) => on ? `10% of ${bv} BV from your first level of agents` : `Starts at Single Sapphire (first level BV this week: ${bv})`,
    bin: (on, L, R, pay, pct, max, raw, sc, cut) => !on ? `Starts at Single Sapphire (left ${L}, right ${R} BV)` : pay < 300 ? `Smaller side ${pay} BV; needs at least 300 BV` : `${pct}% of ${num(pay)} BV on your smaller side = ${raw}` + (cut ? `, cut to the weekly max of ${max}` : "") + (sc < 1 ? `, then cut ${Math.round((1 - sc) * 100)}% by the company cap` : ""),
    lmb: (on, v) => !on ? "Starts at Single Ruby" : v ? "Matching on the binary and level bonuses of your Single Ruby or higher leaders" : "None of your leaders below you is Single Ruby or higher yet",
    prb: v => v ? "Paid for reaching a new title, or for holding it 4 more weeks" : "Paid when you reach a new title from Double Sapphire",
    paid: p => p ? "Paid into your cash" : "Under the $25 minimum, so it carries to next week",
    cost: "Your costs this week (order and new picks)"
  },
  // Log and chart
  logH: "What happened", chartH: "Income per 4 weeks and active team", chartX: "Months (4 weeks)", working: "Working out the week...", teamFull: "Your team is full at 60,000 people, so no one new joins now.",
  lg: {
    short: () => "Not enough cash for everything you picked. You got what your cash could pay for, customers first.",
    join: v => `${v} new agent${v > 1 ? "s" : ""} joined your team.`, quit: v => `${v} agent${v > 1 ? "s" : ""} quit and stopped ordering.`, myrec: v => `You enrolled ${v} agent${v > 1 ? "s" : ""} yourself.`,
    title: v => `New career title: ${P.ranks[v].n}.`, noorder: () => "Not enough cash for your Product X order. You may drop out of active status.", won: () => "Goal reached!"
  },
  // End
  endWin: "You reached your goal", endLose: "Time is up", close: "Keep looking",
  endRows: ["Week you reached the goal", "Highest paid rank", "Income in the last 4 weeks", "Total you earned", "Total you spent (packs, orders, new customers and agents)", "Your net result", "Agents who joined your team", "Agents who quit", "Agents who earned more than they spent", "Median agent's result (earned minus spent)"],
  endNote: "Most of your team is likely below break-even, even in a good game. That is how plans like this usually play out, and why it is a game, not a promise.",
  rulesH: "The plan rules used in this game"
},
bm: {
  title: "Simulator perniagaan Produk X",
  sub: "Mula dengan modal tunai, pilih berapa pelanggan dan pakej pendaftaran yang anda dapat setiap minggu, dan lihat bayaran pelan pampasan penuh semasa pasukan anda berkembang.",
  disc: "Ini permainan untuk belajar cara pelan ini membayar. Ia bukan janji pendapatan. Permainan ini mengambil kira ejen yang berhenti: ramai berhenti dalam beberapa bulan, dan kebanyakannya memperoleh kurang daripada yang mereka belanjakan.",
  setupH: "Sediakan permainan anda", sCash: "Modal tunai permulaan", sPack: "Pakej penyertaan anda", sMode: "Cara menang", mRank: "Capai satu pangkat", mInc: "Capai pendapatan bulanan",
  sRank: "Pangkat sasaran (tahap 1 hingga 14)", sInc: "Pendapatan sasaran setiap 4 minggu", sWeeks: "Tempoh permainan (tahun)", sCost: "Kos setiap pelanggan dan ejen baharu", cPay: "Dengan kos", cFree: "Percuma",
  sDiff: "Tahap kesukaran", dE: "Mudah", dN: "Biasa", dH: "Sukar", start: "Mula bermain",
  b1: "Set minggu ni", b4: "Set 4 minggu", bUndo: "Set semula minggu lepas", bNew: "Permainan baharu", ncShort: "Pelanggan",
  goalR: r => `Sasaran: ${P.ranks[r].n}`, goalI: v => `Sasaran: ${v} setiap 4 minggu`,
  planH: "Minggu anda", pickNote: "Pilih pelanggan dan pakej minggu ini di bar atas. Pasukan anda terus membina mengikut rentak sendiri.",
  costNoteP: (c, a, tot, n) => `Setiap pelanggan berkos ${c} dan setiap ejen baharu ${a} untuk perjumpaan dan sampel, pada $3 bagi setiap jam usaha. Minggu ini: ${tot}. Maksimum 50 pelanggan dan ${n} pakej seminggu.`,
  costNoteF: n => `Pelanggan dan ejen baharu tidak berkos apa-apa dalam permainan ini. Maksimum 50 pelanggan dan ${n} pakej seminggu.`,
  auto: "Pesanan bulanan Produk X ($100, kekal aktif)", place: "Letak ejen baharu anda", pA: "Auto (kaki lebih kecil)", pL: "Kaki kiri", pR: "Kaki kanan",
  statsH: "Statistik permainan", week: "Minggu", cash: "Tunai", m4: "Pendapatan, 4 minggu lepas", rank: "Pangkat dibayar minggu ini", title2: "Gelaran kerjaya", team: "Pasukan: aktif / sertai", cust: "Pelanggan anda",
  next: "Pangkat seterusnya", top: "Anda di pangkat tertinggi", reqPV: "Volum peribadi (PV)", reqGV: "Volum kumpulan (GV), peraturan kaki 50%", reqBB: "Imbangan binari, setiap sisi", reqOL: "Di luar dua kumpulan terbesar",
  pvNote: "Hanya 110 PV daripada pembelian sendiri dikira pada pangkat ini; selebihnya mesti daripada pelanggan.",
  pathH: "Laluan ke pangkat seterusnya",
  pathNote: "Apa yang masih perlu ditambah minggu ini, di atas pilihan anda, dikira dengan memainkannya dalam permainan. Semuanya dalam minggu ini; pakej dibahagi kepada lebih banyak minggu hanya jika lebih daripada 20 diperlukan. Meliputi pangkat sehingga Single Ruby.",
  pathCols: ["Cara", "Tambah", "Nilai jualan"], mixH: "Jumlah jualan terendah", custOnly: "Pelanggan sahaja", custN: n => `${n} pelanggan`, met: "Pilihan anda sudah mencukupi",
  pathNo: "Tidak boleh dicapai dengan cara ini", pathNoBin: "Tidak boleh dicapai dengan pelanggan sahaja: pangkat ini perlukan volum binari, dan SV pelanggan tidak menambahnya",
  withAuto: ", diletakkan dengan Auto (kaki lebih kecil)", overWeeks: (s, k) => `, dibahagi kepada ${k} minggu (${s})`,
  pathReq: (pv, q, bb) => `Perlu ${pv} PV dan ${q} volum kumpulan, tidak lebih separuh daripada satu kaki` + (bb ? `, serta ${bb} volum binari di setiap sisi` : "") + ".",
  pathHave: (pv, q) => ` Dengan pilihan anda: ${pv} PV dan ${q} volum kumpulan.`,
  pathActive: "Teruskan pesanan bulanan Produk X untuk kekal aktif (55 PV).", pathDone: "Anda di Single Ruby atau lebih tinggi. Panduan ini meliputi pangkat sehingga Single Ruby.",
  treeH: "Pokok pasukan anda", leftLeg: "Baki kaki kiri", rightLeg: "Baki kaki kanan", tLeg: (s, n) => `Kaki ${s === "l" ? "kiri" : "kanan"} · ${num(n)} ejen`,
  you: "Anda", treeEmpty: "Pasukan anda akan muncul di sini", tLv: "Tahap dipaparkan", tZm: "Zum", tYou: "Cari saya",
  keyA: "Hitam: ejen aktif", keyI: "Gelang kelabu: tidak aktif bulan ini", keyQ: "Pucat bertitik: berhenti",
  tMore: "Oren: orang yang anda daftarkan sendiri (gelang oren jika tidak aktif). Gelang emas: Single Ruby ke atas. Nombor menunjukkan urutan orang menyertai.",
  pvH: w => `Minggu ${w}: keputusan anda dengan pilihan ini`, pvNote2: "Dikemas kini sebaik sahaja anda menukar pilihan. Tiada yang muktamad sehingga anda set minggu itu.",
  pvS: ["Pangkat dibayar minggu ini", "Pendapatan minggu ini", "Tunai selepas minggu ini"], volH: "Volum minggu ini",
  vol: ["Pesanan Produk X anda sendiri", "Pesanan pelanggan (SV)", "Volum baharu ke kaki kiri", "Volum baharu ke kaki kanan", "PV anda, 4 minggu bergulir", "Volum kumpulan anda, 4 minggu bergulir"],
  calcH: "Bayaran minggu ini dan cara kiraannya", cBonus: "Bonus", cHow: "Cara kiraan", cAmt: "Jumlah",
  salesH: "Hasil jualan", sales: parts => (parts || "Tiada jualan minggu ini") + " (jualan anda sendiri minggu ini, bukan bayaran, jadi tidak dalam jumlah)", custOrd: (n, p) => `${n} pesanan pelanggan × ${p}`,
  earn: ["Untung runcit", "Bonus pelanggan", "Bonus jualan pakej", "Bonus tahap pasukan", "Bonus binari", "Bonus padanan pemimpin", "Bonus naik pangkat"],
  tot: "Jumlah diperoleh", paid: "Dibayar ke tunai (minimum $25)", costs: "Kos anda minggu ini", tlp: "Saham kumpulan pemimpin atasan",
  calc: {
    retail: (n, r) => n ? `${n} pesanan pelanggan × ${r}` : "Tiada pesanan pelanggan minggu ini",
    cp: (p, q, roll) => p ? `${p}% daripada ${q} SV pelanggan minggu ini (anda ada ${roll} SV pelanggan dalam 4 minggu)` : `Perlu 300 SV pelanggan dalam 4 minggu; anda ada ${roll}`,
    psb: (list, miss) => list || (miss ? `Anda perlu 55 PV (aktif) untuk memperolehnya; ${miss} pakej tidak dibayar` : "Tiada pakej dijual minggu ini"),
    tlb: (on, bv) => on ? `10% daripada ${bv} BV tahap pertama ejen anda` : `Bermula pada Single Sapphire (BV tahap pertama minggu ini: ${bv})`,
    bin: (on, L, R, pay, pct, max, raw, sc, cut) => !on ? `Bermula pada Single Sapphire (kiri ${L}, kanan ${R} BV)` : pay < 300 ? `Sisi lebih kecil ${pay} BV; perlu sekurang-kurangnya 300 BV` : `${pct}% daripada ${num(pay)} BV di sisi lebih kecil = ${raw}` + (cut ? `, dihadkan kepada maksimum mingguan ${max}` : "") + (sc < 1 ? `, kemudian dipotong ${Math.round((1 - sc) * 100)}% oleh had syarikat` : ""),
    lmb: (on, v) => !on ? "Bermula pada Single Ruby" : v ? "Padanan atas bonus binari dan tahap pemimpin Single Ruby ke atas anda" : "Belum ada pemimpin di bawah anda yang Single Ruby ke atas",
    prb: v => v ? "Dibayar kerana mencapai gelaran baharu, atau mengekalkannya 4 minggu lagi" : "Dibayar apabila mencapai gelaran baharu dari Double Sapphire",
    paid: p => p ? "Dibayar ke tunai anda" : "Di bawah minimum $25, jadi dibawa ke minggu depan",
    cost: "Kos anda minggu ini (pesanan dan pilihan baharu)"
  },
  logH: "Apa yang berlaku", chartH: "Pendapatan setiap 4 minggu dan pasukan aktif", chartX: "Bulan (4 minggu)", working: "Sedang mengira minggu ini...", teamFull: "Pasukan anda sudah penuh pada 60,000 orang, jadi tiada yang baharu menyertai sekarang.",
  lg: {
    short: () => "Tunai tidak cukup untuk semua pilihan anda. Anda dapat apa yang mampu dibayar, pelanggan dahulu.",
    join: v => `${v} ejen baharu menyertai pasukan anda.`, quit: v => `${v} ejen berhenti dan tidak lagi membuat pesanan.`, myrec: v => `Anda sendiri mendaftarkan ${v} ejen.`,
    title: v => `Gelaran kerjaya baharu: ${P.ranks[v].n}.`, noorder: () => "Tunai tidak cukup untuk pesanan Produk X. Anda mungkin hilang status aktif.", won: () => "Sasaran tercapai!"
  },
  endWin: "Anda mencapai sasaran", endLose: "Masa sudah tamat", close: "Terus lihat",
  endRows: ["Minggu sasaran dicapai", "Pangkat dibayar tertinggi", "Pendapatan 4 minggu terakhir", "Jumlah diperoleh", "Jumlah dibelanjakan (pakej, pesanan, pelanggan dan ejen baharu)", "Keputusan bersih anda", "Ejen yang menyertai pasukan", "Ejen yang berhenti", "Ejen yang memperoleh lebih daripada belanja", "Keputusan ejen median (diperoleh tolak belanja)"],
  endNote: "Kebanyakan ahli pasukan anda mungkin belum pulang modal, walaupun dalam permainan yang baik. Begitulah pelan seperti ini biasanya berjalan, dan sebab ini permainan, bukan janji.",
  rulesH: "Peraturan pelan yang digunakan dalam permainan ini"
}
};
