'use client';
import {useState} from 'react';
import {Icon} from './demo';
import images from './course-images.json';
import {staticPoster} from './posters';
const sectors=[
{id:'medecine',name:'Médecine',desc:'Anatomie, physiologie et sciences biomédicales',img:'medical-student',fallback:'medical-student',icon:'heart'},
{id:'sciences',name:'Sciences',desc:'Biologie, chimie, physique et environnement',img:'atom',fallback:'knowledge-world',icon:'atom'},
{id:'ingenierie',name:'Ingénierie',desc:'Mécanique, énergie et technologies',img:'gear',fallback:'knowledge-world',icon:'gear'},
{id:'informatique',name:'Informatique',desc:'Algorithmes, programmation et numérique',img:'code',fallback:'knowledge-world',icon:'code'},
{id:'mathematiques',name:'Mathématiques',desc:'Calcul, géométrie et raisonnement',img:'math',fallback:'children-discovery',icon:'math'},
{id:'langues',name:'Langues & culture',desc:'Expression, lecture et découverte du monde',img:'book',fallback:'children-discovery',icon:'book'}];
const catalog=[
['medecine',1,'heart','Le cœur et la circulation sanguine','Anatomie et physiologie cardiovasculaire','heart'],
['medecine',1,'lungs','Les poumons et la respiration','Anatomie du système respiratoire','water'],
['medecine',1,'brain','Le cerveau et le système nerveux','Introduction aux neurosciences','spark'],
['medecine',1,'skeleton','Le squelette humain','Les os et les articulations','layers'],
['medecine',1,'kidney','Les reins et la filtration','Introduction au système urinaire','water'],
['medecine',1,'dna','L’ADN et la génétique','Les bases de la biologie cellulaire','dna'],
['medecine',2,'cell','La cellule humaine','Structures et organites','atom'],
['medecine',2,'muscle','Les muscles et le mouvement','Physiologie musculaire','gear'],
['medecine',3,'heart','Physiologie cardiovasculaire avancée','Approfondissement prévu','heart'],
['sciences',1,'water','Le cycle de l’eau','Évaporation et précipitations','water'],
['sciences',1,'atom','Les atomes et les molécules','Structure de la matière','atom'],
['sciences',2,'dna','L’ADN et la génétique','Biologie moléculaire','dna'],
['sciences',2,'physics','Les forces et le mouvement','Introduction à la mécanique','atom'],
['sciences',3,'earth','Notre planète Terre','Environnement et géosciences','globe'],
['ingenierie',1,'gear','Mécanismes industriels','Comprendre les systèmes mécaniques','gear'],
['ingenierie',2,'physics','Énergie et mouvement','Applications de la physique','atom'],
['ingenierie',3,'gear','Maintenance industrielle','Fiabilité des équipements','gear'],
['informatique',1,'code','Initiation à la programmation','Logique et code','code'],
['informatique',2,'algorithm','Introduction aux algorithmes','Résolution de problèmes','code'],
['informatique',3,'code','Architecture logicielle','Conception des applications','layers'],
['mathematiques',1,'math','Les fonctions mathématiques','Représentation graphique','math'],
['mathematiques',2,'math','Géométrie et modélisation','Représentations visuelles','math'],
['mathematiques',3,'math','Analyse mathématique','Approfondissement prévu','math'],
['langues',1,'book','La lecture et le récit','Comprendre une histoire','book'],
['langues',2,'earth','Cultures et civilisations','Découvrir le monde','globe'],
['langues',3,'book','Expression et argumentation','Structurer les idées','book']
];
const episodes=[{n:1,title:'Introduction à l’anatomie du cœur',img:'heart',desc:'Découvrir la structure générale du cœur. Vidéo à venir.'},{n:2,title:'Les cavités et les valves cardiaques',img:'heart-section',desc:'Comprendre le rôle des quatre cavités et des valves. Vidéo à venir.'},{n:3,title:'Le fonctionnement du cœur et la circulation sanguine',img:'circulation',desc:'Exemple vidéo pédagogique fourni pour le prototype.',url:'https://drive.google.com/file/d/1nG5Clfx_Dz1rY-s81wvphw-Axas9-VKi/preview',external:'https://drive.google.com/file/d/1nG5Clfx_Dz1rY-s81wvphw-Axas9-VKi/view?usp=drive_link'},{n:4,title:'Synthèse et révision',img:'heart-review',desc:'Fiche et vidéo de révision prévues.'}];
const fallbackBySector={medecine:'medical-student',sciences:'knowledge-world',ingenierie:'knowledge-world',informatique:'knowledge-world',mathematiques:'children-discovery',langues:'children-discovery'};
function Poster({id,fallback='knowledge-world',alt='',className='',credit=true}){const asset=images[id];return <div className={'poster '+className}><img src={asset?.path||staticPoster(id)||'/assets/'+fallback+'.webp'} alt={alt} loading="lazy"/>{asset&&credit&&<a className="image-credit" href={asset.source} target="_blank" rel="noreferrer" title={asset.credit+' · '+asset.license}>Source image ↗</a>}</div>}
export default function LearningCatalog({done=[],onComplete=()=>{},onStudio=()=>{}}){const [sector,S]=useState(''),[level,L]=useState(0),[course,C]=useState(null),[episode,E]=useState(null),[query,Q]=useState('');
const selected=sectors.find(s=>s.id===sector),filtered=catalog.filter(c=>(!sector||c[0]===sector)&&(!level||c[1]===level)&&(!query||c[3].toLowerCase().includes(query.toLowerCase()))),isHeart=course?.[0]==='medecine'&&course?.[1]===1&&course?.[2]==='heart';
function chooseSector(id){S(id);L(0);C(null);E(null);Q('')}
function chooseLevel(n){L(n);C(null);E(null)}
function chooseCourse(c){C(c);E(null)}
return <section className="learning-catalog" id="learning-catalog"><div className="section-head"><div><span className="eyebrow">NOETIVIA LEARNING · BIBLIOTHÈQUE</span><h2>Explorez les parcours pédagogiques</h2></div><span className="demo-pill">6 secteurs · 3 niveaux · {catalog.length} fiches</span></div><div className="learning-crumb"><button onClick={()=>chooseSector('')}>Secteurs</button>{selected&&<><span>›</span><button onClick={()=>chooseLevel(0)}>{selected.name}</button></>}{level>0&&<><span>›</span><button onClick={()=>{C(null);E(null)}}>Niveau {level}</button></>}{course&&<><span>›</span><button onClick={()=>E(null)}>{course[3]}</button></>}{episode&&<><span>›</span><strong>Épisode {episode.n}</strong></>}</div>
{!sector&&<><p>Choisissez votre secteur d’apprentissage. Les fiches et visuels illustrent le catalogue cible ; les vidéos disponibles sont identifiées.</p><div className="sector-grid">{sectors.map(s=><article className="learning-card" key={s.id}><Poster id={s.img} fallback={s.fallback} alt={'Illustration '+s.name}/><div className="learning-card-body"><span className="metric-icon"><Icon name={s.icon}/></span><h3>{s.name}</h3><p>{s.desc}</p><button className="primary" onClick={()=>chooseSector(s.id)}>Explorer le secteur →</button></div></article>)}</div></>}
{selected&&!level&&<><div className="learning-banner"><Poster id={selected.img} fallback={selected.fallback} alt={selected.name}/><div><span className="tag">PARCOURS</span><h2>{selected.name}</h2><p>{selected.desc}</p></div></div><h2>Choisissez votre niveau</h2><div className="sector-grid levels">{[1,2,3].map(n=><article className="learning-card" key={n}><Poster id={selected.img} fallback={selected.fallback} alt={'Illustration '+selected.name+' niveau '+n}/><div className="learning-card-body"><span className="tag">NIVEAU 0{n}</span><h3>{['Fondamentaux','Approfondissement','Avancé'][n-1]}</h3><p>{catalog.filter(c=>c[0]===sector&&c[1]===n).length} fiches de cours</p><button className="primary" onClick={()=>chooseLevel(n)}>Niveau {n} →</button></div></article>)}</div></>}
{selected&&level>0&&!course&&<><div className="section-head"><h2>{selected.name} · Niveau {level}</h2><input aria-label="Rechercher un cours" placeholder="Rechercher un cours..." value={query} onChange={e=>Q(e.target.value)}/></div><div className="sector-grid">{filtered.map((c,i)=><article className="learning-card" key={c[3]}><Poster id={c[2]} fallback={fallbackBySector[sector]} alt={'Illustration '+c[3]}/><div className="learning-card-body"><span className="tag">LEÇON {String(i+1).padStart(2,'0')}</span><h3>{c[3]}</h3><p>{c[4]}</p><span className="demo-pill">{c[0]==='medecine'&&c[1]===1&&c[2]==='heart'?'1 vidéo disponible · 4 épisodes':'Fiche de démonstration'}</span><button className="primary" onClick={()=>chooseCourse(c)}>Ouvrir la leçon →</button></div></article>)}</div>{!filtered.length&&<p>Aucun cours ne correspond.</p>}</>}
{course&&<><div className="learning-banner"><Poster id={course[2]} fallback={fallbackBySector[sector]} alt={course[3]}/><div><span className="tag">{selected.name} · Niveau {level}</span><h2>{course[3]}</h2><p>{course[4]}</p>{isHeart&&<span className="demo-pill">4 épisodes · 1 vidéo intégrée</span>}</div></div>{isHeart?<div className="lesson-layout"><article className="lesson-player">{episode?.url?<><span className="tag">ÉPISODE 0{episode.n} · VIDÉO</span><h2>{episode.title}</h2><iframe src={episode.url} title={episode.title} allow="autoplay; fullscreen; encrypted-media" allowFullScreen/><p>Vidéo fournie pour la démonstration. Si la lecture intégrée ne fonctionne pas, ouvrez-la dans Drive.</p><a className="external-video" href={episode.external} target="_blank" rel="noreferrer">Ouvrir la vidéo originale ↗</a><button className="primary" onClick={()=>onComplete('heart-ep3')}>{done.includes('heart-ep3')?'✓ Épisode terminé':'Marquer comme terminé'}</button></>:<><Poster id={episode?.img||'heart'} fallback="medical-student" alt={episode?.title||course[3]}/><h2>{episode?.title||'Bienvenue dans votre leçon'}</h2><p>{episode?.desc||'Choisissez un épisode. L’épisode 3 contient la vidéo de démonstration.'}</p>{!episode&&<button className="primary" onClick={()=>E(episodes[2])}>Voir l’épisode 3 →</button>}</>}</article><aside className="episode-list"><h3>Les épisodes de la leçon</h3>{episodes.map(e=><button key={e.n} className={'episode-item '+(episode?.n===e.n?'chosen':'')} onClick={()=>E(e)}><Poster id={e.img} fallback="medical-student" alt="" credit={false}/><span><small>ÉPISODE 0{e.n}</small><strong>{e.title}</strong><small>{e.url?(done.includes('heart-ep3')?'✓ Terminé':'▶ Vidéo disponible'):'Image fixe · À venir'}</small></span></button>)}</aside></div>:<article><Poster id={course[2]} fallback={fallbackBySector[sector]} alt={course[3]}/><h3>Fiche de démonstration</h3><p>Le contenu vidéo de cette leçon est prévu. Testez le studio IA avec ce sujet.</p><button onClick={()=>onStudio(course[3])}>Tester AI Studio →</button></article>}</>}
</section>}
