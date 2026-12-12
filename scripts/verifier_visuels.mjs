import {readFileSync} from 'node:fs';
import {createContext, runInContext} from 'node:vm';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const scripts=[...html.matchAll(/<script(?![^>]*type="application\/json")(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length,2,'Script du site et quiz autonome intégrés attendus.');
const src=scripts[0][1];
const start=src.indexOf('function visualBox(');
const stop=src.indexOf('function lessonContent(si,ii)',start);
assert.ok(start>=0&&stop>start,'Outils de dessin ou fonction de cours introuvables.');

const ctx=createContext({esc:value=>String(value).replace(/[&<>"']/g,ch=>({
 '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
})[ch])});
runInContext(src.slice(start,stop),ctx,{filename:'illustrations.js',timeout:5000});
assert.equal(typeof ctx.diagramFor,'function','Fonction de correspondance notion / illustration manquante.');
const data=JSON.parse(html.split('<script id="content-data" type="application/json">')[1].split('</script>')[0]);
const sha=s=>createHash('sha256').update(s).digest('hex');
const visualKeys=new Map(),seen=new Map(),themes=new Set();
let count=0;
for(const [si,section]of data.sections.entries()){
 for(const [ii,item]of section.items.entries()){
  const visual=ctx.diagramFor(si,ii);
  if(!visual)continue; // Certains cours s'expliquent mieux sans image.
  const key=si+':'+ii;
  assert.match(visual,/<figure\b/,'Balise figure absente dans '+item.term);
  assert.match(visual,/<figcaption>/,'Légende absente pour '+item.term);
  assert.ok(/aria-label=/.test(visual),'Description accessible absente pour '+item.term);
  assert.ok(!visual.includes('undefined'),'Texte non défini pour '+item.term);
  assert.ok(!visual.includes('<image '),'Image externe interdite : '+item.term);
  assert.ok(!visual.includes('<script'),'Script interdit : '+item.term);
  const fingerprint=sha(visual);
  assert.ok(!seen.has(fingerprint),'Même illustration réutilisée pour '+key+' et '+seen.get(fingerprint));
  seen.set(fingerprint,key);
  visualKeys.set(key,visual);
  themes.add(si);
  count++;
 }
}
assert.ok(count>=35,'Seuil minimal indicatif : les illustrations utiles ont-elles disparu ? '+count);

// Contrats de sens : un dessin ne remplace pas la notion par un schéma générique.
const expected={
 '12:13':["T(n) = 3n + 7"],
 '12:14':["16 → 8 → 4 → 2 → 1"],
 '12:15':["Boucles successives"],
 '12:16':["Première case"],
 '12:17':["Entrée"],
 '18:15':["BST équilibré"],
 '18:16':["DFS"],
 '18:17':["Hauteur gauche"],
 '14:20':["Décomposition"],
 '14:21':["Saisie"],
 '14:22':["12 × 2"],
 '14:23':["Données"],
 '14:24':["Initialiser"],
 '18:0':["racine","feuille"],
 '18:1':["parent","NULL"],
 '18:2':["profondeur","hauteur"],
 '18:3':["5 nœuds","3 feuilles"],
 '18:4':["strict","complet"],
 '18:5':["O(log n)","O(n)"],
 '18:6':["préfixe","8"],
 '18:7':["infixe","1"],
 '18:8':["postfixe","8"],
 '18:9':["largeur","niveau"],
 '18:10':["invariant","9"],
 '18:11':["clé 6","gauche"],
 '18:12':["insérer 14","right"],
 '18:13':["successeur","free"],
 '18:14':["postfixe","free"],
 '9:45':['realloc','tmp'],
 '9:50':['free','bloc'],
 '9:54':['memmove','chevauchement'],
 '9:62':['alias','NULL'],
 '16:24':['prev','next','NULL'],
 '16:25':['tmp','next','prev'],
 '16:26':['head','nouveau','prev'],
 '16:27':['droite','nouveau','next'],
 '16:28':['gauche','droite','free(victime)'],
 '16:29':['suite','free(head)','head == NULL'],
 '14:15':['Lire x','Afficher x','Fin'],
 '14:16':['Début ou fin','Entrée / sortie','Décision','Oui','Non'],
 '14:17':['Document','Sous-processus','Annotation','Raccord sur page','Raccord autre page','Base de données'],
 '14:18':['i = 3','i > 0 ?','Afficher i','i--','Oui','Non','Retour au test'],
 '3:0':['4 + 2 + 1','754'],
 '6:3':['Git','staging'],
 '6:6':['pull request','revue'],
 '7:0':['Docker','image'],
 '7:2':['Dockerfile','CMD'],
 '8:7':['compilation C','.o'],
 '8:23':['return','exit(98)','programme'],
 '16:0':["struct point","x et y"],
 '16:2':["p.x","p.y"],
 '16:3':["ptr->x","(*ptr).x"],
 '16:4':["largeur","profondeur"],
 '16:5':[".age","C99"],
 '16:6':["a[1].y","4"],
 '16:7':["p.position.x","struct coord"],
 '16:8':["b.x = 9","a.x"],
 '16:9':["changer(p)","x = 2"],
 '16:10':["changer(&point)","p->x"],
 '16:11':["unsigned int","identifiant"],
 '16:12':["struct animal","animal_t"],
 '16:14':["padding","offsetof"],
 '16:15':["malloc(sizeof *p)","free(p)"],
 '16:16':["suivant = NULL","valeur = 3"],
 '16:17':['Betty','@x:'],
 '16:18':['type incomplet','point p'],
 '9:0':['Adresse, pointeur','*p'],
 '9:1':['Adresse mémoire','0x1000'],
 '9:2':["opérateur &",'&n'],
 '9:3':['déclaration','int *p;'],
 '9:4':['Déréférencer','98'],
 '9:5':['Modifier une valeur','402'],
 '9:6':['p, *p et &p','0x2000'],
 '9:11':['Passage par valeur','n = 42'],
 '9:12':['Passer &n','n = 7'],
 '9:13':['tableau','cinq'],
 '9:14':['indice 4','5e'],
 '9:15':['tableau','pointeur'],
 '9:17':['sizeof(a)','cinq'],
 '9:18':['&a','pointeur'],
 '9:19':['sizeof(int)','a[1]'],
 '9:20':['a[2]','*(a+2)'],
 '9:21':['Holberton','neuf'],
 '9:22':['\\0','O'],
 '9:25':['10','20'],
 '9:26':['tab[2]','6'],
 '9:27':['grille[1][2]','6'],
 '9:28':['temporaire','tmp'],
 '9:29':['inverser','CBA'],
 '9:38':['sizeof(int)','Dix'],
 '9:39':['strlen','12'],
 '9:40':['strcpy','destination'],
 '9:41':['strdup','free'],
 '9:42':['automatique','tas'],
 '9:43':['free','littéral'],
 '9:44':['non initialisé','comportement indéfini']
};
for(const[key,needles]of Object.entries(expected)){
 const view=visualKeys.get(key);
 assert.ok(view,'Schéma indispensable absent pour '+key);
 const searchable=view.replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>');
 for(const term of needles){
  assert.ok(searchable.toLowerCase().includes(term.toLowerCase()),'Schéma '+key+' ne contient pas le concept '+term);
 }
}
// Plusieurs images quasiment identiques ont été retirées volontairement.
for(const key of ['3:1','4:13','6:4','6:8','7:1','7:4','7:5','7:6','8:11','8:12','8:13','8:14','9:8','9:9','9:10','9:16','9:23','9:24','14:4']){
 assert.ok(!visualKeys.has(key),'Illustration répétitive ou inutile encore présente : '+key);
}
assert.ok(html.includes('function diagramFor(si,ii)'),'Dessin non connecté aux cours.');
console.log('Validation : '+count+' fiches illustrées dans '+themes.size+' thèmes, sans schémas identiques, associations contrôlées.');
