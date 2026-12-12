/* ==========================================================
   Sivas Taksi — Etkileşimler
   Bağımlılık yok, saf JavaScript.
   ========================================================== */
(() => {
  "use strict";

  const WHATSAPP = "905396886790";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  document.documentElement.classList.add("js");

  /* ---------- Sayfa yüklenince hero giriş animasyonu ---------- */
  // (setTimeout: arka plandaki sekmelerde requestAnimationFrame çalışmaz, içerik gizli kalmasın)
  setTimeout(() => document.body.classList.add("is-loaded"), 60);

  /* ---------- Netlify rozeti ----------
     Ücretsiz Netlify planı sağ alt köşeye "Powered by Netlify" rozeti ekler.
     Rozet varsa sabit butonlarımızı yukarı taşırız ki üst üste binmesin. */
  const BADGE_ID = "nl-badge-frame";
  const markBadge = () => {
    const found = !!document.getElementById(BADGE_ID);
    document.documentElement.classList.toggle("has-badge", found);
    return found;
  };
  if (!markBadge()) {
    const badgeObserver = new MutationObserver(() => { if (markBadge()) badgeObserver.disconnect(); });
    badgeObserver.observe(document.body, { childList: true });
    setTimeout(() => badgeObserver.disconnect(), 15000);
  }

  /* ---------- Yıl ---------- */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Header, ilerleme çubuğu, yukarı butonu ---------- */
  const hdr = $("#hdr");
  const progress = $("#progress");
  const toTop = $("#toTop");

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    hdr.classList.toggle("is-scrolled", y > 30);
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    toTop.classList.toggle("is-visible", y > window.innerHeight);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  /* ---------- Mobil menü ---------- */
  const burger = $("#burger");
  const nav = $("#nav");
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    document.body.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 880) setMenu(false); });

  /* ---------- Aktif menü bağlantısı ---------- */
  const navLinks = $$('a[href^="#"]', nav);
  const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => navObserver.observe(s));

  /* ---------- Hero slayt gösterisi ---------- */
  const slides = $$(".hero__slide");
  const dots = $$("#heroDots button");
  const caption = $("#heroCaption");
  let slideIndex = 0;
  let slideTimer = null;
  const SLIDE_MS = 7000;

  const showSlide = (n) => {
    slideIndex = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === slideIndex));
    dots.forEach((d, i) => {
      // animasyonu yeniden başlatmak için sınıfı kaldırıp ekle
      d.classList.remove("is-active");
      d.setAttribute("aria-pressed", String(i === slideIndex));
    });
    void dots[slideIndex].offsetWidth;
    dots[slideIndex].classList.add("is-active");
    caption.style.opacity = 0;
    setTimeout(() => { caption.textContent = slides[slideIndex].dataset.caption; caption.style.opacity = 1; }, 300);
  };
  const startSlides = () => {
    if (reduceMotion) return;
    clearInterval(slideTimer);
    slideTimer = setInterval(() => showSlide(slideIndex + 1), SLIDE_MS);
  };
  dots.forEach((d, i) => d.addEventListener("click", () => { showSlide(i); startSlides(); }));
  document.addEventListener("visibilitychange", () => (document.hidden ? clearInterval(slideTimer) : startSlides()));
  startSlides();

  /* ---------- Hero fare parallaksı (yumuşatılmış) ---------- */
  const hero = $(".hero");
  if (finePointer && !reduceMotion && hero) {
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      hero.style.setProperty("--px", cx.toFixed(4));
      hero.style.setProperty("--py", cy.toFixed(4));
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(loop) : null;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      kick();
    });
    hero.addEventListener("pointerleave", () => { tx = 0; ty = 0; kick(); });
  }

  /* ---------- 3D eğim (tilt) efekti ---------- */
  if (finePointer && !reduceMotion) {
    $$("[data-tilt]").forEach((el) => {
      const max = parseFloat(el.dataset.tiltMax) || 10;
      const glares = $$(".glare", el);
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.classList.add("is-tilting");
        el.style.setProperty("--ry", `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
        glares.forEach((g) => {
          g.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
          g.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
        });
      });
      el.addEventListener("pointerleave", () => {
        el.classList.remove("is-tilting");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ---------- Kaydırınca beliren öğeler ---------- */
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add("is-visible");
      obs.unobserve(el);
      // giriş bittikten sonra gecikmeyi kaldır (tilt anında tepki versin)
      setTimeout(() => el.classList.add("is-done"), 1300);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------- Sayaçlar ---------- */
  const fmt = (v, dec) => (dec ? v.toFixed(dec) : Math.round(v).toString());
  const countObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      obs.unobserve(el);
      const end = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimals || "0", 10);
      const suffix = el.dataset.suffix || "";
      if (reduceMotion) { el.textContent = fmt(end, dec) + suffix; return; }
      const dur = 1800;
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(end * eased, dec) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach((el) => countObserver.observe(el));

  /* ---------- "Neden biz" arka plan parallaksı ---------- */
  const whyBg = $(".why__bg");
  if (whyBg && !reduceMotion) {
    const why = $(".why");
    let ticking = false;
    const update = () => {
      const r = why.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom > 0 && r.top < vh) {
        const p = (r.top + r.height / 2 - vh / 2) / (vh + r.height); // -0.5 … 0.5
        whyBg.style.transform = `translate3d(0, ${(p * -22).toFixed(2)}%, 0)`;
      }
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---------- 3D döner karusel (Sivas turu) ---------- */
  const ring = $("#ring");
  const stage = $("#ringStage");
  if (ring && stage) {
    const items = $$(".ring__item", ring);
    const label = $("#ringLabel");
    const STEP = 360 / items.length;
    let index = 0;
    let angle = 0;
    let auto = null;

    const setRadius = () => {
      const w = items[0].offsetWidth;
      const radius = Math.round(w / 2 / Math.tan(Math.PI / items.length)) + 40;
      ring.style.setProperty("--radius", `${radius}px`);
    };

    const paint = () => {
      ring.style.setProperty("--angle", `${angle}deg`);
      items.forEach((it, i) => {
        // karttın izleyiciye göre açısı (0 = tam önde)
        let rel = ((i * STEP + angle) % 360 + 360) % 360;
        if (rel > 180) rel -= 360;
        const front = Math.abs(rel) < STEP / 2;
        it.style.opacity = String(Math.max(0.25, 1 - Math.abs(rel) / 200));
        it.style.filter = front ? "none" : "brightness(.55) saturate(.8)";
        it.setAttribute("aria-hidden", String(!front));
      });
      const current = ((index % items.length) + items.length) % items.length;
      label.textContent = $("h3", items[current]).textContent;
    };

    const go = (n) => { index = n; angle = -index * STEP; paint(); };
    const next = () => go(index + 1);
    const prev = () => go(index - 1);
    const stopAuto = () => { clearInterval(auto); auto = null; };
    const startAuto = () => { if (reduceMotion) return; stopAuto(); auto = setInterval(next, 4200); };

    $("#ringNext").addEventListener("click", () => { next(); startAuto(); });
    $("#ringPrev").addEventListener("click", () => { prev(); startAuto(); });

    // klavye
    stage.tabIndex = 0;
    stage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { next(); startAuto(); }
      if (e.key === "ArrowLeft") { prev(); startAuto(); }
    });

    // sürükleme / kaydırma
    let dragging = false, startX = 0, startAngle = 0, moved = 0;
    stage.addEventListener("pointerdown", (e) => {
      dragging = true; moved = 0; startX = e.clientX; startAngle = angle;
      stopAuto();
      ring.classList.add("is-dragging"); stage.classList.add("is-dragging");
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      moved = Math.abs(dx);
      angle = startAngle + dx * 0.35;
      ring.style.setProperty("--angle", `${angle}deg`);
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      ring.classList.remove("is-dragging"); stage.classList.remove("is-dragging");
      go(Math.round(-angle / STEP));
      startAuto();
    };
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);

    // fare üzerindeyken otomatik dönmeyi durdur
    stage.addEventListener("mouseenter", stopAuto);
    stage.addEventListener("mouseleave", () => { if (!dragging) startAuto(); });

    // sadece ekrandayken dönsün
    new IntersectionObserver(([en]) => (en.isIntersecting ? startAuto() : stopAuto()), { threshold: 0.3 }).observe(stage);

    window.addEventListener("resize", setRadius);
    setRadius();
    paint();
  }

  /* ---------- Rezervasyon formu → WhatsApp (+ Netlify Forms kaydı) ---------- */
  const form = $("#bookingForm");
  if (form) {
    const msg = $("#formMsg");
    const dateInput = $('[name="tarih"]', form);
    const pad = (n) => String(n).padStart(2, "0");
    const today = new Date();
    dateInput.min = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

    const showMsg = (text, ok = false) => {
      msg.textContent = text;
      msg.classList.toggle("is-ok", ok);
      msg.hidden = false;
    };

    $$("[required]", form).forEach((f) => f.addEventListener("input", () => f.classList.remove("is-invalid")));

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let firstBad = null;
      $$("[required]", form).forEach((f) => {
        let bad = !f.value.trim();
        if (f.name === "telefon" && !bad) bad = f.value.replace(/\D/g, "").length < 10;
        if (f.name === "tarih" && !bad) bad = f.value < dateInput.min;
        f.classList.toggle("is-invalid", bad);
        if (bad && !firstBad) firstBad = f;
      });
      if (firstBad) {
        showMsg("Lütfen işaretli alanları kontrol edin. Telefon numarası en az 10 haneli olmalı.");
        firstBad.focus();
        return;
      }

      const data = new FormData(form);
      const v = Object.fromEntries(data);
      const dateText = new Date(`${v.tarih}T00:00`).toLocaleDateString("tr-TR", {
        day: "numeric", month: "long", year: "numeric", weekday: "long",
      });

      const lines = [
        "Merhaba, rezervasyon yapmak istiyorum.",
        "",
        `*Ad Soyad:* ${v.ad.trim()}`,
        `*Telefon:* ${v.telefon.trim()}`,
        `*Hizmet:* ${v.hizmet}`,
        `*Nereden:* ${v.nereden.trim()}`,
        `*Nereye:* ${v.nereye.trim()}`,
        `*Tarih:* ${dateText}`,
        `*Saat:* ${v.saat}`,
      ];
      if (v.not && v.not.trim()) lines.push(`*Not:* ${v.not.trim()}`);

      // Netlify'da yayındaysa rezervasyon panelde de saklanır; başka yerde sessizce yok sayılır.
      try {
        fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(data).toString(),
          keepalive: true,
        }).catch(() => {});
      } catch (_) { /* yoksay */ }

      const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
      // Not: "noopener" ile window.open her zaman null döner; bu yüzden opener'ı elle kesiyoruz.
      const win = window.open(url, "_blank");
      if (win) win.opener = null;
      else window.location.href = url; // açılır pencere engellendiyse aynı sekmede aç

      showMsg("Teşekkürler! WhatsApp açıldı. Mesajı göndermeniz yeterli.", true);
    });
  }
})();
