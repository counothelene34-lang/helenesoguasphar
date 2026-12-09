"use strict";

// Toute décision repose sur la session serveur, jamais sur une identité du navigateur.
module.exports = function createReadAccess({ getPrincipal, sendJson }) {
  const pharmacyRoles = new Set(["pharmacy_admin", "pharmacy_collaborator", "pharmacy_legacy"]);
  function isAdmin(request) {
    return getPrincipal(request)?.role === "soguasphar_admin";
  }
  function requireAdmin(request, response) {
    const user = getPrincipal(request);
    if (user?.role === "soguasphar_admin") return true;
    sendJson(response, user ? 403 : 401, { error: user ? "Accès administrateur requis" : "Connexion administrateur requise" });
    return false;
  }
  function pharmacyScope(request, response, requestedId, requestedName) {
    const user = getPrincipal(request);
    if (!user) { sendJson(response, 401, { error: "Non authentifié" }); return null; }
    if (user.role === "soguasphar_admin") {
      return { id: String(requestedId || ""), name: String(requestedName || "").trim().toLowerCase(), admin: true };
    }
    if (!pharmacyRoles.has(user.role) || !user.pharmacyId || (requestedId && String(requestedId) !== String(user.pharmacyId))) {
      sendJson(response, 403, { error: "Accès refusé" }); return null;
    }
    // Le nom fourni par le client n'autorise jamais un accès ; le nom de session
    // sert seulement à retrouver les anciennes réponses dépourvues d'identifiant.
    return { id: String(user.pharmacyId), name: String(user.pharmacyName || "").trim().toLowerCase(), admin: false };
  }
  function owns(scope, item) {
    if (!scope) return false;
    if (item.pharmacyId) return !!scope.id && String(item.pharmacyId) === scope.id;
    return !!scope.name && String(item.pharmacyName || "").trim().toLowerCase() === scope.name;
  }
  function requirePdf(request, response, name, documents) {
    if (isAdmin(request)) return true;
    const scope = pharmacyScope(request, response);
    if (!scope) return false;
    const allowed = name === scope.id + ".pdf" || (documents || []).some(d => {
      if (!owns(scope, d)) return false;
      const url = String(d.url || d.pdfUrl || "").split("?")[0];
      return url.split("/").pop() === name;
    });
    if (!allowed) sendJson(response, 403, { error: "Accès refusé" });
    return allowed;
  }
  return { isAdmin, requireAdmin, pharmacyScope, owns, requirePdf };
};
