(async function () {
  const s = document.currentScript || document.querySelector('script[src*="seo-helper.js"]');
  const id = s?.dataset?.id || "";
  const DOMAIN = "https://acadex.govjobwala.com";
  try {
    const r = await fetch("/data.json", { cache: "no-store" });
    if (!r.ok) return;
    const items = await r.json();
    const cur = items.find(i => i.id === id) || items[0];
    if (!cur) return;
    const rel = items.filter(i => i.id !== cur.id).slice(0, 6);
    const aside = document.createElement("aside");
    aside.style.cssText = "margin:32px auto;max-width:900px;padding:18px;border:1px solid #333;border-radius:14px;font-family:Inter,sans-serif;";
    aside.innerHTML = `<strong>Related on Acadex</strong><ul>${rel.map(x => `<li><a href="${x.url}">${x.title}</a></li>`).join("")}</ul><p><a href="/">← Archive</a> · <a href="${DOMAIN}">Home</a></p>`;
    document.body.appendChild(aside);
  } catch (_) {}
})();
