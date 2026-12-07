const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
// ===== DATA: kategori dan artikel =====
const CATS = {
  scam: ["Online Scams", "Mengenali phishing, penipuan online, pesan scam, dan website palsu."],
  privacy: ["Privacy & Security", "Password aman, 2FA, privasi data, dan keamanan akun."],
  literacy: [
    "Digital Literacy",
    "Mengenali berita palsu, memeriksa fakta, dan menghindari misinformasi.",
  ],
  tech: [
    "Understanding Technology",
    "Mengenal algoritma media sosial, cookies, dan cara kerja internet.",
  ],
  ethics: ["Digital Ethics", "Etika bermedia sosial, cyberbullying, hak cipta, dan jejak digital."],
};
// Tiap artikel punya gambar sendiri di field `img`.
// Ganti gambar: taruh file di folder images/, lalu ubah nama file-nya di sini.
// Tambah artikel baru cukup dengan menambah satu objek di sini.
const ARTICLES = [
  {
    c: "scam",
    img: "images/phishing.jpg",
    t: "Phishing: pesan panik yang bikin kamu klik",
    s: "Pesan yang mendesak biasanya jebakan.",
    b: "Phishing memancing kamu memasukkan password atau kode OTP lewat tautan palsu. Waspadai nada mendesak, tautan aneh, dan pengirim yang namanya mirip tapi bukan yang asli. Jangan klik, buka aplikasi atau situs resminya langsung.",
  },
  {
    c: "scam",
    img: "images/penipuan-online.jpg",
    t: "Hadiah, investasi, dan lowongan palsu",
    s: "Terlalu bagus untuk jadi nyata? Biasanya memang bohong.",
    b: "Penipu menjanjikan hadiah, untung besar, atau kerja gampang, lalu meminta uang muka atau data pribadi. Cek dulu ke sumber resmi sebelum mengirim uang atau data apa pun.",
  },
  {
    c: "privacy",
    img: "images/password.jpg",
    t: "Password kuat dan unik untuk tiap akun",
    s: "Satu password bocor jangan sampai membuka semua akunmu.",
    b: "Pakai password panjang (12 karakter atau lebih) dan beda untuk tiap akun. Password manager membantu kamu mengingat semuanya tanpa perlu menghafal.",
  },
  {
    c: "privacy",
    img: "images/2fa.jpg",
    t: "2FA: lapisan pengaman kedua",
    s: "Password bocor saja tidak cukup untuk membobol akunmu.",
    b: "Autentikasi dua langkah meminta kode tambahan saat login. Aplikasi autentikator lebih aman daripada SMS. Jangan pernah membagikan kode OTP ke siapa pun, termasuk yang mengaku petugas.",
  },
  {
    c: "literacy",
    img: "images/hoaks.jpg",
    t: "Mengenali berita palsu (hoaks)",
    s: "Judul bombastis sering jadi tanda awal.",
    b: "Hoaks suka memancing emosi. Cek siapa penulisnya, kapan terbit, dan apakah media lain melaporkan hal yang sama sebelum kamu membagikannya.",
  },
  {
    c: "literacy",
    img: "images/cek-fakta.jpg",
    t: "Cek fakta dalam 3 langkah",
    s: "Cari sumber, bandingkan, lalu cek tanggalnya.",
    b: "Pertama, cari sumber aslinya. Kedua, bandingkan dengan media terpercaya atau situs cek fakta. Ketiga, cek tanggal dan konteks, karena foto lama sering dipakai ulang untuk kejadian baru.",
  },
  {
    c: "tech",
    img: "images/algoritma.jpg",
    t: "Algoritma media sosial: kenapa feed-mu begitu",
    s: "Feed menampilkan yang membuatmu betah, bukan yang paling benar.",
    b: "Algoritma memilih konten yang paling mungkin membuatmu bertahan lama. Akibatnya kita bisa terkurung dalam satu sudut pandang. Sesekali cari pandangan lain dengan sengaja.",
  },
  {
    c: "tech",
    img: "images/cookies.jpg",
    t: "Cookies dan jejak data saat berselancar",
    s: "Situs mengingat kamu, sebagian untuk melacak.",
    b: "Cookies adalah berkas kecil yang dipakai situs untuk mengingat kamu, dan sebagian dipakai melacak kebiasaanmu demi iklan. Tolak cookies pelacak dan bersihkan rutin lewat pengaturan browser.",
  },
  {
    c: "ethics",
    img: "images/cyberbullying.jpg",
    t: "Cyberbullying: dampaknya nyata",
    s: "Komentar kejam melukai orang sungguhan.",
    b: "Kalau jadi korban: simpan bukti, blokir, laporkan, dan cerita ke orang tepercaya. Kalau melihatnya, jangan ikut menyebarkan dan bantu korban.",
  },
  {
    c: "ethics",
    img: "images/hak-cipta.jpg",
    t: "Hak cipta dan jejak digital",
    s: "Hargai karya orang, pikirkan dulu sebelum posting.",
    b: "Foto, musik, dan tulisan orang lain ada pemiliknya, jadi cantumkan sumber dan minta izin bila perlu. Apa yang kamu unggah meninggalkan jejak digital yang sulit dihapus.",
  },
];
// ===== TAMPILAN UMUM: navbar dan footer =====
const PAGES = [
  ["index.html", "Home"],
  ["learn.html", "Learn"],
  ["about.html", "About"],
];
const page = document.body.dataset.page;
$("#top").innerHTML =
  `<div class="wrap bar"><a class="logo" href="index.html">Melek Digital</a><nav aria-label="Menu utama">${PAGES.map(([h, n]) => `<a href="${h}"${h === page ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav></div>`;
$("#foot").textContent = "Copyright © 2026 Melek Digital Fauzan Alzuardi · Proyek UAS Pemrograman Web 1";

// ===== Template kartu artikel (dipakai di Home dan Learn) =====
const card = (a) =>
  `<article class="card" data-c="${a.c}"><img src="${a.img}" alt="" width="320" height="180" loading="lazy" onerror="this.remove()"><span class="tag">${CATS[a.c][0]}</span><h3>${a.t}</h3><p>${a.s}</p><details><summary>Baca selengkapnya</summary><p>${a.b}</p></details></article>`;

// ===== HOME: daftar kategori, artikel pilihan, simulasi SMS =====
if ($("#cats")) {
  $("#cats").innerHTML = Object.entries(CATS)
    .map(
      ([k, v]) =>
        `<a class="card" data-c="${k}" href="learn.html#${k}"><img src="images/${k}.jpg" alt="" width="320" height="180" loading="lazy"><h3>${v[0]}</h3><p>${v[1]}</p></a>`,
    )
    .join("");
  $("#feat").innerHTML = [0, 2, 4].map((i) => card(ARTICLES[i])).join("");
  $$(".flag").forEach(
    (b) =>
      (b.onclick = () => {
        $("#why").textContent = b.dataset.why;
      }),
  );
}
// ===== LEARN: pencarian dan filter kategori =====
if ($("#list")) {
  let cat = location.hash.slice(1),
    q = "";
  if (!CATS[cat]) cat = "";
  const chips = $("#chips");
  chips.innerHTML = [["", "Semua"], ...Object.entries(CATS).map(([k, v]) => [k, v[0]])]
    .map(([k, n]) => `<button data-k="${k}">${n}</button>`)
    .join("");
  const draw = () => {
    $$("button", chips).forEach((b) => b.setAttribute("aria-pressed", b.dataset.k === cat));
    const r = ARTICLES.filter(
      (a) => (!cat || a.c === cat) && (a.t + a.s + a.b).toLowerCase().includes(q),
    );
    $("#list").innerHTML =
      r.map(card).join("") ||
      "<p>Tidak ada artikel yang cocok. Coba kata kunci lain atau pilih Semua.</p>";
  };
  chips.onclick = (e) => {
    if (e.target.dataset.k !== undefined) {
      cat = e.target.dataset.k;
      draw();
    }
  };
  $("#q").oninput = (e) => {
    q = e.target.value.toLowerCase().trim();
    draw();
  };
  draw();
}

// ===== ABOUT: form masukan (disimpan di localStorage browser, tanpa server) =====
const fbForm = $("#fb-form");
if (fbForm) {
  const KEY = "masukan";
  const status = $("#fb-status");
  // Escape supaya teks yang diketik pengunjung tidak dibaca sebagai HTML
  const esc = (t) =>
    t.replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const load = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch (e) {
      return [];
    }
  };
  const save = (list) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch (e) {}
  };
  const show = () => {
    $("#fb-list").innerHTML =
      load()
        .map(
          (m) =>
            `<li><small>${esc(m.j)} · ${esc(m.n || "Anonim")} · ${esc(m.t)}</small><p>${esc(m.p)}</p></li>`,
        )
        .join("") || "<li>Belum ada masukan.</li>";
  };
  fbForm.onsubmit = (e) => {
    e.preventDefault();
    const d = new FormData(fbForm);
    const pesan = (d.get("pesan") || "").trim();
    if (pesan.length < 10) {
      status.textContent = "Pesan minimal 10 karakter ya.";
      status.className = "err";
      return;
    }
    const list = load();
    list.unshift({
      n: (d.get("nama") || "").trim(),
      j: d.get("jenis"),
      p: pesan,
      t: new Date().toLocaleDateString("id-ID"),
    });
    save(list.slice(0, 20));
    fbForm.reset();
    status.textContent = "Terima kasih! Masukanmu sudah tersimpan.";
    status.className = "";
    show();
  };
  show();
}
