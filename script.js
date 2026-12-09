const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
// ===== DATA: kategori dan artikel =====
const CATS = {
  scam: ["Online Scams", "Mengenali phishing, penipuan online, pesan scam, dan website palsu."],
  privacy: ["Privacy & Security", "Password aman, 2FA, privasi data, dan keamanan akun."],
  literacy: ["Digital Literacy", "Mengenali berita palsu, memeriksa fakta, dan menghindari misinformasi."],
  tech: ["Understanding Technology", "Mengenal algoritma media sosial, cookies, dan cara kerja internet."],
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
// Data kuis. a = nomor jawaban benar (mulai dari 0); why = alasan tiap pilihan
const QUIZ = [
  {
    q: "Kamu menerima SMS: 'Akun bank diblokir, verifikasi dalam 1 jam lewat tautan ini.' Apa yang sebaiknya dilakukan?",
    a: 1,
    o: [
      {
        t: "Klik tautan dan verifikasi secepatnya",
        why: "Tautan seperti ini sering mengarah ke website palsu yang mencuri data login. Batas waktu 1 jam sengaja dibuat supaya kamu panik dan tidak sempat berpikir.",
      },
      {
        t: "Abaikan tautan, buka aplikasi atau situs resmi bank langsung",
        why: "Dengan membuka aplikasi atau situs resmi sendiri, kamu terhindar dari website palsu. Kalau akunmu memang bermasalah, bank akan memberi tahu di sana.",
      },
      {
        t: "Balas SMS dan tanyakan apakah pesan ini asli",
        why: "Membalas justru memberi tahu penipu bahwa nomormu aktif, dan mereka pasti akan meyakinkanmu bahwa pesannya asli.",
      },
      {
        t: "Teruskan pesan ke teman supaya mereka waspada",
        why: "Pesan lengkap dengan tautannya bisa membuat temanmu ikut mengkliknya. Lebih aman kirim tangkapan layar dan laporkan nomornya.",
      },
    ],
  },
  {
    q: "Manakah password yang paling aman?",
    a: 2,
    o: [
      {
        t: "budi12345",
        why: "Nama dan urutan angka sangat mudah ditebak, dan termasuk password yang paling sering dicoba oleh penjahat.",
      },
      {
        t: "17081945 (tanggal penting)",
        why: "Tanggal mudah ditebak dari media sosial atau data pribadimu, dan hanya terdiri dari angka sehingga cepat dibobol.",
      },
      {
        t: "kopi-hujan-sepeda-biru-72",
        why: "Panjang, terdiri dari beberapa kata acak, dan sulit ditebak, tetapi masih mudah diingat. Panjang password lebih penting daripada rumitnya simbol.",
      },
      {
        t: "Satu password lama yang sama untuk semua akun",
        why: "Kalau satu akun bocor, penjahat akan mencoba password yang sama ke akun-akunmu yang lain.",
      },
    ],
  },
  {
    q: "Ada berita heboh di grup WhatsApp: 'VIRAL! Wajib dibagikan sebelum dihapus!' Apa langkah pertamamu?",
    a: 0,
    o: [
      {
        t: "Cek sumbernya dan bandingkan dengan media terpercaya",
        why: "Memeriksa siapa penulisnya dan apakah media lain melaporkan hal yang sama adalah langkah dasar cek fakta sebelum membagikan.",
      },
      {
        t: "Langsung bagikan ke grup lain supaya semua tahu",
        why: "Menyebarkan sebelum memeriksa membuat hoaks ikut tersebar. Kalimat 'wajib dibagikan' justru ciri umum hoaks.",
      },
      {
        t: "Percaya karena banyak orang yang membagikan",
        why: "Banyaknya orang yang membagikan tidak membuktikan kebenaran. Hoaks justru sering menyebar luas.",
      },
      {
        t: "Tunggu sampai ada yang membantah",
        why: "Menunggu membuatmu bergantung pada orang lain, padahal mengecek sendiri hanya butuh beberapa menit.",
      },
    ],
  },
  {
    q: "Kenapa feed media sosialmu terus menampilkan konten yang mirip?",
    a: 3,
    o: [
      {
        t: "Karena semua pengguna melihat feed yang sama",
        why: "Setiap pengguna mendapat feed yang berbeda, disesuaikan dengan kebiasaan masing-masing.",
      },
      {
        t: "Karena internet sedang error",
        why: "Ini bukan gangguan teknis. Platform memang dirancang bekerja seperti ini.",
      },
      {
        t: "Hanya kebetulan",
        why: "Polanya bukan kebetulan, melainkan hasil perhitungan algoritma dari kebiasaanmu.",
      },
      {
        t: "Karena algoritma menampilkan konten yang paling membuatmu betah",
        why: "Algoritma belajar dari apa yang kamu tonton, sukai, dan berapa lama kamu bertahan, lalu menampilkan lebih banyak yang serupa.",
      },
    ],
  },
  {
    q: "Temanmu dirundung (cyberbullying) di kolom komentar. Apa yang paling tepat dilakukan?",
    a: 0,
    o: [
      {
        t: "Simpan bukti, dukung temanmu, dan bantu melaporkan akun pelaku",
        why: "Bukti diperlukan untuk melapor, dukunganmu membantu korban merasa tidak sendirian, dan laporan membuat platform bisa bertindak.",
      },
      {
        t: "Ikut berkomentar supaya terlihat seru",
        why: "Ikut berkomentar memperparah perundungan dan membuatmu ikut bertanggung jawab.",
      },
      {
        t: "Pura-pura tidak melihat",
        why: "Diam membuat pelaku merasa dibiarkan dan korban merasa sendirian.",
      },
      {
        t: "Balas dengan komentar yang lebih kasar",
        why: "Membalas dengan kasar menambah konflik dan bisa membuatmu ikut menjadi pelaku.",
      },
    ],
  },
];

// ===== TAMPILAN UMUM: navbar dan footer =====
const PAGES = [
  ["index.html", "Home"],
  ["learn.html", "Learn"],
  ["quiz.html", "Digital Quiz"],
  ["about.html", "About"],
];
const page = document.body.dataset.page;
$("#top").innerHTML =
  `<div class="wrap bar"><a class="logo" href="index.html">Melek Digital</a><nav aria-label="Menu utama">${PAGES.map(([h, n]) => `<a href="${h}"${h === page ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav></div>`;
$("#foot").textContent = "Melek Digital · Proyek UAS Pemrograman Web 1";

// ===== Template kartu artikel (dipakai di Home dan Learn) =====
const card = (a) =>
  `<article class="card" data-c="${a.c}"><img src="${a.img}" alt="" width="320" height="180" loading="lazy" onerror="this.remove()"><span class="tag">${CATS[a.c][0]}</span><h3>${a.t}</h3><p>${a.s}</p><details><summary>Baca selengkapnya</summary><p>${a.b}</p></details></article>`;

// ===== HOME: daftar kategori, artikel pilihan, simulasi SMS =====
if ($("#cats")) {
  $("#cats").innerHTML = Object.entries(CATS)
    .map(
      ([k, v]) =>
        `<a class="card" data-c="${k}" href="learn.html#${k}"><img src="images/${k}.jpg " alt="" width="320" height="180" loading="lazy"><h3>${v[0]}</h3><p>${v[1]}</p></a>`,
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
    const r = ARTICLES.filter((a) => (!cat || a.c === cat) && (a.t + a.s + a.b).toLowerCase().includes(q));
    $("#list").innerHTML =
      r.map(card).join("") || "<p>Tidak ada artikel yang cocok. Coba kata kunci lain atau pilih Semua.</p>";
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

// ===== DIGITAL QUIZ: tampil soal, cek jawaban, alasan benar/salah, skor =====
const quiz = $("#quiz");
if (quiz) {
  let i = 0; // nomor soal yang sedang tampil
  let score = 0;

  const show = () => {
    if (i >= QUIZ.length) return result();
    const q = QUIZ[i];
    quiz.innerHTML = `
      <div class="q-card">
        <p class="progress">Pertanyaan ${i + 1} dari ${QUIZ.length}</p>
        <h2>${q.q}</h2>
        <div class="opts">
          ${q.o.map((o, k) => `<button class="opt" data-k="${k}">${o.t}</button>`).join("")}
        </div>
        <div id="reason" aria-live="polite"></div>
      </div>`;
    $$(".opt").forEach((b) => (b.onclick = () => answer(q, +b.dataset.k)));
  };

  const answer = (q, k) => {
    const right = k === q.a;
    if (right) score++;

    // kunci semua tombol, tandai jawaban benar (hijau) dan pilihan yang salah (merah)
    $$(".opt").forEach((b) => {
      b.disabled = true;
      if (+b.dataset.k === q.a) b.classList.add("ok");
    });
    if (!right) $$(".opt")[k].classList.add("no");

    const wrongBox = right
      ? ""
      : `<div class="reason no"><strong>Kenapa pilihanmu salah</strong>${q.o[k].why}</div>`;
    const rightBox = `
      <div class="reason ok">
        <strong>${right ? "Benar! Ini alasannya" : "Kenapa jawaban ini yang benar"}</strong>
        ${q.o[q.a].why}
      </div>`;
    const label = i + 1 < QUIZ.length ? "Lanjut" : "Lihat skor";
    $("#reason").innerHTML = `${wrongBox}${rightBox}<button class="btn primary" id="next">${label}</button>`;
    $("#next").onclick = () => {
      i++;
      show();
    };
  };

  const result = () => {
    const msg =
      score === QUIZ.length
        ? "Sempurna! Kamu sudah melek digital."
        : score >= 3
          ? "Bagus! Baca artikel di halaman Learn untuk memperdalam."
          : "Tenang, mulai dari artikel di halaman Learn lalu coba lagi.";
    quiz.innerHTML = `
      <div class="q-card">
        <h2>Skor kamu: ${score}/${QUIZ.length}</h2>
        <p>${msg}</p>
        <a class="btn" href="learn.html">Baca artikel</a>
        <button class="btn primary" id="again">Ulangi kuis</button>
      </div>`;
    $("#again").onclick = () => {
      i = 0;
      score = 0;
      show();
    };
  };

  show();
}
