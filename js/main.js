/* =========================================================
   SLN Transport Privé — interactions du site
   ========================================================= */

/* ---------- Configuration ---------- */
const CONFIG = {
  phone: "+33674760316",          // format international, sans espaces
  phoneLabel: "+33 6 74 76 03 16",
  whatsapp: "33674760316",        // sans le +
  email: "slntransportprive@gmail.com",
  // Clé Web3Forms (créée sur web3forms.com avec l'adresse qui doit recevoir les demandes).
  // Vide = repli : le formulaire ouvre la messagerie du visiteur.
  web3formsKey: "cd0a8048-9353-4bfa-aa36-dd8cb76a218f",
};

/* ---------- Langue (fr par défaut, en sur /en/, es sur /es/) ---------- */
const LANG = ["en", "es"].find((l) => document.documentElement.lang.startsWith(l)) || "fr";
const LOCALE = { fr: "fr-FR", en: "en-GB", es: "es-ES" }[LANG];
const T = {
  fr: {
    waHello: "Bonjour, je souhaite réserver un trajet avec SLN Transport Privé.",
    menuOpen: "Ouvrir le menu", menuClose: "Fermer le menu",
    noResult: "Aucune adresse trouvée. Essayez avec la ville.", searching: "Recherche…",
    errFrom: "Indiquez le lieu de départ.", errTo: "Indiquez la destination.",
    errDate: "Choisissez la date et l'heure.", errDate2: "Choisissez la date et l'heure du retour.",
    errPast: "Choisissez une heure de départ au moins 30 minutes après maintenant.",
    errReturn: "Le retour doit avoir lieu après l'aller.",
    errName: "Indiquez votre nom.", errPhone: "Indiquez un numéro de téléphone.", errTrip: "Décrivez votre trajet.",
    mClient: "Client", mName: "Nom", mPhone: "Téléphone", mEmail: "E-mail", mSubject: "Demande de devis",
    sending: "Envoi…", send: "Envoyer ma demande", sendQuote: "Envoyer ma demande de devis",
    errSend: "L'envoi n'a pas abouti. Réessayez, ou contactez-nous par WhatsApp ou téléphone.",
    pax: (n) => `${n} passager${n > 1 ? "s" : ""}`,
    lblType: "Type de trajet", lblFrom: "Départ", lblTo: "Destination", lblWhen: "Date et heure", lblBack: "Retour",
    lblPax: "Passagers", lblRef: "N° de vol ou de train", lblLang: "Langue du site",
    sumOn: (d, t) => `${d} à ${t}`, tOne: "Aller simple", tReturn: "Aller-retour",
  },
  en: {
    waHello: "Hello, I would like to book a ride with SLN Transport Privé.",
    menuOpen: "Open menu", menuClose: "Close menu",
    noResult: "No address found. Try adding the city.", searching: "Searching…",
    errFrom: "Please enter a pick-up location.", errTo: "Please enter a destination.",
    errDate: "Please choose a date and time.", errDate2: "Please choose the return date and time.",
    errPast: "Please choose a pick-up time at least 30 minutes from now.",
    errReturn: "The return must be after the outbound trip.",
    errName: "Please enter your name.", errPhone: "Please enter a phone number.", errTrip: "Please describe your trip.",
    mClient: "Client", mName: "Name", mPhone: "Phone", mEmail: "Email", mSubject: "Quote request",
    sending: "Sending…", send: "Send my request", sendQuote: "Send my quote request",
    errSend: "Your request could not be sent. Please try again, or contact us on WhatsApp or by phone.",
    pax: (n) => `${n} passenger${n > 1 ? "s" : ""}`,
    sumOn: (d, t) => `${d} at ${t}`,
  },
  es: {
    waHello: "Hola, quisiera reservar un trayecto con SLN Transport Privé.",
    menuOpen: "Abrir el menú", menuClose: "Cerrar el menú",
    noResult: "No se encontró ninguna dirección. Pruebe a añadir la ciudad.", searching: "Buscando…",
    errFrom: "Indique el lugar de recogida.", errTo: "Indique el destino.",
    errDate: "Elija la fecha y la hora.", errDate2: "Elija la fecha y la hora de vuelta.",
    errPast: "Elija una hora de recogida al menos 30 minutos después de ahora.",
    errReturn: "La vuelta debe ser posterior a la ida.",
    errName: "Indique su nombre.", errPhone: "Indique un número de teléfono.", errTrip: "Describa su trayecto.",
    mClient: "Cliente", mName: "Nombre", mPhone: "Teléfono", mEmail: "Correo", mSubject: "Solicitud de presupuesto",
    sending: "Enviando…", send: "Enviar mi solicitud", sendQuote: "Enviar mi solicitud de presupuesto",
    errSend: "No se pudo enviar. Inténtelo de nuevo o contáctenos por WhatsApp o teléfono.",
    pax: (n) => `${n} pasajero${n > 1 ? "s" : ""}`,
    sumOn: (d, t) => `${d} a las ${t}`,
  },
}[LANG];
// Les libellés de l'e-mail reçu restent en français : c'est le chauffeur qui le lit
const FR = {
  lblType: "Type de trajet", lblFrom: "Départ", lblTo: "Destination", lblWhen: "Date et heure", lblBack: "Retour",
  lblPax: "Passagers", lblRef: "N° de vol ou de train", lblLang: "Langue du site",
  tOne: "Aller simple", tReturn: "Aller-retour",
};
const LANG_NAME = { fr: "Français", en: "Anglais", es: "Espagnol" }[LANG];

/* Lieux clés proposés en priorité dans l'autocomplétion */
const LIEUX = [
  { label: "Aéroport Montpellier-Méditerranée", label_en: "Montpellier-Méditerranée Airport", sub: "Mauguio · Terminal départs/arrivées", sub_en: "Mauguio · Departures/arrivals", icon: "i-plane" },
  { label: "Gare Montpellier Saint-Roch", label_en: "Montpellier Saint-Roch train station", sub: "Centre-ville · Montpellier", sub_en: "City centre · Montpellier", icon: "i-train" },
  { label: "Gare Montpellier Sud de France", label_en: "Montpellier Sud de France train station", sub: "Odysseum · Montpellier", sub_en: "Odysseum · Montpellier", icon: "i-train" },
  { label: "Aéroport Nîmes-Alès-Camargue-Cévennes", label_en: "Nîmes-Alès-Camargue-Cévennes Airport", sub: "Saint-Gilles", sub_en: "Saint-Gilles", icon: "i-plane" },
  { label: "Aéroport Marseille-Provence", label_en: "Marseille-Provence Airport", sub: "Marignane", sub_en: "Marignane", icon: "i-plane" },
];
/* Libellés dans la langue de la page ; la recherche fonctionne dans les deux langues */
LIEUX.forEach((l) => {
  l.search = [l.label, l.label_en, l.sub, l.sub_en].filter(Boolean).join(" ");
  if (LANG !== "fr") { l.label = l.label_en; l.sub = l.sub_en; }
  l.full = l.label;
});

/* ---------- Utilitaires ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const icon = (id) => `<svg class="ic" aria-hidden="true"><use href="#${id}"/></svg>`;
const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Liens de contact ---------- */
function waLink(text) {
  return `https://wa.me/${CONFIG.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
}
$$(".js-tel").forEach((a) => (a.href = `tel:${CONFIG.phone}`));
$$(".js-tel-label").forEach((s) => (s.textContent = CONFIG.phoneLabel));
$$(".js-sms").forEach((a) => (a.href = `sms:${CONFIG.phone}`));
$$(".js-wa").forEach((a) => (a.href = waLink(T.waHello)));
$$(".js-mail-label").forEach((s) => (s.textContent = CONFIG.email));
$("#year").textContent = new Date().getFullYear();

/* « Nous écrire » : mène au formulaire de contact et place le curseur dans le premier champ */
$$(".js-toform").forEach((a) => a.addEventListener("click", () => {
  if ($("#c-name")) setTimeout(() => $("#c-name").focus({ preventScroll: true }), 600);
}));

/* ---------- Téléphone sur ordinateur ----------
   Sur un PC, un lien tel: ouvre une fenêtre « choisir une application ».
   On affiche donc le numéro, avec un bouton pour le copier. Sur mobile, l'appel reste direct. */
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const P = {
    fr: { title: "Appelez ou envoyez un SMS au", copy: "Copier le numéro", done: "Numéro copié", close: "Fermer" },
    en: { title: "Call or text us on", copy: "Copy number", done: "Number copied", close: "Close" },
    es: { title: "Llame o envíe un SMS al", copy: "Copiar el número", done: "Número copiado", close: "Cerrar" },
  }[LANG];
  let pop, opener;
  const closePop = () => { pop.hidden = true; opener?.focus(); };
  const buildPop = () => {
    pop = document.createElement("div");
    pop.className = "num-pop";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-labelledby", "num-pop-title");
    pop.innerHTML = `<p id="num-pop-title">${P.title}</p><strong>${CONFIG.phoneLabel}</strong>
      <button type="button" class="btn btn-gold btn-sm" data-copy>${P.copy}</button>
      <button type="button" class="num-close" aria-label="${P.close}">×</button>`;
    document.body.append(pop);
    $(".num-close", pop).addEventListener("click", closePop);
    $("[data-copy]", pop).addEventListener("click", async (ev) => {
      const b = ev.currentTarget;
      try { await navigator.clipboard.writeText(CONFIG.phoneLabel); b.textContent = P.done; }
      catch { getSelection().selectAllChildren($("strong", pop)); }
    });
    document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && !pop.hidden) closePop(); });
  };
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="tel:"], a[href^="sms:"]');
    if (!link) return;
    e.preventDefault();
    opener = link;
    if (!pop) buildPop();
    $("[data-copy]", pop).textContent = P.copy;
    pop.hidden = false;
    $("[data-copy]", pop).focus();
  });
}

/* ---------- En-tête & menu mobile ---------- */
const header = $(".site-header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const menuBtn = $(".menu-toggle");
const nav = $("#main-nav");
function setMenu(open) {
  nav.classList.toggle("is-open", open);
  header.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? T.menuClose : T.menuOpen);
  menuBtn.querySelector("use").setAttribute("href", open ? "#i-x" : "#i-menu");
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
$$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); } });

/* ---------- Apparition au défilement ---------- */
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  // Les éléments se révèlent un peu AVANT d'entrer à l'écran : jamais de zone vide en défilement rapide
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px 15% 0px", threshold: 0 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 2) * 40}ms`; io.observe(el); });
} else {
  $$(".reveal").forEach((el) => el.classList.add("is-in"));
}

/* =========================================================
   Autocomplétion d'adresse
   - Adresses : Géoplateforme IGN (gratuite)
   - Hôtels, restaurants, sites… : Photon (OpenStreetMap)
   ========================================================= */
const POI_KEYS = ["tourism", "amenity", "aeroway", "railway", "leisure", "shop", "historic", "office", "public_transport", "craft", "man_made"];
const POI_ICON = { aeroway: "i-plane", railway: "i-train", public_transport: "i-train", tourism: "i-sparkle", amenity: "i-pin", shop: "i-pin", leisure: "i-pin", historic: "i-sparkle" };

class AddressField {
  constructor(input) {
    this.input = input;
    this.list = document.getElementById(input.getAttribute("aria-controls"));
    this.items = [];
    this.active = -1;
    this.controller = null;

    this.fetchRemote = debounce(this.fetchRemote.bind(this), 160);
    input.addEventListener("input", () => {
      input.removeAttribute("aria-invalid");
      this.search(input.value.trim());
    });
    input.addEventListener("focus", () => { if (!input.value.trim()) this.render(LIEUX.slice(0, 3)); });
    input.addEventListener("keydown", (e) => this.onKey(e));
    input.addEventListener("blur", () => setTimeout(() => this.close(), 120));
    this.list.addEventListener("mousedown", (e) => {
      const li = e.target.closest("li[data-i]");
      if (li) { e.preventDefault(); this.choose(+li.dataset.i); }
    });
  }

  /* Réponse immédiate : les lieux clés s'affichent à la frappe, sans attente */
  search(q) {
    this.lastQuery = q;
    this.words = norm(q).split(/[\s,'-]+/).filter(Boolean);
    this.local = q ? LIEUX.filter((l) => { const h = norm(l.search); return this.words.every((w) => h.includes(w)); }) : LIEUX.slice(0, 3);
    if (q.length < 3) { this.controller?.abort(); this.render(this.local); return; }
    this.render(this.local, true);
    this.fetchRemote(q);
  }

  async fetchRemote(q) {
    if (q !== this.lastQuery) return;
    const local = this.local, words = this.words;
    this.controller?.abort();
    this.controller = new AbortController();
    const { signal } = this.controller;
    /* Chaque service a 4 s pour répondre : un service muet ne doit pas bloquer l'autre */
    const get = (url) => new Promise((resolve) => {
      const c = new AbortController();
      const stop = () => c.abort();
      const timer = setTimeout(stop, 4000);
      signal.addEventListener("abort", stop);
      fetch(url, { signal: c.signal }).then((r) => (r.ok ? r.json() : null)).catch(() => null)
        .then((json) => { clearTimeout(timer); resolve(json); });
    });
    const lang = LANG === "en" ? "en" : "fr";
    let ign = null, photon = null, pending = 2;
    // Les résultats s'affichent dès qu'un service répond, puis se complètent avec le second
    const show = () => {
      if (q !== this.lastQuery || signal.aborted) return;
      const merged = this.merge(ign, photon, local, words);
      this.render(merged, pending > 0);
    };
    const done = () => { pending -= 1; show(); };
    get(`https://data.geopf.fr/geocodage/search?q=${encodeURIComponent(q)}&limit=5&autocomplete=1&lat=43.61&lon=3.88`)
      .then((json) => { ign = json; done(); });
    get(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=6&lat=43.61&lon=3.88&lang=${lang}`)
      .then((json) => { photon = json; done(); });
  }

  merge(ign, photon, local, words) {
    const addresses = (ign?.features || []).map((f) => ({
      label: f.properties.name && f.properties.type !== "municipality" ? f.properties.name : f.properties.label,
      sub: f.properties.type === "municipality" ? f.properties.context : `${f.properties.postcode || ""} ${f.properties.city || ""}`.trim(),
      full: f.properties.label, icon: "i-pin",
    }));
    const places = (photon?.features || [])
      .filter((f) => f.properties.countrycode === "FR" && f.properties.name)
      .map((f) => {
        const p = f.properties;
        const street = [p.housenumber, p.street].filter(Boolean).join(" ");
        const city = [p.postcode, p.city || p.county].filter(Boolean).join(" ");
        const poi = POI_KEYS.includes(p.osm_key);
        const sub = [street, city].filter(Boolean).join(", ");
        return { label: p.name, sub, full: [p.name, sub].filter(Boolean).join(", "), icon: POI_ICON[p.osm_key] || "i-pin", poi };
      });
    if (!ign && !photon) return local;
    const pois = places.filter((p) => p.poi);
    const otherPlaces = places.filter((p) => !p.poi);
    // Lieux clés en tête seulement si on cherche explicitement une gare / un aéroport
    const KEYS = ["gare", "station", "train", "aeroport", "airport", "terminal"];
    const explicit = local.length > 0 && words.some((w) => w.length >= 3 && KEYS.some((k) => k.startsWith(w) || w.startsWith(k)));
    const merged = explicit ? [...local, ...pois, ...addresses, ...otherPlaces]
      : [...pois.slice(0, 3), ...addresses.slice(0, 3), ...local, ...pois.slice(3), ...addresses.slice(3), ...otherPlaces];
    const seen = new Set();
    return merged.filter((it) => { const k = norm(it.full || it.label); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 8);
  }

  render(items, loading = false) {
    const keep = this.active > -1 && this.active < items.length ? this.active : -1;
    this.items = items;
    this.active = -1;
    if (!items.length && !loading) {
      this.list.innerHTML = `<li class="combo-empty" role="presentation">${T.noResult}</li>`;
    } else {
      this.list.innerHTML = items.map((it, i) =>
        `<li role="option" id="${this.list.id}-${i}" data-i="${i}" aria-selected="false">${icon(it.icon)}<span>${escapeHtml(it.label)}<small>${escapeHtml(it.sub || "")}</small></span></li>`
      ).join("") + (loading ? `<li class="combo-empty" role="presentation">${T.searching}</li>` : "");
    }
    this.open();
    if (keep > -1) this.highlight(keep);
  }

  open() { this.list.classList.add("is-open"); this.input.setAttribute("aria-expanded", "true"); }
  close() {
    // Liste fermée : une réponse tardive ne doit pas la rouvrir
    this.lastQuery = null;
    this.controller?.abort();
    this.list.classList.remove("is-open");
    this.input.setAttribute("aria-expanded", "false");
    this.input.removeAttribute("aria-activedescendant");
  }

  highlight(i) {
    const opts = $$("li[data-i]", this.list);
    if (!opts.length) return;
    this.active = (i + opts.length) % opts.length;
    opts.forEach((o, k) => o.setAttribute("aria-selected", String(k === this.active)));
    opts[this.active].scrollIntoView({ block: "nearest" });
    this.input.setAttribute("aria-activedescendant", opts[this.active].id);
  }

  onKey(e) {
    const isOpen = this.list.classList.contains("is-open");
    if (e.key === "ArrowDown") { e.preventDefault(); if (!isOpen) this.open(); this.highlight(this.active + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); this.highlight(this.active - 1); }
    else if (e.key === "Enter" && isOpen && this.active > -1) { e.preventDefault(); this.choose(this.active); }
    else if (e.key === "Escape") { this.close(); }
  }

  choose(i) {
    const it = this.items[i];
    if (!it) return;
    this.input.value = it.full || it.label;
    this.close();
    this.input.dispatchEvent(new CustomEvent("address:chosen", { bubbles: true }));
  }
}

/* =========================================================
   Demande de devis en deux étapes
   1. Le trajet (adresses, date, heure, passagers, n° de vol ou de train facultatif)
   2. Les coordonnées, puis envoi au chauffeur. Aucun prix n'est affiché.
   ========================================================= */
if ($(".booking")) {
  const booking = $(".booking");
  const form = $("#booking-form");
  const fromF = new AddressField($("#from"));
  const toF = new AddressField($("#to"));
  const tabs = $$('[role="tab"]', booking);
  const btn = $("#estimate-btn");
  const submitBtn = $("#r-submit");
  const errBox = $("#b-error");
  const result = $("#b-result");
  const live = $("#b-live");
  const success = $("#b-success");
  const openResult = (on) => { result.classList.toggle("is-open", on); result.inert = !on; btn.hidden = on; };
  openResult(false);
  let mode = "simple";

  /* Date et heure par défaut : aujourd'hui, prochaine demi-heure + 1 h */
  (function initDate() {
    const d = new Date(Date.now() + 90 * 60000);
    d.setMinutes(d.getMinutes() < 30 ? 30 : 60, 0, 0);
    const iso = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
    const today = iso(new Date());
    ["#date", "#date2"].forEach((s) => ($(s).min = today));
    $("#date").value = iso(d);
    $("#time").value = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    $("#date").addEventListener("change", () => {
      $("#date2").min = $("#date").value;
      if ($("#date2").value && $("#date2").value < $("#date").value) $("#date2").value = $("#date").value;
    });
  })();

  function setMode(m) {
    mode = m;
    booking.dataset.mode = m;
    tabs.forEach((t) => {
      const on = t.dataset.mode === m;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on) $("#booking-tabpanel").setAttribute("aria-labelledby", t.id);
    });
    $$("[data-show]", form).forEach((el) => (el.hidden = el.dataset.show !== m));
    $$("[data-hide]", form).forEach((el) => (el.hidden = el.dataset.hide === m));
    if (m === "retour" && !$("#date2").value) $("#date2").value = $("#date").value;
    hideResult();
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => setMode(t.dataset.mode));
    t.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      n.focus(); setMode(n.dataset.mode);
    });
  });

  $("#swap").addEventListener("click", () => {
    const a = fromF.input.value;
    fromF.input.value = toF.input.value;
    toF.input.value = a;
    hideResult();
  });

  function showError(msg, field) {
    errBox.textContent = msg;
    errBox.hidden = false;
    if (field) { field.setAttribute("aria-invalid", "true"); field.setAttribute("aria-describedby", "b-error"); field.focus(); }
  }
  function hideResult() { openResult(false); errBox.hidden = true; }

  /* Contrôle des horaires dès qu'on modifie un champ ; renvoie [message, champ] ou null */
  function timingProblem() {
    const d = $("#date").value, t = $("#time").value;
    if (d && t && new Date(`${d}T${t}`) < Date.now() + 30 * 60000) return [T.errPast, $("#time")];
    if (mode === "retour" && d && t && $("#date2").value && $("#time2").value &&
        new Date(`${$("#date2").value}T${$("#time2").value}`) <= new Date(`${d}T${t}`)) return [T.errReturn, $("#time2")];
    return null;
  }
  function liveTimingCheck() {
    $$("[aria-invalid]", form).filter((el) => ["date", "time", "date2", "time2"].includes(el.id))
      .forEach((el) => { el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby"); });
    const p = timingProblem();
    if (p) {
      errBox.textContent = p[0]; errBox.hidden = false;
      p[1].setAttribute("aria-invalid", "true"); p[1].setAttribute("aria-describedby", "b-error");
    } else if (!errBox.hidden && [T.errPast, T.errReturn].includes(errBox.textContent)) {
      errBox.hidden = true;
    }
  }
  ["date", "time", "date2", "time2"].forEach((id) => $("#" + id).addEventListener("change", () => { liveTimingCheck(); openResult(false); }));
  ["#pax", "#ref"].forEach((s) => $(s).addEventListener("change", () => openResult(false)));
  [fromF, toF].forEach((f) => f.input.addEventListener("input", () => openResult(false)));

  const dateTxt = (v) => (v ? new Date(v + "T12:00").toLocaleDateString(LOCALE, { weekday: "long", day: "numeric", month: "long" }) : "");
  const tripLines = () => {
    const lines = [`${FR.lblType} : ${mode === "retour" ? FR.tReturn : FR.tOne}`, `${FR.lblFrom} : ${fromF.input.value.trim()}`, `${FR.lblTo} : ${toF.input.value.trim()}`];
    lines.push(`${FR.lblWhen} : ${$("#date").value} ${$("#time").value}`);
    if (mode === "retour") lines.push(`${FR.lblBack} : ${$("#date2").value} ${$("#time2").value}`);
    lines.push(`${FR.lblPax} : ${$("#pax").value}`);
    if ($("#ref").value.trim()) lines.push(`${FR.lblRef} : ${$("#ref").value.trim()}`);
    return lines;
  };
  const shortRoute = () => {
    const f = fromF.input.value.trim().split(",")[0], t = toF.input.value.trim().split(",")[0];
    return `${f} → ${t}`;
  };

  /* Étape 1 → 2 */
  function stepOne() {
    errBox.hidden = true;
    $$("[aria-invalid]", form).forEach((el) => { el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby"); });
    if (!fromF.input.value.trim()) return showError(T.errFrom, fromF.input);
    if (!toF.input.value.trim()) return showError(T.errTo, toF.input);
    if (!$("#date").value || !$("#time").value) return showError(T.errDate, $("#date"));
    if (mode === "retour" && (!$("#date2").value || !$("#time2").value)) return showError(T.errDate2, $("#date2"));
    const problem = timingProblem();
    if (problem) return showError(problem[0], problem[1]);

    $("#r-route").textContent = `${shortRoute()} · ${T.sumOn(dateTxt($("#date").value), $("#time").value)} · ${T.pax(+$("#pax").value)}`;
    openResult(true);
    if (live) live.textContent = $("#r-route").textContent;
    setTimeout(() => $("#r-name").focus({ preventScroll: true }), 380);
  }

  /* Étape 2 : envoi */
  async function stepTwo() {
    errBox.hidden = true;
    $$("[aria-invalid]", form).forEach((el) => { el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby"); });
    if (!$("#r-name").value.trim()) return showError(T.errName, $("#r-name"));
    if (!$("#r-phone").value.trim()) return showError(T.errPhone, $("#r-phone"));
    const name = $("#r-name").value.trim();
    const phone = $("#r-phone").value.trim();
    const email = $("#r-email").value.trim();
    const company = $("#r-company").value.trim();
    const trip = tripLines().join("\n");

    if (!CONFIG.web3formsKey) {
      const body = [`${T.mName} : ${name}`, `${T.mPhone} : ${phone}`, email ? `${T.mEmail} : ${email}` : null, company || null, "", trip].filter((l) => l !== null).join("\n");
      window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(T.mSubject + " — " + name)}&body=${encodeURIComponent(body)}`;
      return;
    }

    const payload = {
      access_key: CONFIG.web3formsKey,
      subject: `Nouvelle demande de devis SLN — ${name}`,
      from_name: "Site SLN Transport Privé",
      botcheck: form.elements.botcheck.checked ? true : "",
      "Nom": name,
      "Téléphone": phone,
      "E-mail": email || "—",
      "Société": company || "—",
      "Trajet": trip,
      [FR.lblLang]: LANG_NAME,
    };
    if (email) payload.replyto = email;

    submitBtn.setAttribute("aria-busy", "true");
    submitBtn.disabled = true;
    submitBtn.querySelector("span").textContent = T.sending;
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || res.status);
      form.classList.add("is-sent");
      success.hidden = false;
      success.focus();
    } catch {
      showError(T.errSend);
    } finally {
      submitBtn.removeAttribute("aria-busy");
      submitBtn.disabled = false;
      submitBtn.querySelector("span").textContent = T.sendQuote;
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (result.classList.contains("is-open")) stepTwo(); else stepOne();
  });

  $("#b-again").addEventListener("click", () => {
    form.classList.remove("is-sent");
    success.hidden = true;
    $("#r-name").value = $("#r-phone").value = $("#r-email").value = $("#r-company").value = "";
    openResult(false);
    fromF.input.focus();
  });
}

/* Bouton « Demander un devis entreprise » : coche « Entreprise » */
$$('[data-client="pro"]').forEach((a) => a.addEventListener("click", () => {
  const r = $('input[name="client"][value="Entreprise"]');
  if (r) r.checked = true;
}));

/* =========================================================
   Formulaire de contact (bas de page)
   - Avec CONFIG.web3formsKey : envoi direct, le chauffeur reçoit un e-mail.
   - Sans clé : repli sur la messagerie du visiteur (mailto).
   ========================================================= */
const contactForm = $("#contact-form");
contactForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.currentTarget;
  const err = $("#f-error");
  const submit = $("#f-submit");
  $$("[aria-invalid]", f).forEach((el) => el.removeAttribute("aria-invalid"));
  const required = [["#c-name", T.errName], ["#c-phone", T.errPhone], ["#c-trip", T.errTrip]];
  for (const [sel, msg] of required) {
    const el = $(sel, f);
    if (!el.value.trim()) { err.textContent = msg; err.hidden = false; el.setAttribute("aria-invalid", "true"); el.focus(); return; }
  }
  err.hidden = true;
  const data = new FormData(f);
  const name = data.get("name").trim();

  if (!CONFIG.web3formsKey) {
    const body = [
      `${T.mClient} : ${data.get("client")}${data.get("company") ? " — " + data.get("company") : ""}`,
      `${T.mName} : ${name}`,
      `${T.mPhone} : ${data.get("phone")}`,
      data.get("email") ? `${T.mEmail} : ${data.get("email")}` : null,
      "",
      data.get("trip"),
    ].filter((l) => l !== null).join("\n");
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(T.mSubject + " — " + name)}&body=${encodeURIComponent(body)}`;
    return;
  }

  const payload = {
    access_key: CONFIG.web3formsKey,
    subject: `Nouvelle demande SLN — ${name} (${data.get("client")})`,
    from_name: "Site SLN Transport Privé",
    botcheck: data.get("botcheck") ? true : "",
    "Client": data.get("client"),
    "Nom": name,
    "Société": data.get("company") || "—",
    "Téléphone": data.get("phone"),
    "E-mail": data.get("email") || "—",
    "Trajet": data.get("trip"),
    [FR.lblLang]: LANG_NAME,
  };
  if (data.get("email")) payload.replyto = data.get("email");

  submit.setAttribute("aria-busy", "true");
  submit.disabled = true;
  submit.querySelector("span").textContent = T.sending;
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.success) throw new Error(json.message || res.status);
    f.reset();
    f.classList.add("is-sent");
    const ok = $("#f-success");
    ok.hidden = false;
    ok.focus();
    $("#f-again")?.addEventListener("click", () => {
      f.classList.remove("is-sent");
      ok.hidden = true;
      $("#c-name").focus();
    }, { once: true });
  } catch {
    err.textContent = T.errSend;
    err.hidden = false;
  } finally {
    submit.removeAttribute("aria-busy");
    submit.disabled = false;
    submit.querySelector("span").textContent = T.send;
  }
});
