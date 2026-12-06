/* =========================================================
   KHAI RENTCAR — script.js
   Cocok dengan index.html + style.css versi terbaru
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------------------------------------------------------
     1. KONFIGURASI
     --------------------------------------------------------- */
  const WHATSAPP_NUMBER = "6281287861770";
  const AUTO_SLIDE_MS = 5000;

  // Ubah daftar ini sesuai foto di folder images/
  const galleryPhotos = [
    { src: "images/foto1.jpeg",  caption: "Armada Khai Rentcar" },
    { src: "images/foto2.jpeg",  caption: "Perjalanan bersama driver profesional" },
    { src: "images/foto3.jpeg",  caption: "Layanan konsultasi dan pemesanan" },
    { src: "images/foto4.jpeg",  caption: "Armada Khai Rentcar" },
    { src: "images/foto5.jpeg",  caption: "Perjalanan bersama driver profesional" },
    { src: "images/foto6.jpeg",  caption: "Layanan konsultasi dan pemesanan" },
    { src: "images/foto7.jpeg",  caption: "Armada Khai Rentcar" },
    { src: "images/foto8.jpeg",  caption: "Perjalanan bersama driver profesional" },
    { src: "images/foto9.jpeg",  caption: "Layanan konsultasi dan pemesanan" },
    { src: "images/foto10.jpeg", caption: "Armada Khai Rentcar" },
    { src: "images/foto11.jpeg", caption: "Perjalanan bersama driver profesional" },
    { src: "images/foto12.jpeg", caption: "Layanan konsultasi dan pemesanan" },
    { src: "images/foto13.jpeg", caption: "Armada Khai Rentcar" },
    { src: "images/foto14.jpeg", caption: "Perjalanan bersama driver profesional" }
  ];

  const $ = (id) => document.getElementById(id);

  /* ---------------------------------------------------------
     2. MENU MOBILE
     --------------------------------------------------------- */
  const navToggle = $("navToggle");
  const navLinks = $("navLinks");

  if (navToggle && navLinks) {
    const setMenu = (open) => {
      navLinks.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
      navToggle.textContent = open ? "×" : "☰";
    };

    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setMenu(!navLinks.classList.contains("open"));
    });

    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => setMenu(false))
    );

    document.addEventListener("click", (e) => {
      if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) setMenu(false);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) setMenu(false);
    });
  }

  /* ---------------------------------------------------------
     3. GALERI + LIGHTBOX
     --------------------------------------------------------- */
  const track = $("galleryGrid");
  const prevBtn = $("galleryPrev");
  const nextBtn = $("galleryNext");
  const carousel = $("galleryCarousel");
  const lightbox = $("galleryLightbox");
  const lightboxImg = $("galleryLightboxImage");
  const lightboxClose = $("closeGalleryLightbox");

  let current = 0;
  let timer = null;
  const total = galleryPhotos.length;
  const lightboxOpen = () => lightbox?.classList.contains("open");

  const goTo = (index) => {
    current = (index + total) % total;
    if (track) track.style.transform = `translateX(-${current * 100}%)`;
  };

  const stopAuto = () => {
    clearInterval(timer);
    timer = null;
  };

  const startAuto = () => {
    stopAuto();
    if (total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(() => {
      if (!lightboxOpen() && !document.hidden) goTo(current + 1);
    }, AUTO_SLIDE_MS);
  };

  const showLightbox = (index) => {
    if (!lightbox || !lightboxImg) return;
    current = (index + total) % total;
    lightboxImg.src = galleryPhotos[current].src;
    lightboxImg.alt = galleryPhotos[current].caption;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    stopAuto();
  };

  const hideLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    goTo(current);
    startAuto();
  };

  if (track && total > 0) {
    // Buat slide (tanpa innerHTML agar aman dari karakter khusus)
    track.textContent = "";
    galleryPhotos.forEach((photo, i) => {
      const item = document.createElement("div");
      item.className = "gallery-item";
      item.style.setProperty("--bg", `url("${photo.src}")`);

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.caption;
      img.loading = i === 0 ? "eager" : "lazy";
      img.decoding = "async";
      img.addEventListener("click", () => showLightbox(i));
      // Jika foto tidak ditemukan, sembunyikan slide tersebut agar tidak kosong
      img.addEventListener("error", () => {
        item.style.display = "none";
      });

      item.appendChild(img);
      track.appendChild(item);
    });

    prevBtn?.addEventListener("click", () => { goTo(current - 1); startAuto(); });
    nextBtn?.addEventListener("click", () => { goTo(current + 1); startAuto(); });

    // Geser dengan jari (swipe) di HP
    let startX = 0;
    track.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
      stopAuto();
    }, { passive: true });

    track.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].clientX - startX;
      if (Math.abs(diff) > 45) goTo(current + (diff < 0 ? 1 : -1));
      startAuto();
    }, { passive: true });

    // Jeda saat kursor di atas galeri
    carousel?.addEventListener("mouseenter", stopAuto);
    carousel?.addEventListener("mouseleave", startAuto);

    startAuto();
  } else if (track) {
    track.innerHTML = '<div class="gallery-empty">Foto galeri belum tersedia.</div>';
    if (prevBtn) prevBtn.hidden = true;
    if (nextBtn) nextBtn.hidden = true;
  }

  lightboxClose?.addEventListener("click", hideLightbox);

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) hideLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightboxOpen()) return;
    if (e.key === "Escape") hideLightbox();
    if (e.key === "ArrowRight") showLightbox(current + 1);
    if (e.key === "ArrowLeft") showLightbox(current - 1);
  });

  /* ---------------------------------------------------------
     3b. SLIDER ARMADA (kiri / kanan)
     --------------------------------------------------------- */
  const fleetTrack = $("fleetTrack");
  const fleetPrev = $("fleetPrev");
  const fleetNext = $("fleetNext");

  if (fleetTrack && fleetPrev && fleetNext) {
    const step = () => {
      const card = fleetTrack.querySelector(".car-card");
      const gap = parseFloat(getComputedStyle(fleetTrack).columnGap) || 0;
      return card ? card.getBoundingClientRect().width + gap : fleetTrack.clientWidth * 0.8;
    };

    const updateArrows = () => {
      const max = fleetTrack.scrollWidth - fleetTrack.clientWidth - 2;
      fleetPrev.disabled = fleetTrack.scrollLeft <= 2;
      fleetNext.disabled = fleetTrack.scrollLeft >= max;
    };

    fleetPrev.addEventListener("click", () =>
      fleetTrack.scrollBy({ left: -step(), behavior: "smooth" })
    );
    fleetNext.addEventListener("click", () =>
      fleetTrack.scrollBy({ left: step(), behavior: "smooth" })
    );

    fleetTrack.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);

    // Tombol panah keyboard saat slider difokuskan
    fleetTrack.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); fleetNext.click(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); fleetPrev.click(); }
    });

    // Geser dengan mouse (drag) di desktop
    let down = false, startX = 0, startScroll = 0, moved = false;

    fleetTrack.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false;
      startX = e.clientX;
      startScroll = fleetTrack.scrollLeft;
    });

    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) {
        moved = true;
        fleetTrack.style.scrollBehavior = "auto";
        fleetTrack.style.scrollSnapType = "none";
        fleetTrack.scrollLeft = startScroll - dx;
      }
    });

    window.addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      fleetTrack.style.scrollBehavior = "";
      fleetTrack.style.scrollSnapType = "";
    });

    // Cegah klik tombol "Tanya Unit" setelah drag
    fleetTrack.addEventListener("click", (e) => {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);

    updateArrows();
  }

  /* ---------------------------------------------------------
     3c. RATAKAN FOTO MOBIL KE TENGAH KOTAK
     Memotong ruang transparan berlebih di tepi PNG, sehingga
     mobil benar-benar berada di tengah (kiri-kanan & atas-bawah).
     --------------------------------------------------------- */
  const centerCarImage = (img) => {
    if (img.dataset.centered || !img.naturalWidth) return;
    img.dataset.centered = "1";

    try {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(img, 0, 0);

      const data = ctx.getImageData(0, 0, w, h).data;
      let minX = w, minY = h, maxX = -1, maxY = -1;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          if (data[(y * w + x) * 4 + 3] > 24) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      if (maxX < 0) return; // gambar kosong / tanpa transparansi

      const bw = maxX - minX + 1;
      const bh = maxY - minY + 1;
      // Lewati jika sudah hampir penuh (foto biasa tanpa latar transparan)
      if (bw > w * 0.96 && bh > h * 0.96) return;

      const out = document.createElement("canvas");
      out.width = bw;
      out.height = bh;
      out.getContext("2d").drawImage(canvas, minX, minY, bw, bh, 0, 0, bw, bh);
      img.src = out.toDataURL("image/png");
    } catch (err) {
      // Dibuka lewat file:// atau lintas domain: biarkan tampil apa adanya
    }
  };

  document.querySelectorAll(".car-photo img").forEach((img) => {
    if (img.complete) centerCarImage(img);
    else img.addEventListener("load", () => centerCarImage(img), { once: true });
  });

  /* ---------------------------------------------------------
     4. TOMBOL "TANYA UNIT" -> ISI PILIHAN MOBIL DI FORM
     --------------------------------------------------------- */
  const carSelect = $("mobil");

  document.querySelectorAll(".btn-wa[data-car]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const car = btn.dataset.car;
      if (!carSelect || !car) return;

      e.preventDefault();

      let option = Array.from(carSelect.options).find(
        (o) => o.value.toLowerCase() === car.toLowerCase()
      );

      if (!option) {
        option = new Option(car, car);
        carSelect.add(option);
      }
      carSelect.value = option.value;

      $("booking")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => $("nama")?.focus({ preventScroll: true }), 600);
    });
  });

  /* ---------------------------------------------------------
     5. FORM BOOKING -> WHATSAPP
     --------------------------------------------------------- */
  const form = $("bookingForm");
  const dateInput = $("tanggal");

  const todayLocal = () => {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${mm}-${dd}`;
  };

  if (dateInput) dateInput.min = todayLocal();

  const val = (id) => $(id)?.value.trim() || "-";

  // Format tanggal: 2026-12-06 -> 06-12-2026
  const formatDate = (iso) => (iso === "-" ? "-" : iso.split("-").reverse().join("-"));

  // Rapikan nomor: 08xxx / +62xxx -> 62xxx
  const normalizePhone = (raw) => {
    let p = raw.replace(/[^\d+]/g, "");
    if (p.startsWith("+")) p = p.slice(1);
    if (p.startsWith("0")) p = "62" + p.slice(1);
    return p;
  };

  form?.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const phone = normalizePhone(val("telepon"));

    const message = [
      "Halo Khai Rentcar, saya ingin melakukan reservasi kendaraan.",
      "",
      "*DETAIL PEMESANAN*",
      "----------------------------",
      `Nama: ${val("nama")}`,
      `No. WhatsApp: ${phone || "-"}`,
      `Layanan: ${val("jenis")}`,
      `Kendaraan: ${val("mobil")}`,
      `Tanggal Mulai: ${formatDate(val("tanggal"))}`,
      `Durasi Sewa: ${val("durasi")}`,
      `Lokasi Jemput/Area: ${val("lokasi")}`,
      `Catatan: ${val("catatan")}`,
      "----------------------------",
      "",
      "Mohon informasi ketersediaan unit dan estimasi biaya.",
      "Terima kasih."
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    const win = window.open(url, "_blank", "noopener,noreferrer");

    // Jika pop-up diblokir browser, buka di tab yang sama
    if (!win) window.location.href = url;
  });

  /* ---------------------------------------------------------
     6. TOMBOL WHATSAPP DI BAR MOBILE
     --------------------------------------------------------- */
  // "Booking WhatsApp" mengarah ke form; pesan floating sudah langsung ke WA.

  /* ---------------------------------------------------------
     7. TAHUN FOOTER
     --------------------------------------------------------- */
  const year = $("year");
  if (year) year.textContent = new Date().getFullYear();
});
