(function () {
  const S = window.SITE || {};
  const digits = (S.phone || "").replace(/[^\d+]/g, "");
  const vals = Object.assign({}, S, {
    phoneLink: digits ? "tel:" + digits : "#",
    phoneDirectLink: S.phoneDirect ? "tel:" + S.phoneDirect.replace(/[^\d+]/g, "") : "#",
    emailLink: (S.email || "").includes("@") ? "mailto:" + S.email : "#",
    mapLink: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.address || ""),
    termsLink: S.termsUrl, privacyLink: S.privacyUrl, mainSiteLink: S.mainSite
  });

  // Fill [data-cfg] text and links
  document.querySelectorAll("[data-cfg]").forEach(el => {
    const k = el.dataset.cfg, v = vals[k];
    if (v === undefined || v === null) return;
    if (/Link$/.test(k)) {
      el.setAttribute("href", v);
      if (/^https?:/.test(v)) { el.target = "_blank"; el.rel = "noopener"; }
      return;
    }
    el.textContent = v;
  });

  // Prices: show the number, or "Call for rate" when blank
  document.querySelectorAll("[data-price]").forEach(el => {
    const v = (S[el.dataset.price] || "").trim();
    const amt = el.querySelector(".amt");
    if (v) { amt.textContent = v; el.classList.remove("ask"); }
    else { amt.textContent = "Call for rate"; el.classList.add("ask"); }
  });

  // Map embed (contact page)
  const map = document.querySelector("[data-cfg-map]");
  if (map && S.address) map.src = "https://www.google.com/maps?output=embed&q=" + encodeURIComponent(S.address);

  // Vehicle photos: assets/img/vehicles/<name>.jpg|.jpeg|.png|.webp
  // Falls back to the illustration if no photo file is found.
  const EXTS = [".jpg", ".jpeg", ".png", ".webp"];
  function loadPhoto(img, base) {
    const pic = img.parentElement;
    let i = 0;
    img.onload = () => pic.classList.add("has-photo");
    img.onerror = () => { if (++i < EXTS.length) img.src = base + EXTS[i]; else pic.classList.remove("has-photo"); };
    img.src = base + EXTS[0];
  }
  document.querySelectorAll("img[data-photo]").forEach(img => loadPhoto(img, img.dataset.photo));
  document.querySelectorAll(".swatches .sw").forEach(sw => sw.addEventListener("click", () => {
    const card = sw.closest(".vehicle"), img = card.querySelector("img[data-photo]");
    card.querySelectorAll(".sw").forEach(b => { b.classList.toggle("on", b === sw); b.setAttribute("aria-pressed", b === sw); });
    img.alt = sw.dataset.alt;
    loadPhoto(img, sw.dataset.photo);
  }));

  const yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  // Mobile menu
  const btn = document.querySelector(".menu-btn"), links = document.getElementById("links");
  if (btn && links) {
    btn.addEventListener("click", () => { const o = links.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
    links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { links.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }));
  }

  // Forms: POST to SITE.formEndpoint when set, otherwise open a pre-filled email
  document.querySelectorAll("form[data-form]").forEach(form => {
    const fine = form.querySelector(".fine");
    if (S.formEndpoint && fine) fine.textContent = "Your information is only used to respond to your request. It is never sold.";
    const thanks = form.querySelector(".thanks");

    form.addEventListener("submit", async e => {
      e.preventDefault();
      const req = [...form.querySelectorAll("[required]")];
      const bad = req.filter(f => !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value)));
      req.forEach(f => f.style.borderColor = bad.includes(f) ? "var(--red-hot)" : "");
      if (bad.length) { bad[0].focus(); return; }

      const data = Object.fromEntries(new FormData(form));
      // A2P 10DLC: keep a record of SMS consent (what was agreed to, when, where)
      const optin = form.querySelectorAll(".sms-optin .consent span");
      data.sms_service = data.sms_service ? "Yes" : "No";
      data.sms_marketing = data.sms_marketing ? "Yes" : "No";
      if (data.sms_service === "Yes" || data.sms_marketing === "Yes") {
        data.sms_consent_text = [...optin].filter((el, i) => (i === 0 ? data.sms_service : data.sms_marketing) === "Yes")
          .map(el => el.textContent.replace(/\s+/g, " ").trim()).join(" | ");
        data.sms_consent_time = new Date().toISOString();
        data.sms_consent_page = location.href;
      }
      const subject = form.dataset.form + " — " + (data.name || "");
      const submit = form.querySelector("[type=submit]");

      if (S.formEndpoint) {
        submit.disabled = true;
        try {
          const r = await fetch(S.formEndpoint, {
            method: "POST", headers: { "Accept": "application/json", "Content-Type": "application/json" },
            body: JSON.stringify(Object.assign({ _subject: subject }, data))
          });
          if (!r.ok) throw new Error(r.status);
          form.reset();
          if (thanks) thanks.style.display = "block";
        } catch (err) {
          alert("Sorry — that didn't go through. Please call us at " + S.phone + ".");
        } finally { submit.disabled = false; }
        return;
      }

      const labels = { name: "Name", phone: "Phone", city: "City", email: "Email", platform: "Drives for",
        vehicle: "Vehicle wanted", topic: "Topic", message: "Message",
        sms_service: "SMS consent — rental/account texts", sms_marketing: "SMS consent — promotional texts",
        sms_consent_text: "SMS consent language shown", sms_consent_time: "SMS consent timestamp", sms_consent_page: "SMS consent page" };
      const body = Object.keys(data).map(k => (labels[k] || k) + ": " + (data[k] || "-")).join("\n");
      location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      if (thanks) thanks.style.display = "block";
    });
  });
})();
