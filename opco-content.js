// Modification du texte et des tarifs OPCO sans recréer les lignes de commande.
function updateOpcoContent(campaign, payload) {
  const products = payload.products;
  const template = campaign.template || {};
  const rows = template.rows || [];
  if (!Array.isArray(products) || products.length !== rows.length) throw Error('La liste des produits a changé. Mettez à jour le bon de commande depuis Préco.');
  const columns = template.columns || [];
  const codeKey = columns.find(c => /^(EAN \/ CIP|EAN|CIP)$/i.test(c));
  if (!codeKey && rows.length) throw Error('Colonne EAN/CIP introuvable dans Préco.');
  const used = new Set();
  const nextRows = rows.map(row => {
    const code = String(row.values?.[codeKey] || '').trim();
    const matches = products.map((p,i)=>({p,i})).filter(({p})=>String(p.ean || p.cip || '').trim()===code);
    if (matches.length !== 1 || used.has(matches[0].i)) throw Error('Correspondance produit ambiguë pour '+code+'. Vérifiez les EAN dans Préco.');
    const {p,i}=matches[0];used.add(i);
    for (const key of ['price','discountedPrice']) if (p[key]!=null && (!Number.isFinite(Number(p[key])) || Number(p[key])<0)) throw Error('Prix invalide pour '+code+'.');
    const values={...row.values};
    const money=n=>n==null?'':Number(n).toFixed(2).replace('.',',')+' €';
    if (columns.includes('Désignation')) values['Désignation']=String(p.name || '');
    if (columns.includes('Tarif')) values.Tarif=money(p.discountedPrice??p.price);
    if (columns.includes('Prix de base HT')) values['Prix de base HT']=money(p.price);
    if (columns.includes('Remise Opella €')) values['Remise Opella €']=p.price!=null&&p.discountedPrice!=null?money(Math.round((Number(p.price)-Number(p.discountedPrice))*100)/100):'';
    return {...row,values};
  });
  return {...campaign,title:String(payload.title||campaign.title).trim(),description:String(payload.description??campaign.description??''),pharmacyMessage:String(payload.description??campaign.pharmacyMessage??''),template:{...template,rows:nextRows}};
}
module.exports={updateOpcoContent};
