/* FOUNDRY-BUILT · YouTube to MP4 — Foundry Tools (web surface).
   Same honest constraint as the MP3 tool: video download needs a server (yt-dlp), is blocked
   by browser CORS, and is governed by YouTube ToS + copyright. We ship the UI, a clear
   explanation, and a "bring your own backend" hook rather than anything fake. */
(function () {
  "use strict";
  const { el } = RW;
  const app = document.getElementById("app");

  function render() {
    app.replaceChildren(
      el("div.rw-card", null,
        el("label.rw-label", null, "YouTube URL"),
        el("div.rw-row", null,
          el("input", { id: "url", type: "url", placeholder: "https://www.youtube.com/watch?v=…", style: { flex: 1 } }),
          sel("q", [["1080", "1080p"], ["720", "720p"], ["480", "480p"]], "1080"),
          el("button.rw-btn", { onclick: go }, "Get MP4")),
        el("div", { id: "out", style: { marginTop: ".8rem" } })),
      explainer());
    document.getElementById("rw-year").textContent = new Date().getFullYear();
  }
  function sel(id, opts, val) { const s = el("select", { id, style: { maxWidth: "100px" } }); opts.forEach(([v, t]) => s.append(el("option", { value: v, selected: v === val ? "" : null }, t))); return s; }

  function go() {
    const url = document.getElementById("url").value.trim(); const out = document.getElementById("out");
    if (!/youtu\.?be/.test(url)) { out.replaceChildren(el("p.rw-warn", null, "Enter a valid YouTube URL.")); return; }
    out.replaceChildren(el("div.rw-card", { style: { borderColor: "var(--rw-warn)" } },
      el("p", null, el("b.rw-warn", null, "This step needs a backend (yt-dlp + ffmpeg).")),
      el("p.rw-note", null, "Browsers can't fetch YouTube video directly (CORS + signed stream URLs), and downloading is subject to YouTube's Terms of Service and copyright. Point this at a server you control and are authorized to use:"),
      el("div.rw-row", null, el("input", { id: "ep", type: "url", placeholder: "https://your-server.example/api/extract", style: { flex: 1 } }),
        el("button.rw-btn.ghost", { onclick: () => tryBackend(url) }, "Use my backend"))));
  }
  async function tryBackend(url) {
    const ep = document.getElementById("ep").value.trim(); const out = document.getElementById("out"); if (!ep) return;
    const q = document.getElementById("q").value;
    try {
      const r = await fetch(`${ep}?format=mp4&quality=${q}&url=${encodeURIComponent(url)}`);
      if (!r.ok) throw new Error("HTTP " + r.status);
      const blob = await r.blob(); const a = el("a", { href: URL.createObjectURL(blob), download: "video.mp4" }); document.body.append(a); a.click(); a.remove();
      out.append(el("p.rw-ok", { style: { marginTop: ".5rem" } }, "✓ Downloaded via your backend."));
    } catch (e) { out.append(el("p.rw-err", { style: { marginTop: ".5rem" } }, "Backend call failed: " + e.message)); }
  }
  function explainer() {
    return el("div.rw-card", null,
      el("h3", { style: { marginTop: 0 } }, "Why video download can't be purely in-browser"),
      el("p.rw-note", null, "CORS blocks cross-site media reads; YouTube stream URLs are cipher-signed and rotate; and downloading may breach YouTube's ToS / copyright. A small self-hosted ", el("b", null, "yt-dlp + ffmpeg"), " service (CORS-enabled for your domain) makes this page a real client for your own authorized backend. Every other Foundry tool stays 100% client-side and free."));
  }
  render();
})();
