"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const canonical = v => Array.isArray(v) ? v.map(canonical) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map(k => [k, canonical(v[k])])) : v;
const hash = v => crypto.createHash("sha256").update(JSON.stringify(canonical(v))).digest("hex");
const text = (v, max = 4000) => String(v ?? "").trim().slice(0, max);
const escape = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const round = v => Math.round((v + Number.EPSILON) * 10000) / 10000;
const fail = (message, status = 422) => { throw Object.assign(new Error(message), { status }); };
function amount(v) { if (v === null || v === undefined || v === "") return null; const n = Number(String(v).replace(",", ".")); if (!Number.isFinite(n) || n < 0 || n > 1e9) fail("Prix HT invalide."); return round(n); }
function margin(cost, sale) { return cost === null || sale === null ? { profit: null, marginRate: null, markupRate: null } : { profit: round(sale - cost), marginRate: sale === 0 ? null : round((sale - cost) / sale * 100), markupRate: cost === 0 ? null : round((sale - cost) / cost * 100) }; }
function workbook(rows, detail) {
  const headers = detail ? ["Pharmacie", "Produit", "EAN / CIP", "Quantité"] : ["Produit", "EAN / CIP", "Quantité totale"];
  return '<html><head><meta charset="utf-8"></head><body><table border="1"><thead><tr>' + headers.map(h => '<th>' + escape(h) + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + (detail ? '<td>' + escape(r.pharmacyName) + '</td>' : '') + '<td>' + escape(r.name) + '</td><td style="mso-number-format:\'\\@\'">' + escape(r.code) + '</td><td>' + escape(r.quantity) + '</td></tr>').join('') + '</tbody></table></body></html>';
}
module.exports = function createOpcoWorkflow(deps) {
  const file = path.join(deps.dataDir, "opco-workflow.json"), runId = crypto.randomUUID(), sending = new Set();
  const read = () => fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : { pricing: {}, dispatch: {}, audit: [] };
  function write(state) { fs.mkdirSync(deps.dataDir, { recursive: true }); const temp = file + "." + crypto.randomUUID() + ".tmp"; try { fs.writeFileSync(temp, JSON.stringify(state, null, 2), { mode: 0o600 }); fs.renameSync(temp, file); } finally { try { fs.unlinkSync(temp); } catch { /* renamed */ } } }
  const key = id => "campaign:" + id;
  function audit(state, actor, action, campaignId) { state.audit.push({ at: new Date().toISOString(), actor, action, campaignId }); }
  function campaign(id) { const c = deps.readOrders().find(x => x.id === id); if (!c || !(c.opcoRef || c.laboRef)) fail("Campagne OPCO/laboratoire introuvable.", 404); return c; }
  function publicState(c, state) {
    const stored = state.pricing[key(c.id)];
    const pricing = stored ? { ...stored, rows: stored.rows.map(r => ({ ...r, ...margin(r.costHT, r.saleHT) })), current: stored.sourceHash === hash(c.template) || stored.appliedTemplateHash === hash(c.template) } : null;
    const history = Object.values(state.dispatch).filter(d => d.campaignId === c.id).map(d => ({ id: d.id, to: d.to, recipientType: d.recipientType, includeDetail: d.includeDetail, status: d.status, quantityTotal: d.quantityTotal, pharmacyCount: d.pharmacyCount, createdAt: d.createdAt, sentAt: d.sentAt || null, error: d.error || "" }));
    return { campaign: { id: c.id, title: c.title, draft: !!c.draft, closed: !!c.closed, sourceCircuit: c.sourceCircuit || "", columns: c.template.columns, rows: c.template.rows }, pricing, dispatch: history, mailerConfigured: !!deps.mailConfigured() };
  }
  function snapshot(c) {
    const all = deps.readOrders(), normalizedTitle = text(c.title).toLowerCase();
    const relevant = deps.readResponses().filter(r => {
      if (r.campaignId) return r.campaignId === c.id;
      if (text(r.campaignTitle).toLowerCase() !== normalizedTitle) return false;
      if (all.filter(o => text(o.title).toLowerCase() === normalizedTitle).length !== 1) fail("Une ancienne réponse ne peut pas être rattachée sans ambiguïté. Corrigez-la avant transmission.", 409);
      return true;
    });
    const responses = deps.latestResponses(relevant), totals = new Map(), details = [], owners = new Set();
    const codeColumn = c.template.columns.find(x => /ean|cip|gencod/i.test(x));
    const nameColumn = c.template.columns.find(x => /désign|design|produit|libell/i.test(x)) || c.template.columns[0];
    const deliveryColumns = c.template.columns.filter(x => /^liv\s*\d+$/i.test(x));
    for (const response of responses) for (const product of response.products || []) {
      let quantity = deliveryColumns.length ? deliveryColumns.reduce((sum, col) => sum + Number(String(product.values?.[col] || "0").replace(",", ".")), 0) : Number(String(product.quantity || "0").replace(",", "."));
      if (!Number.isFinite(quantity) || quantity < 0) fail("Une quantité enregistrée est invalide. Corrigez la réponse avant transmission.");
      if (!quantity) continue;
      const code = codeColumn ? text(product.values?.[codeColumn]) : "";
      let row = c.template.rows.find(x => x.id === product.rowId);
      if (!row) {
        const matches = c.template.rows.filter(x => code ? text(x.values?.[codeColumn]) === code : text(x.values?.[nameColumn]) === text(product.values?.[nameColumn]));
        if (matches.length !== 1) fail("Un produit commandé ne peut pas être rattaché sans ambiguïté au catalogue.", 409);
        row = matches[0];
      }
      const name = text(row.values?.[nameColumn]), rowCode = codeColumn ? text(row.values?.[codeColumn]) : "";
      const total = totals.get(row.id) || { rowId: row.id, name, code: rowCode, quantity: 0 };
      total.quantity = round(total.quantity + quantity); totals.set(row.id, total);
      const pharmacyName = text(response.pharmacyName), owner = text(response.pharmacyId || pharmacyName);
      if (!owner || !pharmacyName) fail("Une réponse ne contient pas une identité pharmacie complète.", 409);
      owners.add(owner); details.push({ rowId: row.id, name, code: rowCode, quantity, pharmacyName });
    }
    const rows = [...totals.values()].sort((a, b) => a.rowId.localeCompare(b.rowId));
    if (!rows.length) fail("Aucune quantité commandée à transmettre.");
    details.sort((a, b) => a.pharmacyName.localeCompare(b.pharmacyName) || a.rowId.localeCompare(b.rowId));
    return { rows, details, pharmacyCount: owners.size, quantityTotal: round(rows.reduce((sum, r) => sum + r.quantity, 0)), sourceHash: hash({ rows, details, closed: c.closed, draft: c.draft }) };
  }
  function openingError(orders) {
    const state = read();
    for (const c of orders) if ((c.opcoRef || c.laboRef) && c.sourceCircuit === "centrale" && !c.draft && !c.closed) {
      const p = state.pricing[key(c.id)];
      if (!p || p.status !== "applied" || p.appliedTemplateHash !== hash(c.template)) return "Les prix de cession HT de la centrale doivent être validés et appliqués avant l’ouverture de la campagne « " + c.title + " ».";
    }
    return "";
  }
  function incoming(base, next) {
    if (base?.sourceCircuit === "centrale") {
      const state = read(), p = state.pricing[key(base.id)];
      if (p?.status === "applied") {
        if (hash(next.template) === hash(p.originalTemplate) || hash(next.template) === p.appliedTemplateHash) next.template = base.template;
        else { next.draft = true; p.status = "needs_review"; audit(state, "bridge", "supplier_catalogue_changed", base.id); write(state); }
      }
    }
    return next;
  }
  async function handle(request, response, url) {
    let pathname; try { pathname = decodeURIComponent(url.pathname); } catch { pathname = url.pathname; }
    if (pathname.startsWith("/data/opco-workflow")) { deps.sendJson(response, 404, { error: "Introuvable" }); return true; }
    if (!pathname.startsWith("/api/opco-workflow")) return false;
    if (!deps.requireAdmin(request, response)) return true;
    try {
      const actor = text(deps.principal(request)?.email || deps.principal(request)?.name || deps.principal(request)?.id || "admin");
      if (pathname === "/api/opco-workflow/file" && request.method === "GET") {
        const entry = read().dispatch[text(url.searchParams.get("id"), 100)];
        if (!entry) fail("Transmission introuvable.", 404);
        const detail = url.searchParams.get("detail") === "1"; if (detail && !entry.includeDetail) fail("Détail pharmacie non prévu dans cette transmission.", 403);
        response.writeHead(200, { "content-type": "application/vnd.ms-excel; charset=utf-8", "content-disposition": 'attachment; filename="' + (detail ? "dispatch-pharmacies-" : "quantites-") + entry.id + '.xls"', "cache-control": "private, no-store", "x-content-type-options": "nosniff" });
        response.end(workbook(detail ? entry.details : entry.rows, detail)); return true;
      }
      if (pathname !== "/api/opco-workflow") fail("Route introuvable.", 404);
      if (request.method === "GET") {
        const c = campaign(text(url.searchParams.get("campaignId"), 200)), state = read();
        let changed = false;
        for (const d of Object.values(state.dispatch)) if (d.status === "sending" && d.runId !== runId) { d.status = "delivery_unknown"; d.error = "Le serveur a redémarré pendant l’envoi : vérifiez la messagerie avant toute autre transmission."; changed = true; }
        const p = state.pricing[key(c.id)];
        if (p?.status === "applying" && p.appliedTemplateHash === hash(c.template)) { p.status = "applied"; changed = true; }
        if (changed) write(state);
        deps.sendJson(response, 200, publicState(c, state)); return true;
      }
      if (request.method !== "POST") fail("Méthode non autorisée.", 405);
      const body = JSON.parse((await deps.readBody(request)) || "{}"), c = campaign(text(body.campaignId, 200)), state = read();
      if (body.action === "classify") {
        if (!c.draft || !["centrale", "precommande"].includes(body.sourceCircuit)) fail("Le type se renseigne sur une campagne en brouillon.");
        const orders = deps.readOrders(); orders.find(x => x.id === c.id).sourceCircuit = body.sourceCircuit; deps.writeOrders(orders);
        audit(state, actor, "classify_" + body.sourceCircuit, c.id); write(state); deps.sendJson(response, 200, { ok: true }); return true;
      }
      if (body.action === "pricing_save") {
        if (!c.draft && !c.closed) fail("Repassez la campagne en brouillon avant de modifier les prix.", 409);
        if (c.sourceCircuit !== "centrale") fail("Les prix/marges concernent le circuit centrale.");
        const previous = state.pricing[key(c.id)]; if (Number(body.revision) !== (previous?.revision || 0)) fail("Les tarifs ont été modifiés. Rechargez.", 409);
        if (!Array.isArray(body.rows) || body.rows.length !== c.template.rows.length) fail("Renseignez une ligne par produit du catalogue.");
        const rows = [], seen = new Set();
        for (const r of body.rows) { const row = c.template.rows.find(x => x.id === r.rowId); if (!row || seen.has(row.id)) fail("Produit inconnu ou dupliqué."); seen.add(row.id); rows.push({ rowId: row.id, costHT: amount(r.costHT), saleHT: amount(r.saleHT) }); }
        const priceColumn = text(body.priceColumn, 200); if (!c.template.columns.includes(priceColumn)) fail("Choisissez la colonne tarif à remplacer par le prix de cession HT.");
        state.pricing[key(c.id)] = { revision: (previous?.revision || 0) + 1, status: "draft", rows, priceColumn, sourceHash: hash(c.template), originalTemplate: previous?.originalTemplate || c.template, updatedBy: actor, updatedAt: new Date().toISOString() };
        audit(state, actor, "pricing_draft", c.id); write(state); deps.sendJson(response, 200, { ok: true, ...publicState(c, state) }); return true;
      }
      if (body.action === "pricing_apply") {
        const p = state.pricing[key(c.id)]; if (!p || Number(body.revision) !== p.revision || c.sourceCircuit !== "centrale") fail("Tarifs absents ou modifiés. Rechargez.", 409);
        if (p.status === "applied" && p.appliedTemplateHash === hash(c.template)) { deps.sendJson(response, 200, { ok: true, existing: true }); return true; }
        if (p.sourceHash !== hash(c.template)) fail("Le catalogue a changé. Rechargez et revérifiez les tarifs.", 409);
        if (p.rows.some(r => r.costHT === null || r.costHT <= 0 || r.saleHT === null)) fail("Confirmez un coût d’achat HT supérieur à zéro et un prix de cession HT pour chaque produit.");
        if (p.rows.some(r => r.saleHT < r.costHT) && body.confirmBelowCost !== true) fail("Un prix est inférieur au coût d’achat : confirmation explicite requise.");
        const template = JSON.parse(JSON.stringify(c.template)), publicColumn = "Prix HT";
        if (template.columns.includes(publicColumn) && p.priceColumn !== publicColumn) fail("Une autre colonne Prix HT existe déjà : choisissez-la ou corrigez le catalogue.");
        template.columns = template.columns.map(col => col === p.priceColumn ? publicColumn : col);
        template.rows = template.rows.map(row => { const r = p.rows.find(x => x.rowId === row.id), values = { ...row.values }; delete values[p.priceColumn]; values[publicColumn] = String(r.saleHT); return { ...row, values }; });
        p.priceColumn = publicColumn; p.status = "applying"; p.appliedTemplateHash = hash(template); p.appliedBy = actor; p.appliedAt = new Date().toISOString(); write(state);
        const orders = deps.readOrders(); orders.find(x => x.id === c.id).template = template; deps.writeOrders(orders);
        const latest = read(); latest.pricing[key(c.id)].status = "applied"; audit(latest, actor, "pricing_applied", c.id); write(latest); deps.sendJson(response, 200, { ok: true }); return true;
      }
      if (body.action === "dispatch_prepare") {
        if (c.draft || !c.closed) fail("Clôturez la campagne publiée avant de préparer la transmission des quantités.");
        const to = text(body.to, 320).toLowerCase(); if (to && !/^[^\s,@;<>]+@[^\s,@;<>]+\.[^\s,@;<>]+$/.test(to)) fail("Renseignez une seule adresse e-mail destinataire valide.");
        const snap = snapshot(c), includeDetail = body.includeDetail === true, message = text(body.message), recipientType = body.recipientType === "grossiste" ? "grossiste" : "laboratoire";
        const id = "dispatch_" + hash([c.id, snap.sourceHash, to, includeDetail, message, recipientType]).slice(0, 32);
        if (!state.dispatch[id]) { state.dispatch[id] = { id, campaignId: c.id, title: c.title, ...snap, to, includeDetail, message, recipientType, status: "prepared", createdAt: new Date().toISOString(), preparedBy: actor }; audit(state, actor, "dispatch_prepared", c.id); write(state); }
        deps.sendJson(response, 200, { ok: true, transmission: state.dispatch[id] }); return true;
      }
      if (body.action === "dispatch_send") {
        const id = text(body.id, 100), d = state.dispatch[id]; if (!d || d.campaignId !== c.id) fail("Transmission introuvable.", 404);
        if (d.status === "sent") { deps.sendJson(response, 200, { ok: true, existing: true, transmission: d }); return true; }
        const duplicate = Object.values(state.dispatch).find(x => x.id !== id && x.campaignId === c.id && x.sourceHash === d.sourceHash && x.to === d.to && ["sent", "sending", "delivery_unknown"].includes(x.status));
        if (duplicate) fail("Ce récapitulatif a déjà été transmis ou son envoi est en cours/incertain pour ce destinataire. Vérifiez l’historique avant toute nouvelle transmission.", 409);
        if (d.status !== "prepared" || sending.has(id)) fail(d.status === "sending" ? "Envoi déjà en cours." : "Résultat d’envoi incertain : vérifiez la messagerie, aucun renvoi automatique.", 409);
        if (body.confirmation !== "TRANSMETTRE") fail("Confirmez explicitement le destinataire et les fichiers avant transmission.");
        if (!d.to) fail("Renseignez d’abord l’adresse destinataire puis préparez à nouveau la transmission.");
        if (!deps.mailConfigured()) fail("Le service d’envoi n’est pas configuré. Les fichiers restent téléchargeables.", 503);
        if (c.draft || !c.closed || snapshot(c).sourceHash !== d.sourceHash) fail("Les commandes ou la campagne ont changé. Préparez un nouveau récapitulatif.", 409);
        sending.add(id); d.status = "sending"; d.runId = runId; d.startedAt = new Date().toISOString(); d.sentBy = actor; write(state);
        try {
          const attachments = [{ filename: "quantites-" + id + ".xls", content: workbook(d.rows, false) }];
          if (d.includeDetail) attachments.push({ filename: "dispatch-pharmacies-" + id + ".xls", content: workbook(d.details, true) });
          await deps.deliver({ to: d.to, from: "ne_pas_repondre@soguasphar.com", fromName: "SOGUASPHAR", subject: "Quantités confirmées — " + d.title, text: "Campagne : " + d.title + "\n" + d.message + "\nQuantité totale : " + d.quantityTotal, html: "<p>Campagne : <strong>" + escape(d.title) + "</strong></p><p>" + escape(d.message).replace(/\n/g, "<br>") + "</p><p>Quantité totale : " + escape(d.quantityTotal) + "</p>", attachments });
          const latest = read(); latest.dispatch[id].status = "sent"; latest.dispatch[id].sentAt = new Date().toISOString(); audit(latest, actor, "dispatch_sent", c.id); write(latest); deps.sendJson(response, 200, { ok: true, transmission: latest.dispatch[id] });
        } catch (e) {
          const latest = read(); latest.dispatch[id].status = "delivery_unknown"; latest.dispatch[id].error = "Le service n’a pas confirmé le résultat : vérifiez la messagerie avant toute autre transmission."; write(latest); deps.sendJson(response, 502, { error: latest.dispatch[id].error, status: "delivery_unknown" });
        } finally { sending.delete(id); }
        return true;
      }
      fail("Action inconnue.", 400);
    } catch (e) { deps.sendJson(response, e.status || 500, { error: e.status ? e.message : "Traitement indisponible. Aucune transmission automatique n’a été relancée." }); return true; }
  }
  handle.openingError = openingError; handle.incoming = incoming;
  return handle;
};
module.exports.margin = margin;
