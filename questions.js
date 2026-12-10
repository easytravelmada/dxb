// Questions — partagées par index.html (formulaire) et fiche.html (fiche client PDF)
window.QV = (() => {
const WA = '261387163898';
const CODES = [['+261','Madagascar'],['+971','Émirats arabes unis'],['+33','France'],['+230','Maurice'],['+262','La Réunion / Mayotte'],['+269','Comores'],['+248','Seychelles'],['+32','Belgique'],['+41','Suisse'],['+1','Canada / USA'],['+27','Afrique du Sud'],['+86','Chine'],['autre','Autre pays']];
const RYTHME = [['Cool','Beaucoup de repos, quelques belles sorties.'],['Équilibré','Des visites le matin, du temps pour soi l’après-midi.'],['À fond','On veut tout voir, du matin jusqu’au soir !']];
const STYLE = [['100 % bons plans','Le meilleur de Dubaï sans exploser le budget.'],['Plutôt bons plans','Malin, avec un ou deux petits plaisirs.'],['Équilibré','Un bon mélange de bons plans et de moments d’exception.'],['Plutôt confort','On se fait plaisir, avec quelques expériences haut de gamme.'],['Luxe et exclusif','Le Dubaï cinq étoiles, sans compromis.']];
// k: text | cards (un choix, passe tout seul) | chips (plusieurs choix) | tiles (photos) | when | range | area | contact
const Q = [
 {id:'nom',g:'Le voyageur',s:'Nom',k:'text',img:'plage.jpg',t:()=>'Pour commencer, comment vous appelez-vous ?',ph:'Prénom et nom',req:1},
 {id:'avec',g:'Le voyageur',s:'Voyage',k:'cards',img:'jetski.jpg',t:A=>`Enchantée${A.nom?', '+A.nom.split(' ')[0]:''} ! Avec qui partez-vous ?`,o:[['En couple','À deux, en amoureux'],['En famille','Avec les enfants'],['Entre amis','En bande'],['Seul(e)','En solo, à mon rythme']],extra:{on:'En famille',ph:'Âge des enfants (ex : 5 et 9 ans)'},r:{'En couple':'Dubaï à deux, c’est magique.','Entre amis':'Ça promet de beaux souvenirs !','Seul(e)':'Le solo à Dubaï, c’est simple et sûr.'}},
 {id:'quand',g:'Le séjour',s:'Dates',k:'when',img:'palm.jpg',t:()=>'Quand rêvez-vous de partir ?',ph:'Ex : fin mars, vacances de Pâques…'},
 {id:'premiere',g:'Le séjour',s:'1re fois à Dubaï',k:'cards',img:'burj.jpg',t:()=>'C’est votre première fois à Dubaï ?',o:[['Oui, première fois','Tout est à découvrir'],['Non, j’y suis déjà allé(e)','Je veux voir autre chose']],r:{'Oui, première fois':'Vous allez adorer, on vous montre l’essentiel.','Non, j’y suis déjà allé(e)':'On vous prépare des pépites hors des sentiers battus.'}},
 {id:'occasion',g:'Le séjour',s:'Occasion',k:'chips',img:'jardin.jpg',t:()=>'C’est pour quelle occasion ?',h:'Plusieurs choix possibles',o:['Vacances','Anniversaire','Lune de miel','Découverte','Shopping','Repos','Autre événement'],extra:{on:'Autre événement',ph:'Lequel ?'}},
 {id:'envies',g:'Les envies',s:'Envies',k:'tiles',t:()=>'Qu’est-ce qui vous fait rêver ?',h:'Touchez toutes les photos qui vous parlent',o:[['palm','Monuments et panoramas'],['desert','Désert et safari'],['jetski','Mer et sensations fortes'],['plage','Plage, beach clubs et brunchs'],['shopping','Shopping'],['souk','Vieux Dubaï et souks'],['jardin','Parcs et jardins'],['photo','Shooting photo et souvenirs']]},
 {id:'rythme',g:'Les envies',s:'Rythme',k:'range',img:'quad.jpg',t:()=>'Quel rythme sur place ?',L:RYTHME,def:1},
 {id:'style',g:'Les envies',s:'Style',k:'range',img:'shopping.jpg',t:()=>'Bons plans ou grand luxe ?',L:STYLE,def:2},
 {id:'groupe',g:'Les envies',s:'Groupe ou privé',k:'cards',img:'desert.jpg',t:()=>'Pour les activités, vous préférez…',o:[['En groupe','Convivial et économique'],['En privé','Sur mesure et intimiste'],['Un mélange des deux','Selon les activités']]},
 {id:'budget',g:'Budget et organisation',s:'Budget / pers.',k:'cards',img:'souk.jpg',t:()=>'Votre budget sur place, par personne ?',h:'Hors vols et hôtel',o:[['Moins de 500 €',''],['500 à 1 000 €',''],['1 000 à 2 000 €',''],['Plus de 2 000 €',''],['Pas encore défini','On en parle ensemble']]},
 {id:'resa',g:'Budget et organisation',s:'Réservations',k:'cards',img:'plage.jpg',t:()=>'Vols et hôtel, c’est déjà réservé ?',o:[['Tout est réservé','Vols et hôtel'],['Seulement les vols','Il manque l’hôtel'],['Rien encore','On peut s’en occuper']],extra:{on:['Tout est réservé','Seulement les vols'],ph:'Quartier ou hôtel, si vous le connaissez (facultatif)',opt:1},r:{'Rien encore':'Parfait, on peut tout organiser pour vous.'}},
 {id:'accomp',g:'Budget et organisation',s:'Accompagnement',k:'cards',img:'burj.jpg',t:()=>'Jusqu’où voulez-vous qu’on vous accompagne ?',o:[['Itinéraire sur mesure','On vous conseille, vous réservez'],['Organisation complète','On réserve tout pour vous'],['Tout compris + présence sur place','Notre équipe vous suit pendant le séjour']]},
 {id:'mot',g:'Budget et organisation',s:'Un dernier mot',k:'area',img:'photo.jpg',t:()=>'Un dernier mot ?',h:'Un incontournable, une chose à éviter, un régime alimentaire, une question… (facultatif)',ph:'Ex : je veux voir Burj Khalifa au coucher du soleil, j’ai le vertige, nous mangeons halal…'},
 {id:'tel',g:'Contact',s:'WhatsApp',k:'contact',img:'jardin.jpg',t:A=>`Dernière étape${A.nom?', '+A.nom.split(' ')[0]:''}\u00a0: où vous envoyer votre proposition\u00a0?`,req:1}
];
const G = [...new Set(Q.map(q => q.g))];
const S = G.map(g => ({t:g, q:Q.filter(q => q.g === g)}));
const has = (A, id, v) => { const x = A[id]; return Array.isArray(x) ? x.includes(v) : x === v; };
const showExtra = (A, q) => !!q.extra && [].concat(q.extra.on).some(v => has(A, q.id, v));
const code = A => A.tel_c === 'autre' ? (A.tel_o || '').replace(/^\+?/, '+') : (A.tel_c || '');
const phone = A => { const n = (A.tel || '').replace(/[^\d]/g, '').replace(/^0+/, ''); return n ? `${code(A)} ${n}`.trim() : ''; };
function val(A, q) {
  if (q.k === 'contact') return phone(A) + (A.email ? ` · ${A.email}` : '');
  if (q.k === 'when') { const n = +A.nuits || 0; return [A.quand, n ? `${n} nuits` : ''].filter(Boolean).join(' · '); }
  if (q.k === 'range') { const i = A[q.id]; return i === undefined || i === '' ? '' : q.L[+i][0]; }
  let v = A[q.id]; if (Array.isArray(v)) v = v.join(', ');
  if (showExtra(A, q) && A[q.id + '_x']) v += ` (${A[q.id + '_x']})`;
  return v || '';
}
const b64 = u8 => { let s = ''; for (const c of u8) s += String.fromCharCode(c); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64 = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); const b = atob(s); return Uint8Array.from(b, c => c.charCodeAt(0)); };
// Format court : les choix sont envoyés comme des numéros, pas comme du texte
const optLabel = (q, o) => Array.isArray(o) ? (q.k === 'tiles' ? o[1] : o[0]) : o;
function compact(A) {
  const D = [2, A._d || ''], X = {};
  Q.forEach((q, n) => {
    const L = (q.o || []).map(o => optLabel(q, o));
    let v = null;
    if (q.k === 'text' || q.k === 'area') v = A[q.id] || '';
    else if (q.k === 'cards') { const k = L.indexOf(A[q.id]); v = k < 0 ? null : k; }
    else if (q.k === 'chips' || q.k === 'tiles') v = L.reduce((m, l, k) => (A[q.id] || []).includes(l) ? m | (1 << k) : m, 0);
    else if (q.k === 'range') v = A[q.id] ?? null;
    else if (q.k === 'when') v = [A.quand || '', A.nuits || 0];
    else if (q.k === 'contact') v = [A.tel_c || '', A.tel_o || '', A.tel || '', A.email || ''];
    D.push(v);
    if (q.extra && A[q.id + '_x']) X[n] = A[q.id + '_x'];
  });
  if (Object.keys(X).length) D.push(X);
  return D;
}
function expand(D) {
  if (!Array.isArray(D)) return D;
  const A = {_d: D[1]}, X = D[Q.length + 2] || {};
  Q.forEach((q, n) => {
    const v = D[n + 2], L = (q.o || []).map(o => optLabel(q, o));
    if (q.k === 'text' || q.k === 'area') A[q.id] = v || '';
    else if (q.k === 'cards') A[q.id] = v == null ? '' : L[v];
    else if (q.k === 'chips' || q.k === 'tiles') A[q.id] = L.filter((l, k) => v & (1 << k));
    else if (q.k === 'range') A[q.id] = v ?? '';
    else if (q.k === 'when') { A.quand = v[0]; A.nuits = v[1]; }
    else if (q.k === 'contact') [A.tel_c, A.tel_o, A.tel, A.email] = v;
    if (X[n]) A[q.id + '_x'] = X[n];
  });
  return A;
}
async function pack(obj) {
  const raw = new TextEncoder().encode(JSON.stringify(obj));
  let best = 'j' + b64(raw);
  if (window.CompressionStream) {
    try { const out = await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer(); const z = 'z' + b64(new Uint8Array(out)); if (z.length < best.length) best = z; } catch (e) {}
  }
  return best;
}
async function unpack(str) {
  const kind = str[0], u8 = unb64(str.slice(1));
  if (kind === 'z') { const out = await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer(); return JSON.parse(new TextDecoder().decode(out)); }
  return JSON.parse(new TextDecoder().decode(u8));
}
return { WA, CODES, Q, S, has, showExtra, val, phone, pack, unpack, compact, expand };
})();
