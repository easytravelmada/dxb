// Questions du formulaire — partagées par index.html (formulaire) et fiche.html (fiche client PDF)
window.QV = (() => {
const WA = '261387163898';
const CODES = [['+261','Madagascar'],['+971','Émirats arabes unis'],['+33','France'],['+230','Maurice'],['+262','La Réunion / Mayotte'],['+269','Comores'],['+248','Seychelles'],['+32','Belgique'],['+41','Suisse'],['+1','Canada / USA'],['+27','Afrique du Sud'],['+86','Chine'],['autre','Autre pays']];
const S = [
{t:'Votre projet',img:'plage',l:'Faisons connaissance : qui part, quand, et pour quelle occasion.',q:[
 {id:'nom',s:'Nom',k:'text',t:'Prénom et nom',req:1,ph:'Ex : Hanta Rakoto'},
 {id:'tel',s:'WhatsApp',k:'phone',t:'Votre numéro WhatsApp',req:1,h:'Choisissez d’abord l’indicatif de votre pays'},
 {id:'email',s:'E-mail',k:'text',opt:1,t:'Votre e-mail',ph:'Ex : hanta@gmail.com'},
 {id:'dates',s:'Dates',k:'text',t:'Dates ou période souhaitée, et durée du séjour',ph:'Ex : fin mars, 7 nuits'},
 {id:'avec',s:'Voyage',k:'radio',t:'Avec qui voyagez-vous ?',o:['En couple','En famille','Entre amis','Seul(e)'],extra:{on:'En famille',ph:'Âge des enfants'}},
 {id:'resa',s:'Réservations',k:'radio',t:'Avez-vous déjà réservé vos vols et votre hébergement ?',o:['Oui, tout est réservé','Seulement les vols','Pas encore'],extra:{on:['Oui, tout est réservé','Seulement les vols'],ph:'Quartier ou nom de l’hôtel (si vous le connaissez)'}},
 {id:'premiere',s:'1re fois à Dubaï',k:'radio',t:'Est-ce votre première fois à Dubaï ?',o:['Oui, première découverte','Non, j’y suis déjà allé(e)']},
 {id:'occasion',s:'Occasion',k:'check',t:'Quelle est l’occasion du voyage ?',o:['Vacances','Anniversaire','Lune de miel','Découverte','Shopping','Repos','Événement particulier'],extra:{on:'Événement particulier',ph:'Lequel ?'}}
]},
{t:'Votre style',img:'quad',l:'Votre façon de voyager et votre rythme idéal.',q:[
 {id:'facon',s:'Style',k:'check',col:1,t:'Votre façon de voyager',h:'Plusieurs choix possibles',o:['Découvrir un maximum de lieux incontournables','Prendre le temps et profiter sans courir','Privilégier le luxe et les expériences exclusives','Optimiser le budget avec de bons plans','Sortir des sentiers battus, côté authentique']},
 {id:'rythme',s:'Rythme',k:'radio',col:1,t:'Quel rythme sur place ?',o:['Programme bien rempli','Équilibre entre visites et détente','Surtout du repos, quelques sorties']},
 {id:'moment',s:'Matin ou soir',k:'radio',t:'Plutôt du matin ou du soir ?',o:['Plutôt du matin','Plutôt du soir','Les deux selon les jours']},
 {id:'groupe',s:'Groupe ou privé',k:'radio',col:1,t:'Activités en groupe ou expériences privées ?',o:['En groupe (convivial et économique)','Privées (sur mesure et intimiste)','Un mélange des deux']}
]},
{t:'Vos envies',img:'desert',l:'Ce qui vous fait rêver… et ce que vous préférez éviter.',q:[
 {id:'attire',s:'Envies',k:'tiles',t:'Qu’est-ce qui vous attire le plus à Dubaï ?',h:'Touchez toutes les images qui vous parlent',o:[['palm','Monuments et panoramas'],['desert','Désert et safari'],['jetski','Mer et sensations fortes'],['plage','Plage, beach clubs et brunchs'],['shopping','Shopping'],['souk','Vieux Dubaï et souks'],['jardin','Parcs et jardins'],['photo','Photos et souvenirs']]},
 {id:'absolu',s:'À faire absolument',k:'area',opt:1,t:'Les lieux ou activités à faire absolument',ph:'Ex : Burj Khalifa au coucher du soleil, safari dans le désert…'},
 {id:'eviter',s:'À éviter',k:'area',opt:1,t:'Des activités à éviter ?',ph:'Ex : pas de hauteur, pas de bateau…'},
 {id:'contraintes',s:'Contraintes',k:'area',opt:1,t:'Restrictions alimentaires ou contraintes (mobilité, peur du vide…)',ph:'Ex : halal, végétarien, poussette…'},
 {id:'shooting',s:'Shooting',k:'radio',t:'Un shooting photo ou vidéo pendant le séjour ?',o:['Oui, avec plaisir','Non, merci','À voir selon les options']}
]},
{t:'Votre budget',img:'jetski',l:'Pour vous proposer ce qui compte vraiment pour vous.',q:[
 {id:'budget',s:'Budget / pers.',k:'radio',col:1,t:'Budget sur place par personne (hors vols et hôtel)',o:['Moins de 500 €','Entre 500 € et 1 000 €','Entre 1 000 € et 2 000 €','Plus de 2 000 €','Pas encore défini']},
 {id:'investir',s:'Investir / économiser',k:'area',opt:1,t:'Où mettre plus, où économiser ?',ph:'Ex : je veux un beau dîner, mais économiser sur les transports'},
 {id:'formule',s:'Formule',k:'radio',col:1,t:'Plutôt beaucoup d’activités ou quelques moments d’exception ?',o:['Multiplier les activités accessibles','Miser sur 2 ou 3 expériences d’exception','Un équilibre entre les deux']}
]},
{t:'Notre accompagnement',img:'jardin',l:'Choisissez jusqu’où vous voulez qu’on vous accompagne.',q:[
 {id:'accomp',s:'Accompagnement',k:'check',col:1,t:'Comment souhaitez-vous être accompagné(e) ?',h:'Plusieurs choix possibles',o:['Un itinéraire personnalisé (je réserve moi-même)','L’organisation et la réservation de tout','Un accompagnement et des conseils sur place']},
 {id:'questions',s:'Questions',k:'area',opt:1,t:'Vos questions ou inquiétudes pour ce voyage',ph:'Visa, tenue, budget, sécurité… posez-nous tout !'},
 {id:'souvenirs',s:'3 souvenirs',k:'area',t:'La touche finale : 3 souvenirs que vous voulez ramener de Dubaï',ph:'Ex : voir la ville d’en haut, une nuit dans le désert, une belle photo de famille'}
]}
];
const Q = S.flatMap(s => s.q);
const has = (A, id, v) => { const x = A[id]; return Array.isArray(x) ? x.includes(v) : x === v; };
const showExtra = (A, q) => !!q.extra && [].concat(q.extra.on).some(v => has(A, q.id, v));
const code = A => A.tel_c === 'autre' ? (A.tel_o || '').replace(/^\+?/, '+') : (A.tel_c || '');
const phone = A => { const n = (A.tel || '').replace(/[^\d]/g, '').replace(/^0+/, ''); return n ? `${code(A)} ${n}`.trim() : ''; };
function val(A, q) {
  if (q.k === 'phone') return phone(A);
  let v = A[q.id]; if (Array.isArray(v)) v = v.join(', ');
  if (showExtra(A, q) && A[q.id + '_x']) v += ` (${A[q.id + '_x']})`;
  return v || '';
}
// Encodage compact des réponses pour le lien de la fiche (deflate + base64url)
const b64 = u8 => { let s = ''; for (const c of u8) s += String.fromCharCode(c); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64 = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); const b = atob(s); return Uint8Array.from(b, c => c.charCodeAt(0)); };
async function pack(obj) {
  const raw = new TextEncoder().encode(JSON.stringify(obj));
  if (window.CompressionStream) {
    try { const out = await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer(); return 'z' + b64(new Uint8Array(out)); } catch (e) {}
  }
  return 'j' + b64(raw);
}
async function unpack(str) {
  const kind = str[0], u8 = unb64(str.slice(1));
  if (kind === 'z') { const out = await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer(); return JSON.parse(new TextDecoder().decode(out)); }
  return JSON.parse(new TextDecoder().decode(u8));
}
return { WA, CODES, S, Q, has, showExtra, val, phone, pack, unpack };
})();
