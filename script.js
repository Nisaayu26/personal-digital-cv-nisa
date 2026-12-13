/* ===== DATA (semua dari CV, edit di sini) ===== */
const experience = [
  { type: "magang", year: "2026", title: "Magang – Business Service", place: "PT Telkom Indonesia Witel Semarang Jateng Utara",
    points: ["Mendukung operasional layanan pelanggan bisnis dengan menyiapkan data, dokumen, dan laporan pendukung divisi",
      "Membantu memantau dan menindaklanjuti permintaan layanan pelanggan melalui koordinasi dengan tim terkait",
      "Menyusun rekapitulasi dan laporan berkala menggunakan Microsoft Office",
      "Menerapkan pemahaman jaringan dan telekomunikasi untuk memahami kebutuhan layanan konektivitas pelanggan"] },
  { type: "magang", year: "2023", title: "Magang – Administrasi dan Kesekretariatan", place: "PT Komunika Utama Perkasa",
    points: ["Mengelola laporan keuangan harian, mingguan, dan bulanan", "Memeriksa dan memantau stok barang di gudang",
      "Mensupervisi teknisi lapangan", "Melaksanakan pembuatan titik distribusi optik"] },
  { type: "magang", year: "2023", title: "Magang – Data Management", place: "PT Telkom Akses Singotoro",
    points: ["Memelihara peralatan dan memastikan kondisinya siap digunakan", "Menghubungi pelanggan terkait pengembalian barang",
      "Memantau dan memeriksa faktur", "Mengelola pencatatan barang masuk"] },
  { type: "org", year: "2024 – 2025", title: "HRD", place: "Polines TV, Politeknik Negeri Semarang",
    points: ["Mencari, menyeleksi, dan menempatkan calon anggota sesuai kebutuhan organisasi", "Mengevaluasi kinerja anggota melalui sistem penilaian"] },
  { type: "org", year: "2024", title: "Panitia Wisuda Pusat – Videografi Dokumentasi", place: "Politeknik Negeri Semarang",
    points: ["Mengabadikan rangkaian acara wisuda berskala besar secara langsung, dari prosesi hingga momen penting para wisudawan",
      "Mengatur pengambilan gambar dan berkoordinasi dengan seksi acara agar setiap momen terekam tanpa mengganggu jalannya acara",
      "Mengolah hasil rekaman menjadi video dokumentasi untuk arsip dan publikasi kampus"] }
];

// Karya diambil dari CV. Tambahkan proyek/praktikum lain (boleh pakai "link")
const projects = [
  { icon: "🎬", year: "2024", title: "Video Dokumentasi Wisuda Pusat", desc: "Merekam dan mengolah wisuda berskala besar menjadi video dokumentasi untuk arsip dan publikasi kampus Polines." },
  { icon: "🔌", year: "2023", title: "Titik Distribusi Optik", desc: "Melaksanakan pembuatan titik distribusi optik saat magang di PT Komunika Utama Perkasa." },
  { icon: "📑", year: "2026", title: "Rekapitulasi & Laporan Layanan Bisnis", desc: "Menyusun rekapitulasi dan laporan berkala layanan pelanggan bisnis di Telkom Witel Semarang dengan Microsoft Office." }
];

const certGroups = [
  { title: "Sertifikasi Kompetensi (LSP)", items: [
    { icon: "📻", name: "Sertifikasi LSP Radio Engineering", year: "2025", lsp: true },
    { icon: "🔌", name: "Sertifikasi LSP Fiber Optik", year: "2023", lsp: true } ] },
  { title: "Sertifikasi Vendor", items: [
    { icon: "📡", name: "Ruijie Certified Engineer (RCE): Mastering Reyee Cloud Router", issuer: "Ruijie Networks", year: "2026", lsp: true } ] },
  { title: "Kursus & Pelatihan", items: [
    { icon: "🛰️", name: "CCNA: Switching, Routing, and Wireless Essentials (SRWE)", year: "2025" },
    { icon: "🌍", name: "CCNA: Introduction to Networks", year: "2025" },
    { icon: "💻", name: "Operating Systems Basics", year: "2025" },
    { icon: "🐧", name: "Linux Unhatched", year: "2025" },
    { icon: "📊", name: "Pelatihan Kursus Microsoft Office", year: "2023" } ] }
];

/* ===== HELPERS & RENDER ===== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function renderExp(f = "all") {
  $("#expList").innerHTML = experience.filter(e => f === "all" || e.type === f).map(e => `
    <article class="card">
      <span class="yr">${e.year}</span>
      <span class="tag ${e.type}">${e.type === "magang" ? "Magang" : "Organisasi"}</span>
      <h3>${e.title}</h3><p class="sub">${e.place}</p>
      <ul>${e.points.map(p => `<li>${p}</li>`).join("")}</ul>
    </article>`).join("");
}
renderExp();
$("#projList").innerHTML = projects.map(p => `
  <article class="card reveal ${p.add ? "add" : ""}">
    ${p.year ? `<span class="yr">${p.year}</span>` : ""}<span style="font-size:2rem;display:block">${p.icon}</span>
    <h3>${p.title}</h3><p>${p.desc}</p></article>`).join("");
$("#certList").innerHTML = certGroups.map(g => `
  <h3 class="group reveal">${g.title}</h3>
  <div class="cards grid">${g.items.map(c => `
    <article class="card cert reveal ${c.lsp ? "lsp" : ""}"><span class="ic">${c.icon}</span><h3>${c.name}</h3>
    ${c.issuer ? `<p class="issuer">${c.issuer}</p>` : ""}<p>${c.year}</p></article>`).join("")}</div>`).join("");

$$(".tab").forEach(t => t.addEventListener("click", () => {
  $$(".tab").forEach(x => x.classList.remove("active"));
  t.classList.add("active"); renderExp(t.dataset.f);
}));

/* ===== NAV ===== */
const menu = $("#menu"), burger = $("#burger");
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", menu.classList.toggle("open")));
$$("#menu a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
const links = $$("#menu a");
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(l => l.classList.toggle("on", l.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section").forEach(s => spy.observe(s));

/* ===== REVEAL ===== */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  io.unobserve(e.target);
}), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));

/* ===== TYPING ===== */
const words = ["Network Enthusiast", "Fiber Optic & Radio", "Videografer", "Team Player"];
let wi = 0, ci = 0, del = false;
function type() {
  const w = words[wi];
  $("#typed").textContent = w.slice(0, ci);
  if (!del && ci === w.length) { del = true; return setTimeout(type, 1400); }
  if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; }
  ci += del ? -1 : 1;
  setTimeout(type, del ? 45 : 85);
}
type();

/* ===== MASKOT ===== */
const msgs = ["sinyal kuat! 📶", "ping... pong! 🏓", "lagi belajar CCNA", "fiber optik itu keren ✨", "yuk kolaborasi 💗", "selamat datang!"];
let mi = 0;
$("#tower").addEventListener("click", e => {
  $("#bubble").textContent = msgs[mi++ % msgs.length];
  const t = e.currentTarget; t.classList.remove("ping"); void t.offsetWidth; t.classList.add("ping");
});

/* ===== SALIN EMAIL ===== */
$("#copy").addEventListener("click", async e => {
  try { await navigator.clipboard.writeText("rimbaninisa@gmail.com"); e.target.textContent = "Tersalin ✓"; }
  catch { e.target.textContent = "Salin manual ya"; }
  setTimeout(() => e.target.textContent = "Salin email", 1800);
});

/* ===== KELOPAK BUNGA JATUH (tipis) ===== */
if (!reduce) {
  const box = document.createElement("div");
  box.className = "petals"; box.setAttribute("aria-hidden", "true"); document.body.prepend(box);
  for (let i = 0; i < 14; i++) {
    const p = document.createElement("span"), s = 10 + Math.random() * 10;
    p.className = "petal";
    p.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s}px;--sway:${Math.random() * 90 - 45}px;animation-duration:${14 + Math.random() * 14}s;animation-delay:${-Math.random() * 24}s`;
    box.appendChild(p);
  }
}

/* ===== LATAR INTERAKTIF MENGIKUTI KURSOR ===== */
if (!reduce && matchMedia("(pointer: fine)").matches) {
  const glow = $(".cursor-glow"), g1 = $(".g1"), g2 = $(".g2"), icons = ["✦", "♡", "✿"];
  let last = 0;
  addEventListener("pointermove", e => {
    glow.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; glow.classList.add("on");
    const dx = e.clientX / innerWidth - .5, dy = e.clientY / innerHeight - .5;
    g1.style.translate = `${dx * 70}px ${dy * 70}px`; g2.style.translate = `${-dx * 70}px ${-dy * 70}px`;
    const now = performance.now(); if (now - last < 70) return; last = now;
    const s = document.createElement("span");
    s.className = "spark"; s.textContent = icons[Math.random() * 3 | 0];
    s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${Math.random() * 44 - 22}px`;
    document.body.appendChild(s); setTimeout(() => s.remove(), 1000);
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => glow.classList.remove("on"));
}

/* ===== TO TOP & FOOTER ===== */
const toTop = $("#toTop");
addEventListener("scroll", () => toTop.classList.toggle("show", scrollY > 500), { passive: true });
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
$("#year").textContent = new Date().getFullYear();
