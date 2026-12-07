(() => {
  "use strict";
  const owner = "nethranjana", repo = "pussellawa-eco-tourism-explorer", branch = "main";
  const contentPath = "assets/data/attraction-content.js", apiRoot = `https://api.github.com/repos/${owner}/${repo}/contents/`;
  const limit = 15 * 1024 * 1024;
  let token = "", overlay = { featured_ids: [], items: {} }, records = [], pending = [];
  const $ = id => document.getElementById(id), status = $("status"), form = $("editorForm"), select = $("attractionSelect");
  const setStatus = (message, kind = "") => { status.textContent = message; status.dataset.kind = kind; };
  const encodeBase64 = bytes => { let binary = ""; const step = 0x8000; for (let i = 0; i < bytes.length; i += step) binary += String.fromCharCode(...bytes.subarray(i, i + step)); return btoa(binary); };
  const decodeText = content => new TextDecoder().decode(Uint8Array.from(atob(content.replace(/\s/g, "")), c => c.charCodeAt(0)));
  async function request(path, options = {}) {
    const response = await fetch(apiRoot + path, { ...options, headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${token}`, "X-GitHub-Api-Version": "2022-11-28", ...(options.headers || {}) } });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || `GitHub request failed (${response.status})`);
    return data;
  }
  async function getOverlay() {
    const file = await request(contentPath);
    const source = decodeText(file.content);
    const prefix = "window.PUSSELLAWA_EDITORIAL_CONTENT=";
    const start = source.indexOf(prefix);
    if (start < 0) throw new Error("Could not read the attraction content file format.");
    const json = source.slice(start + prefix.length).trim().replace(/;\s*$/, "");
    overlay = JSON.parse(json); overlay.items ||= {}; overlay.featured_ids ||= [];
  }
  function currentRecord() { return records.find(f => String(f.properties.master_uid) === select.value); }
  function syncForm() {
    const record = currentRecord(); if (!record) return;
    const uid = String(record.properties.master_uid), item = overlay.items[uid] || {};
    $("descriptionInput").value = item.description || "";
    $("featuredInput").checked = item.featured === true || overlay.featured_ids.includes(uid);
    drawMedia(item);
    pending = []; $("photoFiles").value = ""; $("videoFiles").value = "";
  }
  function drawMedia(item) {
    const list = $("existingMedia"); list.replaceChildren();
    const rows = [...(item.photos || []).map((x, i) => ({ type: "Photo", x, i })), ...(item.videos || []).map((x, i) => ({ type: "Video", x, i }))];
    if (!rows.length) { const p = document.createElement("p"); p.textContent = "No media added yet."; list.append(p); }
    rows.forEach(row => {
      const line = document.createElement("div"); line.className = "admin-media-row";
      const label = document.createElement("span"); label.textContent = `${row.type}: ${row.x.title || row.x.alt || row.x.url}`;
      const remove = document.createElement("button"); remove.type = "button"; remove.textContent = "Remove";
      remove.addEventListener("click", () => { const uid = select.value, item = overlay.items[uid]; item[row.type === "Photo" ? "photos" : "videos"].splice(row.i, 1); drawMedia(item); });
      line.append(label, remove); list.append(line);
    });
    pending.forEach(file => { const p = document.createElement("p"); p.textContent = `Ready to upload: ${file.file.name}`; list.append(p); });
  }
  function addFiles(input, type) {
    const files = [...input.files];
    for (const file of files) {
      const allowed = type === "photos" ? ["image/jpeg", "image/png", "image/webp", "image/gif"] : ["video/mp4", "video/webm"];
      if (!allowed.includes(file.type)) { setStatus(`Unsupported file type: ${file.name}`, "error"); continue; }
      if (file.size > limit) { setStatus(`${file.file.name} is over 15 MB. Compress it and try again.`, "error"); continue; }
      pending.push({ file, type });
    }
    drawMedia(overlay.items[select.value] || {});
  }
  function slug(name) { return name.normalize("NFKD").replace(/[^a-zA-Z0-9.-]+/g, "-").replace(/^-+|-+$/g, "").slice(-90) || "media"; }
  async function upload(file, uid) {
    const bytes = new Uint8Array(await file.arrayBuffer()), path = `assets/media/attractions/${encodeURIComponent(uid)}/${Date.now()}-${slug(file.name)}`;
    await request(path, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: `Add attraction media for ${uid}`, content: encodeBase64(bytes), branch }) });
    return path;
  }
  async function saveOverlay() {
    const current = await request(contentPath), source = `// Editorial overlays for researcher-approved attraction descriptions and media.\n// Original GIS records remain in pussellawa-webgis-data.js and are not modified.\nwindow.PUSSELLAWA_EDITORIAL_CONTENT=${JSON.stringify(overlay)};\n`;
    await request(contentPath, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: "Update attraction descriptions and media", content: encodeBase64(new TextEncoder().encode(source)), sha: current.sha, branch }) });
  }
  $("connectButton").addEventListener("click", async () => {
    const candidate = $("tokenInput").value.trim(); if (!candidate) { setStatus("Paste your GitHub token to connect.", "error"); return; }
    token = candidate; $("connectButton").disabled = true; setStatus("Checking repository access and loading attraction data…");
    try {
      await request(contentPath); await getOverlay();
      records = window.PUSSELLAWA_GIS_DATA?.attractions?.features || [];
      if (!records.length) throw new Error("The attraction dataset did not load. Refresh and try again.");
      select.replaceChildren(new Option("Choose an attraction", ""));
      records.forEach(feature => { const p = feature.properties, name = p.site_name || p.Name || "Unnamed attraction"; select.add(new Option(`${name} · ${p.master_uid}`, String(p.master_uid))); });
      form.hidden = false; $("signOutButton").hidden = false; $("tokenInput").value = ""; $("tokenInput").disabled = true; $("connectButton").hidden = true;
      setStatus(`${records.length} selected attractions loaded. Choose a place and edit its content.`, "success");
    } catch (error) { token = ""; setStatus(`${error.message}. Confirm the token is for this repository and has Contents read/write access.`, "error"); }
    finally { $("connectButton").disabled = false; }
  });
  select.addEventListener("change", syncForm);
  $("photoFiles").addEventListener("change", e => addFiles(e.target, "photos"));
  $("videoFiles").addEventListener("change", e => addFiles(e.target, "videos"));
  form.addEventListener("submit", async event => {
    event.preventDefault(); const uid = select.value; if (!uid) return setStatus("Choose an attraction first.", "error");
    const button = $("saveButton"); button.disabled = true; setStatus("Uploading selected media and saving the attraction content…");
    try {
      const item = overlay.items[uid] || { photos: [], videos: [] };
      item.description = $("descriptionInput").value.trim(); item.featured = $("featuredInput").checked;
      item.photos ||= []; item.videos ||= [];
      for (const entry of pending) {
        const path = await upload(entry.file, uid), record = entry.type === "photos" ? { url: path, alt: currentRecord().properties.site_name || uid } : { url: path, title: entry.file.name };
        item[entry.type].push(record);
      }
      overlay.items[uid] = item;
      overlay.featured_ids = [...new Set(overlay.featured_ids.filter(id => id !== uid))];
      if (item.featured) overlay.featured_ids.push(uid);
      await saveOverlay(); pending = []; syncForm();
      setStatus("Saved to GitHub. GitHub Pages will publish the update shortly; refresh the public attraction page after deployment finishes.", "success");
    } catch (error) { setStatus(`Save failed: ${error.message}. Any media already uploaded remains safely in the repository; retry to save the description and media links.`, "error"); }
    finally { button.disabled = false; }
  });
  $("signOutButton").addEventListener("click", () => { token = ""; overlay = { featured_ids: [], items:{} }; records = []; pending = []; form.hidden = true; $("tokenInput").disabled = false; $("connectButton").hidden = false; $("signOutButton").hidden = true; $("tokenInput").value = ""; setStatus("Signed out. The token was cleared from this page."); });
})();
