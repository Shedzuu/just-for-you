/* Just for You — логика сцен. Чистый JS, без библиотек. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? Math.min(ms, 80) : ms));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const STORE_KEY = "just-for-you:answer";
  const PHOTOS = ["lavla-sakura", "lavla-interior", "lavla-lounge", "lavla-counter"];

  function anim(el, frames, opts) {
    const o = typeof opts === "number" ? { duration: opts } : { ...opts };
    o.duration = reduced ? Math.min(o.duration || 300, 120) : (o.duration || 300);
    if (o.fill === undefined) o.fill = "forwards";
    if (o.easing === undefined) o.easing = "cubic-bezier(.2,.8,.2,1)";
    const a = el.animate(frames, o);
    return a.finished.catch(() => {});
  }

  /* ---------- Конфигурация ---------- */
  const T = typeof TEXTS !== "undefined" ? TEXTS : {};
  const C = window.CONFIG || (typeof CONFIG !== "undefined" ? CONFIG : {});
  const MONTHS = ["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];
  const MONTHS_NOM = ["январь","февраль","март","апрель","май","июнь","июль","август","сентябрь","октябрь","ноябрь","декабрь"];
  const WD = ["воскресенье","понедельник","вторник","среда","четверг","пятница","суббота"];
  function parseDate(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((s || "").trim());
    if (!m) return null;
    const d = new Date(+m[1], +m[2] - 1, +m[3]);
    return isNaN(d) ? null : d;
  }
  const dateObj = parseDate(C.date);
  const hasDate = !!(C.date && C.date.trim());
  const dateText = dateObj ? `${dateObj.getDate()} ${MONTHS[dateObj.getMonth()]}, ${WD[dateObj.getDay()]}`
    : hasDate ? C.date.trim() : (T.datePlaceholder || "дату скажу совсем скоро");
  const genitive = (n) => /а$/.test(n) ? n.replace(/а$/, "ы") : n;

  function fillTexts() {
    const name = C.recipient || "Саяра";
    $("#envFor").textContent = "Для " + (T.recipientGenitive || genitive(name));
    $(".env-addr").textContent = name.replace(/а$/, "е");
    $("#greetText").textContent = name + ",";
    $("#signText").textContent = C.sender || "Куаныш";
    $("#ctName").textContent = name;
    $("#finalSee").textContent = `До встречи, ${name}!`;
    $("#stubNames").textContent = `${name} & ${C.sender || "Куаныш"}`;
    $$("[data-venue]").forEach((e) => (e.textContent = C.venue || "LAVLA Almaty"));
    $("#venueName").textContent = C.venue || "LAVLA Almaty";
    $$("[data-time]").forEach((e) => (e.textContent = C.time || "18:00–20:00"));
    $$("[data-company]").forEach((e) => (e.textContent = T.company || "ты и я"));
    $$("[data-date]").forEach((e) => { e.textContent = dateText; e.classList.toggle("is-placeholder", !hasDate); });
    const body = $("#letterBody");
    (T.letter || []).forEach((line) => {
      const p = document.createElement("p");
      line.split(" ").forEach((w, i, arr) => {
        const s = document.createElement("span");
        s.className = "word"; s.textContent = w + (i < arr.length - 1 ? " " : "");
        p.appendChild(s);
      });
      body.appendChild(p);
    });
  }

  /* ---------- Маскот ---------- */
  let buddyN = 0;
  function buddySVG() {
    const id = "bp" + (buddyN++);
    const petal = "M60 62C46 54 38 36 45 22C48 16 54 14 57 18L60 24L63 18C66 14 72 16 75 22C82 36 74 54 60 62Z";
    return `<svg viewBox="0 0 120 150" aria-hidden="true"><defs>
      <radialGradient id="${id}" cx="60" cy="62" r="48" gradientUnits="userSpaceOnUse"><stop offset=".2" stop-color="#E9A9BB"/><stop offset=".55" stop-color="#F6CDD8"/><stop offset="1" stop-color="#FDE9EE"/></radialGradient></defs>
      <g class="b-flip"><g class="b-all">
        <g class="leg-l"><path d="M53 98 L51 124" stroke="#B7778D" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="48" cy="126" rx="6" ry="3.4" fill="#B7778D"/></g>
        <g class="leg-r"><path d="M67 98 L69 124" stroke="#B7778D" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="72" cy="126" rx="6" ry="3.4" fill="#B7778D"/></g>
        <g class="arm-l"><path d="M34 74 Q22 80 14 90" stroke="#B7778D" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="13" cy="91" r="4" fill="#F4C4D1" stroke="#B7778D" stroke-width="1.6"/></g>
        <g class="arm-r"><path d="M86 74 Q98 80 106 90" stroke="#B7778D" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="107" cy="91" r="4" fill="#F4C4D1" stroke="#B7778D" stroke-width="1.6"/></g>
        <g fill="url(#${id})" stroke="#DCA9B8" stroke-width="1.2">${[0,72,144,216,288].map((a) => `<path d="${petal}" transform="rotate(${a} 60 62)"/>`).join("")}</g>
        <circle cx="60" cy="62" r="19" fill="#FFF7F4" stroke="#C8A678" stroke-width="1.2"/>
        <g class="eyes"><g class="pupils"><ellipse cx="53" cy="60" rx="3.3" ry="4.3" fill="#4A2833"/><ellipse cx="67" cy="60" rx="3.3" ry="4.3" fill="#4A2833"/><circle cx="54.2" cy="58.4" r="1.2" fill="#fff"/><circle cx="68.2" cy="58.4" r="1.2" fill="#fff"/></g></g>
        <ellipse cx="47" cy="67" rx="3.4" ry="2.1" fill="#F2A3B6" opacity=".75"/><ellipse cx="73" cy="67" rx="3.4" ry="2.1" fill="#F2A3B6" opacity=".75"/>
        <path class="m-smile" d="M56.5 67.5 Q60 71 63.5 67.5" stroke="#784354" stroke-width="1.7" fill="none" stroke-linecap="round"/>
        <ellipse class="m-o" cx="60" cy="69" rx="2.3" ry="2.9" fill="#784354"/>
        <path class="m-grin" d="M55.5 66.5 Q60 74 64.5 66.5Z" fill="#784354"/>
      </g></g></svg>`;
  }
  function initBuddies() {
    $$("[data-buddy]").forEach((el) => {
      el.innerHTML = buddySVG();
      el.style.setProperty("--bd", rnd(0, 3).toFixed(2) + "s");
      el.style.setProperty("--blink", rnd(3.8, 5.4).toFixed(2) + "s");
    });
  }
  const POSES = ["is-wave","is-point","is-point-down","is-up","is-surprised","is-happy","is-jump","is-walk","is-grab","is-sit","is-curious"];
  function pose(el, ...cls) { el.classList.remove(...POSES); el.classList.add(...cls); }
  function look(el, x, y) { el.style.setProperty("--lx", x + "px"); el.style.setProperty("--ly", y + "px"); }

  /* ---------- Лепестки ---------- */
  function initPetals() {
    const box = $("#petals");
    const n = reduced ? 0 : innerWidth < 500 ? 11 : 18;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("div");
      p.className = "petal";
      const s = rnd(10, 20);
      p.style.cssText = `--s:${s}px;--x:${rnd(-5, 100)}vw;--drift:${rnd(-18, 22)}vw;--dur:${rnd(11, 19)}s;--delay:${-rnd(0, 18)}s;--r:${rnd(0, 360)}deg;--o:${rnd(.55, .9)}`;
      p.appendChild(document.createElement("i"));
      box.appendChild(p);
    }
  }
  function burst(x, y, n = 18, spread = 160) {
    if (reduced) return;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("i");
      p.className = "burst-petal";
      document.body.appendChild(p);
      const a = rnd(0, Math.PI * 2), d = rnd(spread * .35, spread);
      const dx = Math.cos(a) * d, dy = Math.sin(a) * d * .7 - 30;
      const r = rnd(-360, 360), s = rnd(.6, 1.3);
      p.animate([
        { transform: `translate(${x}px,${y}px) scale(${s * .4}) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${x + dx * .7}px,${y + dy}px) scale(${s}) rotate(${r / 2}deg)`, opacity: 1, offset: .45 },
        { transform: `translate(${x + dx}px,${y + dy + 140}px) scale(${s}) rotate(${r}deg)`, opacity: 0 }
      ], { duration: rnd(1300, 2200), easing: "cubic-bezier(.2,.7,.4,1)" }).finished.then(() => p.remove());
    }
  }

  /* ---------- Сцены ---------- */
  const scenes = {};
  $$(".scene").forEach((s) => (scenes[s.id.slice(2)] = s));
  let current = "envelope";
  function show(name, focusSel) {
    if (scenes[current]) scenes[current].classList.remove("is-active");
    scenes[name].classList.add("is-active");
    scenes[name].scrollTop = 0;
    current = name;
    const f = focusSel && $(focusSel);
    if (f) f.focus({ preventScroll: true });
  }

  /* ---------- Сцена 1: открытие конверта ---------- */
  let opening = false;
  async function openEnvelope() {
    if (opening) return;
    opening = true;
    const env = $("#envelope"), flap = $("#envFlap"), letter = $("#envLetter"), ltB = $("#ltB");
    const peek = $("#buddyPeek"), stage = $("#envStage");
    env.classList.add("is-opening");
    anim($("#envHint"), [{ opacity: 1 }, { opacity: 0, transform: "translateY(8px)" }], 300);
    // помощник выскакивает и помогает
    peek.classList.add("is-helping");
    pose(peek, "is-up");
    anim(peek, [{ transform: getComputedStyle(peek).transform }, { transform: "translate(18%,-62%)" }], { duration: 450, easing: "cubic-bezier(.34,1.56,.64,1)" });
    // 1. печать раскрывается
    await anim($("#seal"), [{ transform: "translate(-50%,-50%) scale(1)" }, { transform: "translate(-50%,-50%) scale(.9)" }, { transform: "translate(-50%,-50%) scale(1.04)" }], 380);
    anim($(".seal-l"), [{ transform: "none", opacity: 1 }, { transform: "translate(-30%,60%) rotate(-38deg)", opacity: 0 }], { duration: 750, easing: "cubic-bezier(.5,0,.8,.6)" });
    await anim($(".seal-r"), [{ transform: "none", opacity: 1 }, { transform: "translate(34%,70%) rotate(42deg)", opacity: 0 }], { duration: 750, easing: "cubic-bezier(.5,0,.8,.6)" });
    // 2. клапан поднимается
    const fl = anim(flap, [{ transform: "perspective(900px) rotateX(0deg)" }, { transform: "perspective(900px) rotateX(180deg)" }], { duration: 800, easing: "cubic-bezier(.45,.05,.35,1)" });
    await wait(400); flap.style.zIndex = 0; await fl;
    // 3. письмо выдвигается
    look(peek, 0, -2);
    const envH = env.offsetHeight;
    await anim(letter, [{ transform: "translateY(0)" }, { transform: `translateY(${-envH * .74}px)` }], { duration: 900, easing: "cubic-bezier(.3,.1,.25,1)" });
    letter.style.zIndex = 5;
    pose(peek, "is-happy");
    await anim(letter, [{ transform: `translateY(${-envH * .74}px)` }, { transform: `translateY(${-envH * .1}px) scale(1.04)` }], { duration: 650, easing: "cubic-bezier(.3,.1,.25,1)" });
    // 4. письмо раскрывается
    await anim(ltB, [{ transform: "perspective(900px) rotateX(-180deg)" }, { transform: "perspective(900px) rotateX(0deg)" }], { duration: 850, easing: "cubic-bezier(.4,.1,.2,1)" });
    // 5. камера приближается к письму
    const sheet = $("#sheet");
    const lr = letter.getBoundingClientRect(), br = ltB.getBoundingClientRect();
    const full = { left: lr.left, top: br.top, width: lr.width, height: lr.bottom - br.top };
    const sr = sheet.getBoundingClientRect();
    const k = sr.width / full.width;
    const cx = full.left + full.width / 2, cy = full.top + full.height / 2;
    const tx = sr.left + sr.width / 2 - cx, ty = sr.top + sr.height / 2 - cy;
    const st = stage.getBoundingClientRect();
    stage.style.transformOrigin = `${cx - st.left}px ${cy - st.top}px`;
    $$(".env-back,.env-front,.env-flap,.env-head,#buddyPeek").forEach((e) => anim(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, delay: 350 }));
    await anim(stage, [{ transform: "none" }, { transform: `translate(${tx}px,${ty}px) scale(${k})` }], { duration: 1100, easing: "cubic-bezier(.6,0,.2,1)" });
    // 6. бесшовный переход: бумага на бумагу
    // Текст письма уже скрыт в CSS (clip-path у .ink, opacity у .word и #letterCta),
    // чтобы не вспыхнуть целиком до анимации набора.
    show("letter", "#letterGreet");
    anim(sheet, [{ opacity: 0, transform: `scale(${(full.height * k) / sr.height > 0 ? 1 : 1})` }, { opacity: 1, transform: "none" }], 350);
    await anim(stage, [{ opacity: 1 }, { opacity: 0 }], 350);
    scenes.envelope.style.display = "none";
    writeLetter();
  }

  /* ---------- Сцена 2: письмо ---------- */
  async function writeLetter() {
    const kids = $$("#sheet > *");
    kids.forEach((e) => { if (!e.matches(".sheet-greet,.sheet-sign,.sheet-body")) anim(e, [{ opacity: 0 }, { opacity: 1 }], 600); });
    const greet = $("#greetText"), sign = $("#signText");
    await anim(greet, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 900, easing: "ease-out" });
    const words = $$(".sheet-body .word");
    for (let i = 0; i < words.length; i++) {
      anim(words[i], [{ opacity: 0, transform: "translateY(6px)", filter: "blur(3px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], { duration: 500 });
      await wait(/[.,?!]$/.test(words[i].textContent.trim()) ? 260 : 70);
    }
    await wait(250);
    await anim(sign, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 1000, easing: "ease-out" });
    const cta = $("#letterCta");
    await anim(cta, [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], 500);
    const b = $("#buddyLetter");
    pose(b, "is-point", "is-curious"); look(b, 2, 1);
    preloadPhotos();
  }
  async function toAlbum() {
    const sheet = $("#sheet");
    pose($("#buddyLetter"), "is-wave");
    anim($("#letterCta"), [{ opacity: 1 }, { opacity: 0, transform: "translateY(20px)" }], 400);
    await anim(sheet, [{ transform: "none" }, { transform: "translate(-38vw,-70vh) rotate(-14deg) scale(.7)", opacity: .2 }], { duration: 800, easing: "cubic-bezier(.6,0,.4,1)" });
    show("album", "#venueName");
    enterAlbum();
  }

  /* ---------- Сцена 3: фотоальбом ---------- */
  const TILT = [-3.5, 2.8, -1.6, 3.6, -2.4];
  let top = 0, cards = [];
  function preloadPhotos() { PHOTOS.forEach((n) => { const i = new Image(); i.src = `assets/images/${n}.webp?v=1796502883`; }); }
  function buildDeck() {
    const deck = $("#deck"), dots = $("#dots");
    PHOTOS.forEach((n, i) => {
      const f = document.createElement("figure");
      f.className = "polaroid";
      f.style.setProperty("--tape", rnd(-6, 6).toFixed(1) + "deg");
      const cap = (T.photoCaptions || {})[n] || "";
      f.innerHTML = `<img src="assets/images/${n}.webp?v=1796502883" alt="LAVLA Almaty: ${cap}" width="900" height="900" decoding="async" draggable="false"><figcaption>${cap}</figcaption>`;
      deck.appendChild(f); cards.push(f);
      dots.appendChild(document.createElement("i"));
    });
    layoutDeck();
    initSwipe(deck);
  }
  function layoutDeck(skip) {
    const n = cards.length;
    cards.forEach((c, i) => {
      if (c === skip) return;
      const d = (i - top + n) % n;
      c.style.zIndex = n - d;
      c.style.transform = `translate(${d * 5}px,${d * 4}px) rotate(${TILT[i] * (d ? 1.5 : 1)}deg) scale(${1 - d * .035})`;
      c.style.opacity = d > 3 ? 0 : 1;
      c.setAttribute("aria-hidden", d ? "true" : "false");
    });
    $$("#dots i").forEach((d, i) => d.classList.toggle("on", i === top));
  }
  async function step(dir) {
    const n = cards.length;
    if (dir > 0) {
      const c = cards[top];
      c.classList.remove("is-dragging");
      c.style.transform = `translate(-120%,-20px) rotate(-18deg)`;
      top = (top + 1) % n;
      layoutDeck(c);
      await wait(320);
      c.style.zIndex = 0;
      layoutDeck();
    } else {
      top = (top - 1 + n) % n;
      const c = cards[top];
      c.style.transition = "none";
      c.style.transform = "translate(120%,-20px) rotate(18deg)";
      c.style.zIndex = n + 1;
      c.offsetWidth; c.style.transition = "";
      layoutDeck();
    }
  }
  function initSwipe(deck) {
    let st = null;
    deck.addEventListener("pointerdown", (e) => {
      const c = cards[top];
      if (!c.contains(e.target)) return;
      st = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId, moved: false };
      c.classList.add("is-dragging");
      deck.setPointerCapture(e.pointerId);
    });
    deck.addEventListener("pointermove", (e) => {
      if (!st || e.pointerId !== st.id) return;
      const dx = e.clientX - st.x, dy = e.clientY - st.y;
      if (Math.abs(dx) > 6) st.moved = true;
      cards[top].style.transform = `translate(${dx}px,${dy * .15}px) rotate(${TILT[top] + dx * .06}deg)`;
    });
    const end = (e) => {
      if (!st || e.pointerId !== st.id) return;
      const dx = e.clientX - st.x, dt = performance.now() - st.t;
      const c = cards[top];
      c.classList.remove("is-dragging");
      const fast = Math.abs(dx) / dt > .5 && Math.abs(dx) > 30;
      if (!st.moved && dt < 500 && e.type === "pointerup") { layoutDeck(); openLightbox(top); }
      else if (Math.abs(dx) > 70 || fast) step(dx < 0 ? 1 : -1);
      else layoutDeck();
      st = null;
      $("#swipeHint").style.opacity = 0;
    };
    deck.addEventListener("pointerup", end);
    deck.addEventListener("pointercancel", end);
    deck.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(top); }
    });
    $("#nextPhoto").addEventListener("click", () => step(1));
    $("#prevPhoto").addEventListener("click", () => step(-1));
  }
  let lbOpener = null;
  function openLightbox(i) {
    lbOpener = document.activeElement;
    const lb = $("#lightbox"), fig = $("#lightboxFig");
    fig.innerHTML = cards[i].innerHTML;
    lb.hidden = false;
    anim(fig, [{ transform: "scale(.6) rotate(-6deg)", opacity: 0 }, { transform: "rotate(-1.5deg)", opacity: 1 }], { duration: 450, easing: "cubic-bezier(.34,1.4,.64,1)" });
    $("#lightboxClose").focus();
  }
  function closeLightbox() { $("#lightbox").hidden = true; if (lbOpener) lbOpener.focus(); }
  async function enterAlbum() {
    const head = $("#albumHead");
    anim(head, [{ opacity: 0, transform: "translateY(-12px)" }, { opacity: 1, transform: "none" }], 600);
    const n = cards.length;
    cards.forEach((c) => (c.style.opacity = 0));
    for (let k = n - 1; k >= 0; k--) {
      const i = (top + k) % n, c = cards[i];
      const final = c.style.transform;
      c.style.opacity = k > 3 ? 0 : 1;
      anim(c, [{ transform: `translate(${rnd(-60, 60)}px,-90px) rotate(${rnd(-25, 25)}deg) scale(1.15)`, opacity: 0 }, { transform: final, opacity: k > 3 ? 0 : 1 }], { duration: 650, easing: "cubic-bezier(.2,.9,.3,1.15)", fill: "none" });
      await wait(140);
    }
    ["#deckNav", "#swipeHint", "#toTicket"].forEach((s, i) => anim($(s), [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: 300 + i * 120 }));
    const b = $("#buddyAlbum");
    anim(b, [{ transform: "translateY(40px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 600, delay: 700, easing: "cubic-bezier(.34,1.56,.64,1)" });
    pose(b, "is-wave"); setTimeout(() => pose(b, "is-point"), 2400);
  }
  async function toTicket() {
    anim($("#albumHead"), [{ opacity: 1 }, { opacity: 0, transform: "translateY(-30px)" }], 450);
    $$("#deckNav,#swipeHint,#toTicket,#buddyAlbum").forEach((e) => anim(e, [{ opacity: 1 }, { opacity: 0 }], 300));
    await anim($("#albumTable"), [{ transform: "none", opacity: 1 }, { transform: "translateY(-40px) scale(.85) rotate(-4deg)", opacity: 0 }], { duration: 600, easing: "cubic-bezier(.6,0,.4,1)" });
    show("ticket", "#planTitle");
    anim($("#planTitle"), [{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "none" }], 500);
    await anim($("#ticketWrap"), [{ transform: "translateY(70vh) rotate(8deg)" }, { transform: "translateY(-10px) rotate(-1deg)", offset: .8 }, { transform: "none" }], { duration: 950, easing: "cubic-bezier(.2,.8,.3,1)" });
    $$(".plan li").forEach((li, i) => anim(li, [{ opacity: 0, transform: "translateX(-10px)" }, { opacity: 1, transform: "none" }], { duration: 450, delay: i * 120, fill: "both" }));
    anim($("#toConfirm"), [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 600, fill: "both" });
    const b = $("#buddyTicket");
    pose(b, "is-sit", "is-point-down");
    anim(b, [{ opacity: 0, transform: "translateY(-30px)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: 500, fill: "both", easing: "cubic-bezier(.34,1.56,.64,1)" });
  }
  async function toConfirm() {
    const stub = $("#stub");
    pose($("#buddyTicket"), "is-surprised");
    await anim(stub, [{ transform: "none" }, { transform: "rotate(4deg) translateY(4px)" }, { transform: "rotate(-2deg) translateY(2px)" }, { transform: "rotate(9deg) translateY(8px)" }], { duration: 420 });
    anim(stub, [{ transform: "rotate(9deg) translateY(8px)" }, { transform: "rotate(48deg) translate(80px,90vh)", opacity: .6 }], { duration: 900, easing: "cubic-bezier(.5,0,.9,.5)" });
    anim($("#toConfirm"), [{ opacity: 1 }, { opacity: 0 }], 250);
    anim($("#planTitle"), [{ opacity: 1 }, { opacity: 0 }], 300);
    await anim($("#ticketWrap"), [{ transform: "none" }, { transform: "translateY(-110vh) rotate(-10deg)" }], { duration: 750, delay: 200, easing: "cubic-bezier(.6,0,.4,1)" });
    show("confirm", "#confirmTitle");
    enterConfirm();
  }

  /* ---------- Сцена 5: шуточное подтверждение ---------- */
  const yes = $("#btnYes"), no = $("#btnNo"), later = $("#btnLater"), actor = $("#actor"), bubble = $("#bubble");
  const G = { no: 0, later: 0, streak: 0, egg: false, busy: false, lastJoke: 0, flees: 0, sending: false, sitting: false };
  const ALT = ["Календарь против.", "Этот день уже особенный.", "А я ведь так старался!", "Попытка изменить планы не удалась.", "Саяра, не усложняй мне работу!"];
  const spring = CSS.supports && CSS.supports("animation-timing-function", "linear(0, 1)")
    ? "linear(0, 0.21 6%, 0.64 13%, 1.05 21%, 1.2 26%, 1.24 30%, 1.2 34%, 1.03 44%, 0.96 51%, 0.95 56%, 1 70%, 1.01 80%, 1)"
    : "cubic-bezier(.34,1.56,.64,1)";
  function insets() {
    const cs = getComputedStyle($("#safeProbe"));
    return { t: parseFloat(cs.paddingTop) || 0, r: parseFloat(cs.paddingRight) || 0, b: parseFloat(cs.paddingBottom) || 0, l: parseFloat(cs.paddingLeft) || 0 };
  }
  const inflate = (r, p) => ({ left: r.left - p, top: r.top - p, right: r.right + p, bottom: r.bottom + p });
  const overlap = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  function getT(el) { return { x: el._tx || 0, y: el._ty || 0 }; }
  function natural(el) { const r = el.getBoundingClientRect(), t = getT(el); return { left: r.left - t.x, top: r.top - t.y, width: r.width, height: r.height }; }
  function freeSpot(btn, prefer) {
    const ins = insets(), m = 12, W = innerWidth, H = innerHeight;
    const r = btn.getBoundingClientRect(), w = r.width, h = r.height;
    const other = btn === no ? later : no;
    const forbid = [$("#confirmTitle"), yes, $("#seriousLink"), other, $("#sendStatus")].map((e) => inflate(e.getBoundingClientRect(), 14));
    forbid.push(inflate(actor.getBoundingClientRect(), 4));
    let best = null, bestScore = -1;
    for (let i = 0; i < 60; i++) {
      const x = rnd(ins.l + m, W - ins.r - m - w), y = rnd(ins.t + m, H - ins.b - m - h);
      const c = { left: x, top: y, right: x + w, bottom: y + h };
      if (forbid.some((f) => overlap(c, f))) continue;
      const dist = Math.hypot(x - r.left, y - r.top);
      if (dist < 80) continue;
      let score = Math.min(dist, 260) + rnd(0, 80);
      if (prefer === "corner") score += (y > H * .6 ? 200 : 0) + (x < W * .2 || x > W * .6 ? 100 : 0);
      if (score > bestScore) { bestScore = score; best = { x, y }; }
    }
    if (!best) { const n = natural(btn); best = { x: n.left, y: n.top }; }
    return best;
  }
  async function moveBtn(btn, p, opts = {}) {
    const n = natural(btn), from = getT(btn);
    const to = { x: Math.round(p.x - n.left), y: Math.round(p.y - n.top) };
    btn._tx = to.x; btn._ty = to.y;
    const mid = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - (opts.hop ?? 40) };
    const frames = opts.run
      ? [0, .2, .4, .6, .8, 1].map((t, i) => ({ translate: `${from.x + (to.x - from.x) * t}px ${from.y + (to.y - from.y) * t - (i % 2 ? 6 : 0)}px` }))
      : [{ translate: `${from.x}px ${from.y}px` }, { translate: `${mid.x}px ${mid.y}px`, offset: .45 }, { translate: `${to.x}px ${to.y}px` }];
    const a = btn.animate(frames, { duration: reduced ? 120 : (opts.dur || 620), easing: opts.run ? "linear" : spring, fill: "forwards" });
    await a.finished.catch(() => {});
    btn.style.translate = `${to.x}px ${to.y}px`;
    a.cancel();
  }
  function resetBtn(btn) { btn._tx = 0; btn._ty = 0; btn.style.translate = ""; btn.getAnimations().forEach((a) => a.cancel()); btn.classList.remove("is-broken", "has-legs", "is-flipped"); btn.style.opacity = ""; }
  let bubbleT = 0;
  function say(text, near, ms = 1900) {
    const ins = insets();
    bubble.textContent = text;
    $("#srSay").textContent = text;
    const r = (near || actor).getBoundingClientRect();
    bubble.classList.remove("on");
    const bw = Math.min(220, bubble.offsetWidth || 180), bh = bubble.offsetHeight || 44;
    let x = r.left + r.width / 2 - bw / 2, y = r.top - bh - 12;
    if (y < ins.t + 8) y = r.bottom + 12;
    x = Math.max(ins.l + 8, Math.min(innerWidth - ins.r - bw - 8, x));
    bubble.style.left = x + "px"; bubble.style.top = y + "px";
    requestAnimationFrame(() => bubble.classList.add("on"));
    clearTimeout(bubbleT);
    bubbleT = setTimeout(() => bubble.classList.remove("on"), ms);
  }
  // Маскот-актёр: позиционирование в координатах экрана
  function actorSize() { const r = actor.getBoundingClientRect(); return { w: r.width, h: r.height }; }
  function placeActor(x, y, instant) {
    const ins = insets(), s = actorSize();
    x = Math.max(ins.l + 2, Math.min(innerWidth - ins.r - s.w - 2, x));
    y = Math.max(ins.t + 2, Math.min(innerHeight - ins.b - s.h - 2, y));
    if (instant) { actor.classList.add("no-trans"); actor.offsetWidth; }
    actor.style.translate = `${x}px ${y}px`;
    actor._x = x; actor._y = y;
    if (instant) { actor.offsetWidth; actor.classList.remove("no-trans"); }
    return reduced || instant ? Promise.resolve() : wait(820);
  }
  function homeSpot() { const r = yes.getBoundingClientRect(), s = actorSize(); return { x: r.right - s.w * .55, y: r.top - s.h + 8 }; }
  async function goHome(instant) {
    const h = homeSpot();
    actor.classList.add("is-left");
    if (!instant) pose(actor, "is-walk");
    await placeActor(h.x, h.y, instant);
    pose(actor, ...(G.sitting ? ["is-sit"] : ["is-point-down"]));
  }
  async function walkTo(x, y) {
    actor.classList.toggle("is-left", x < (actor._x || 0));
    pose(actor, "is-walk");
    await placeActor(x, y);
  }
  async function enterConfirm() {
    $$(".ct-line").forEach((l, i) => anim(l, [{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }], { duration: 700, delay: i * 180, fill: "both" }));
    [yes, later, no, $("#seriousLink")].forEach((b, i) => anim(b, [{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: b === yes ? "scale(var(--grow))" : "none" }], { duration: 550, delay: 500 + i * 120, easing: "cubic-bezier(.34,1.56,.64,1)", fill: "backwards" }));
    await wait(700);
    const h = homeSpot();
    actor.classList.add("is-left");
    placeActor(h.x, h.y - 60, true);
    anim(actor, [{ opacity: 0 }, { opacity: 1 }], 300);
    await goHome();
    setInterval(() => { if (!G.busy && !G.sitting && current === "confirm") { pose(actor, "is-point-down", "is-curious"); setTimeout(() => !G.busy && !G.sitting && pose(actor, "is-point-down"), 900); } }, 5200);
  }
  function jokeTouched() {
    G.lastJoke = performance.now();
    G.streak++;
    const g = Math.min(1.16, 1 + (G.no + G.later) * .03);
    yes.style.setProperty("--grow", g.toFixed(2));
    if (G.streak >= 6 && !G.egg) { G.egg = true; setTimeout(easterEgg, 1500); }
  }
  async function onNo(fromHover) {
    if (G.busy || G.sending) return;
    G.busy = true;
    if (!fromHover) { G.no++; jokeTouched(); }
    const lvl = fromHover ? 1 : G.no;
    try {
      if (lvl === 1) {
        await moveBtn(no, freeSpot(no));
        if (!fromHover) say("Промахнулась!", no);
      } else if (lvl === 2) {
        no.style.transform = "scale(.82) rotate(-10deg)";
        pose(actor, "is-surprised");
        await moveBtn(no, freeSpot(no), { hop: 60 });
        const r = no.getBoundingClientRect();
        look(actor, r.left < (actor._x || 0) ? -2.5 : 2.5, 1.5);
        say("Хитрая какая!", no);
        await wait(1200); look(actor, 0, 0); pose(actor, "is-point-down");
      } else if (lvl === 3) {
        no.style.transform = "";
        const r = no.getBoundingClientRect(), s = actorSize();
        const leftSide = r.left > s.w + 10;
        await walkTo(leftSide ? r.left - s.w * .8 : r.right - s.w * .2, r.bottom - s.h + 6);
        actor.classList.toggle("is-left", !leftSide);
        pose(actor, "is-grab");
        await anim(no, [{ transform: "rotate(0)" }, { transform: "rotate(-4deg) translateX(-2px)" }, { transform: "rotate(4deg) translateX(2px)" }, { transform: "rotate(-3deg)" }, { transform: "rotate(3deg)" }, { transform: "rotate(0)" }], { duration: 800, iterations: 1, fill: "none" });
        const spot = freeSpot(no, "corner");
        const dx = spot.x - r.left, dy = spot.y - r.top;
        no.classList.add("is-broken");
        await Promise.all([moveBtn(no, spot, { hop: 10, dur: 900 }), placeActor((actor._x || 0) + dx, (actor._y || 0) + dy)]);
        say("Кажется, эта кнопка сломалась", no, 2400);
        await wait(600);
        await goHome();
      } else {
        const kind = (lvl - 4) % 4;
        if (kind === 0) { // облако лепестков
          const r = no.getBoundingClientRect();
          burst(r.left + r.width / 2, r.top + r.height / 2, 22, 90);
          await anim(no, [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.2)" }], { duration: 300, fill: "forwards" });
          const p = freeSpot(no);
          await moveBtn(no, p, { dur: 10, hop: 0 });
          await wait(500);
          await anim(no, [{ opacity: 0, transform: "scale(.2)" }, { opacity: 1, transform: "scale(1)" }], { duration: 450, easing: spring, fill: "none" });
          no.getAnimations().forEach((a) => a.cancel());
          say("Спряталась в лепестках", no);
        } else if (kind === 1) { // ножки и убегает
          no.classList.remove("is-broken");
          no.classList.add("has-legs");
          await wait(250);
          await moveBtn(no, freeSpot(no), { run: true, dur: 1300 });
          say("Убежала!", no);
          await wait(400);
          no.classList.remove("has-legs");
        } else if (kind === 2) { // табличка с сердечком
          const r = no.getBoundingClientRect(), s = actorSize();
          await walkTo(r.left - s.w * .7, r.bottom - s.h + 6);
          actor.classList.remove("is-left");
          pose(actor, "is-up");
          const hs = $("#heartSign");
          hs.style.left = (r.left + r.width / 2 - 55) + "px"; hs.style.top = (r.top + r.height / 2 - 20) + "px"; hs.style.width = "110px";
          hs.classList.add("on"); no.style.visibility = "hidden";
          await wait(2200);
          hs.classList.remove("on"); no.style.visibility = "";
          await goHome();
        } else { // переворот «Ой!»
          no.classList.add("is-flipped");
          say("Ой!", no, 1200);
          await wait(1300);
          no.classList.remove("is-flipped");
          await wait(300);
          await moveBtn(no, freeSpot(no));
        }
      }
    } finally { G.busy = false; }
  }
  let calDate = dateObj || new Date();
  function setCal(d, text) {
    $("#calMonth").textContent = MONTHS_NOM[d.getMonth()];
    const day = $("#calDay");
    day.textContent = text || d.getDate();
    day.classList.toggle("is-text", !!text);
    $("#calWd").textContent = text ? "" : WD[d.getDay()];
  }
  async function flipCal(d, text) {
    const page = $("#calPage");
    await anim(page, [{ transform: "rotateX(0)" }, { transform: "rotateX(-90deg)" }], { duration: 70, fill: "forwards", easing: "ease-in" });
    setCal(d, text);
    await anim(page, [{ transform: "rotateX(90deg)" }, { transform: "rotateX(0)" }], { duration: 70, fill: "forwards", easing: "ease-out" });
  }
  async function onLater() {
    if (G.busy || G.sending) return;
    G.busy = true; G.later++; jokeTouched();
    try {
      const cal = $("#calendar"), ins = insets();
      const lr = later.getBoundingClientRect(), yr = yes.getBoundingClientRect();
      const cw = 150, chh = 150;
      let x = Math.max(ins.l + 10, Math.min(innerWidth - ins.r - cw - 10, lr.left + lr.width / 2 - cw / 2));
      let y = lr.bottom + 14;
      if (y + chh > innerHeight - ins.b - 10) y = Math.max(yr.bottom + 10, lr.top - chh - 10);
      cal.style.left = x + "px"; cal.style.top = y + "px";
      cal.classList.remove("stamped");
      setCal(calDate, dateObj ? null : (G.later === 1 ? null : "наш день"));
      cal.classList.add("on");
      const r = cal.getBoundingClientRect(), s = actorSize();
      actor.classList.toggle("is-left", r.left + r.width / 2 < (actor._x || 0) + s.w / 2);
      pose(actor, "is-point");
      if (G.later === 1) {
        const base = dateObj || new Date();
        for (const off of [1, 2, 3, 5, 8, 6, 3, 1, -2, -1]) { const d = new Date(base); d.setDate(d.getDate() + off); await flipCal(d); }
        await flipCal(base, dateObj ? null : "наш день");
        say("Кажется, у судьбы другие планы", cal, 2400);
      } else {
        await wait(350);
        cal.classList.add("stamped");
        pose(actor, "is-happy");
        say(G.later === 2 ? "Забронировано судьбой" : ALT[(G.later - 3) % ALT.length], cal, 2200);
      }
      await wait(2300);
      cal.classList.remove("on");
      pose(actor, G.sitting ? "is-sit" : "is-point-down");
      actor.classList.add("is-left");
    } finally { G.busy = false; }
  }
  async function easterEgg() {
    if (current !== "confirm") return;
    while (G.busy) await wait(200);
    G.busy = true;
    try {
      const r = yes.getBoundingClientRect(), s = actorSize();
      G.sitting = true;
      await walkTo(r.left - s.w * .1, r.top - s.h + 16);
      actor.classList.remove("is-left");
      pose(actor, "is-up");
      const sign = $("#eggSign"), ins = insets();
      const sx = Math.max(ins.l + 10, Math.min(innerWidth - ins.r - 220, (actor._x || 0) + s.w / 2 - 105));
      sign.style.left = sx + "px";
      sign.style.top = Math.max(ins.t + 10, (actor._y || 0) - 120) + "px";
      sign.classList.add("on");
      $("#srSay").textContent = sign.textContent;
      await wait(3800);
      sign.classList.remove("on");
      pose(actor, "is-sit");
    } finally { G.busy = false; }
  }
  // На компьютере «Не пойду» убегает от курсора (пару раз), потом сдаётся
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || current !== "confirm" || G.busy || G.flees >= 2 || G.sending) return;
    const r = no.getBoundingClientRect();
    if (Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) < Math.max(r.width, r.height) * .6 + 30) { G.flees++; onNo(true); }
  });
  no.addEventListener("click", () => onNo(false));
  later.addEventListener("click", onLater);
  let yesDown = false;
  yes.addEventListener("pointerdown", () => (yesDown = true));
  yes.addEventListener("click", (e) => {
    const real = e.detail === 0 || yesDown;  // клавиатура или настоящее касание этой кнопки
    yesDown = false;
    if (!real) return;
    if (performance.now() - G.lastJoke < 450) return; // защита от случайного касания при движении кнопок
    accept();
  });
  addEventListener("resize", () => {
    if (current !== "confirm") return;
    [no, later].forEach(resetBtn);
    no.style.transform = "";
    G.sitting = G.sitting && true;
    goHome(true);
  });

  /* ---------- Отправка через FormSubmit ---------- */
  class SendError extends Error { constructor(kind, msg) { super(msg || kind); this.kind = kind; } }
  async function send(answer, extra = {}) {
    const email = (C.formEmail || "").trim();
    if (!email) throw new SendError("not-configured");
    const payload = {
      invitation: "First date", name: C.recipient || "Саяра", answer,
      venue: C.venue || "LAVLA Almaty", date: hasDate ? C.date.trim() : "", time: C.time || "18:00–20:00",
      preferred_date: extra.preferred_date || "", preferred_time: extra.preferred_time || "", message: extra.message || "",
      submitted_at: new Date().toISOString(),
      _subject: "Just for You: ответ Саяры",
      _template: "table",
      _captcha: "false"
    };
    const ctrl = new AbortController();
    const to = setTimeout(() => ctrl.abort(), 15000);
    let res;
    try {
      res = await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(email), {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload), referrerPolicy: "unsafe-url", signal: ctrl.signal
      });
    } catch (e) { throw new SendError("network"); } finally { clearTimeout(to); }
    let data = {};
    try { data = await res.json(); } catch (e) { /* пустой ответ */ }
    if (!res.ok || (data.success !== "true" && data.success !== true)) {
      throw new SendError("server", data.message || data.error || "");
    }
    return data;
  }
  function errText(e) {
    if (e.kind === "not-configured") return "Форма ответа ещё не подключена, поэтому ответ не отправился. Напиши Куанышу напрямую, а он скоро всё починит ♡";
    if (e.kind === "network") return "Не получилось отправить: похоже, пропал интернет. Проверь связь и нажми ещё раз.";
    return "Сервис ответов сейчас не принял сообщение" + (e.message && e.message !== "server" ? ` (${e.message})` : "") + ". Попробуй ещё раз чуть позже.";
  }
  const saved = () => { try { return JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { return null; } };
  const save = (v) => { try { localStorage.setItem(STORE_KEY, JSON.stringify(v)); } catch (e) { /* приватный режим */ } };

  async function accept() {
    if (G.sending) return;
    const prev = saved();
    if (prev && prev.answer === "accepted") return finale(false);
    G.sending = true;
    const status = $("#sendStatus");
    status.classList.remove("is-error"); status.textContent = "";
    yes.disabled = true; yes.setAttribute("aria-busy", "true");
    $("#yesLabel").textContent = "Отправляю…";
    [no, later].forEach((b) => (b.disabled = true));
    try {
      await send("accepted");
      save({ answer: "accepted", at: new Date().toISOString() });
      finale(false);
    } catch (e) {
      status.classList.add("is-error");
      status.textContent = errText(e);
      $("#yesLabel").textContent = "Попробовать ещё раз ♡";
      pose(actor, "is-surprised"); setTimeout(() => pose(actor, G.sitting ? "is-sit" : "is-point-down"), 1500);
    } finally {
      G.sending = false;
      yes.disabled = false; yes.removeAttribute("aria-busy");
      [no, later].forEach((b) => (b.disabled = false));
    }
  }

  /* ---------- Финал ---------- */
  async function finale(restore) {
    const growTpl = $("#growArt").innerHTML;
    $$(".grow").forEach((s) => (s.innerHTML = growTpl));
    if (!restore) {
      $("#confirmWrap").classList.add("is-quiet");
      bubble.classList.remove("on");
      anim(actor, [{ opacity: 1 }, { opacity: 0 }], 500);
      await wait(800);
    }
    show("finale");
    scenes.confirm.classList.remove("is-active");
    await wait(60);
    $$(".grow").forEach((s) => s.classList.add("is-grown"));
    const bf = $("#buddyFinale");
    await wait(restore ? 600 : 1500);
    burst(innerWidth / 2, innerHeight * .75, 30, 260);
    anim(bf, [{ opacity: 0, transform: "translateY(30px)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: "cubic-bezier(.34,1.56,.64,1)" });
    pose(bf, "is-happy", "is-jump");
    await wait(restore ? 100 : 500);
    const card = $("#finalCard");
    await anim(card, [{ opacity: 0, transform: "translateY(40px) rotate(3deg) scaleY(.9)" }, { opacity: 1, transform: "none" }], { duration: 900, easing: "cubic-bezier(.2,.9,.3,1.1)" });
    $("#finalTitle").focus({ preventScroll: true });
    anim($("#finaleActions"), [{ opacity: 0 }, { opacity: 1 }], 600);
    setTimeout(() => pose(bf, "is-happy"), 4200);
  }
  function noted(restore, answer) {
    if (answer === "declined") $("#notedText").textContent = "Я всё получил. Спасибо, что сказала честно.";
    show("noted", "#notedTitle");
    pose($("#buddyNoted"), "is-wave");
    setTimeout(() => pose($("#buddyNoted")), 2400);
  }

  /* ---------- Серьёзная форма ---------- */
  const modal = $("#serious"), form = $("#seriousForm");
  let modalOpener = null, seriousSending = false;
  function openModal(m) { modalOpener = document.activeElement; m.hidden = false; const t = m.querySelector("[tabindex='-1'], .btn"); if (t) t.focus(); }
  function closeModal(m) { m.hidden = true; if (modalOpener) modalOpener.focus(); }
  $("#seriousLink").addEventListener("click", () => openModal(modal));
  $$("[data-close]").forEach((b) => b.addEventListener("click", () => closeModal(b.closest(".modal"))));
  form.addEventListener("change", () => { $("#whenFields").hidden = form.answer.value !== "reschedule"; });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (seriousSending) return;
    seriousSending = true;
    const btn = $("#seriousSubmit"), st = $("#seriousStatus");
    btn.disabled = true; btn.textContent = "Отправляю…"; st.classList.remove("is-error"); st.textContent = "";
    const answer = form.answer.value;
    try {
      await send(answer, answer === "reschedule"
        ? { preferred_date: form.preferred_date.value, preferred_time: form.preferred_time.value, message: form.message.value.trim() }
        : { message: form.message.value.trim() });
      save({ answer, at: new Date().toISOString() });
      modal.hidden = true;
      noted(false, answer);
    } catch (err) {
      st.classList.add("is-error"); st.textContent = errText(err);
      btn.textContent = "Отправить ещё раз";
    } finally { seriousSending = false; btn.disabled = false; if (btn.textContent === "Отправляю…") btn.textContent = "Отправить"; }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!$("#lightbox").hidden) closeLightbox();
    $$(".modal").forEach((m) => { if (!m.hidden) closeModal(m); });
  });

  /* ---------- Сохранение открытки ---------- */
  function drawFlower(ctx, x, y, r, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    for (let i = 0; i < 5; i++) {
      ctx.rotate(Math.PI * 2 / 5);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
      g.addColorStop(.15, "#C98A9F"); g.addColorStop(.55, "#F1C9D4"); g.addColorStop(1, "#FFF0F3");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-r * .45, -r * .35, -r * .6, -r * .8, -r * .3, -r * .95);
      ctx.lineTo(0, -r * .82); ctx.lineTo(r * .3, -r * .95);
      ctx.bezierCurveTo(r * .6, -r * .8, r * .45, -r * .35, 0, 0); ctx.fill();
    }
    ctx.fillStyle = "#C8A678"; ctx.beginPath(); ctx.arc(0, 0, r * .17, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  async function saveCard() {
    const W = 1080, H = 1440, cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const ctx = cv.getContext("2d");
    try { await Promise.all(['500 80px "Cormorant Garamond"', 'italic 44px "Cormorant Garamond"', '96px "Marck Script"', '36px Manrope'].map((f) => document.fonts.load(f, "Саяра LAVLA"))); } catch (e) { /* шрифты по умолчанию */ }
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#FFF9F5"); bg.addColorStop(1, "#F4DFE5");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(200,166,120,.8)"; ctx.lineWidth = 3; ctx.strokeRect(54, 54, W - 108, H - 108);
    ctx.lineWidth = 1.5; ctx.strokeRect(70, 70, W - 140, H - 140);
    [[110, 120, 60, .3], [190, 90, 38, 1], [W - 120, H - 130, 62, .8], [W - 200, H - 92, 36, 2], [W - 110, 140, 40, 1.4], [120, H - 140, 44, 2.2]].forEach((f) => drawFlower(ctx, ...f));
    ctx.textAlign = "center";
    ctx.fillStyle = "#784354"; ctx.font = '500 86px "Cormorant Garamond", serif'; ctx.fillText("Вот и договорились ♡", W / 2, 400);
    ctx.fillStyle = "#B7778D"; ctx.font = '104px "Marck Script", cursive'; ctx.fillText(`До встречи, ${C.recipient || "Саяра"}!`, W / 2, 560);
    ctx.fillStyle = "#4E2A36"; ctx.font = 'italic 50px "Cormorant Garamond", serif'; ctx.fillText("Буду ждать нашего вечера.", W / 2, 670);
    ctx.strokeStyle = "rgba(200,166,120,.8)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(300, 760); ctx.lineTo(W - 300, 760); ctx.moveTo(300, 1040); ctx.lineTo(W - 300, 1040); ctx.stroke();
    ctx.fillStyle = "#784354"; ctx.font = '600 70px "Cormorant Garamond", serif'; ctx.fillText(C.venue || "LAVLA Almaty", W / 2, 860);
    ctx.fillStyle = "#7A5562"; ctx.font = '40px Manrope, sans-serif'; ctx.fillText(dateText, W / 2, 935); ctx.fillText(C.time || "18:00–20:00", W / 2, 995);
    ctx.fillStyle = "#B7778D"; ctx.font = '58px "Marck Script", cursive'; ctx.fillText("Сделано специально для тебя", W / 2, 1190);
    const url = cv.toDataURL("image/png");
    $("#saveImg").src = url; $("#saveLink").href = url;
    openModal($("#saveView"));
  }

  /* ---------- Запуск ---------- */
  function replay() {
    location.hash = "";
    location.reload();
  }
  function init() {
    fillTexts();
    initBuddies();
    initPetals();
    buildDeck();
    $("#envelope").addEventListener("click", openEnvelope);
    $("#toAlbum").addEventListener("click", toAlbum);
    $("#toTicket").addEventListener("click", toTicket);
    $("#toConfirm").addEventListener("click", toConfirm);
    $("#lightbox").addEventListener("click", closeLightbox);
    $("#saveCard").addEventListener("click", saveCard);
    $("#replay").addEventListener("click", replay);
    $("#replay2").addEventListener("click", replay);
    const b = $("#buddyPeek");
    setInterval(() => { if (!opening) { pose(b, "is-wave"); setTimeout(() => !opening && pose(b), 2200); } }, 7000);
    setTimeout(() => !opening && pose(b, "is-wave"), 1900);
    // восстановление после повторного открытия на этом же устройстве
    const prev = saved();
    if (prev && !sessionStorage.getItem("jfy-replay")) {
      scenes.envelope.style.display = "none";
      if (prev.answer === "accepted") finale(true);
      else noted(true, prev.answer);
    }
  }
  // «Открыть письмо ещё раз» — просто проигрываем историю, ответ остаётся сохранённым
  const _replay = replay;
  replay = function () { sessionStorage.setItem("jfy-replay", "1"); _replay(); };
  init();
})();
