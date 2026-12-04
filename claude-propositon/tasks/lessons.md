# Leçons — Delta Motors (proposition Claude)

2026-11-16 | La « planche-contact » (rangs justifiés, largeur = hauteur × ratio de
chaque photo) est une belle idée de direction mais un mauvais outil de catalogue :
les cartes n'avaient pas la même largeur, les rangs ne s'alignaient pas et le
dernier laissait un trou. Règle : dès qu'une grille sert à comparer des produits,
cadre fixe et colonnes égales (`repeat(auto-fill, minmax(…, 1fr))`), la mise en
page éditoriale se réserve aux blocs qu'on regarde au lieu de comparer.

2026-11-16 | Les 6 véhicules sans photo locale pointaient vers des images
hébergées chez des tiers (constructeurs, revendeurs étrangers). Les six URL
renvoient aujourd'hui 401/403/404 : la page affichait donc six blocs vides sur
des véhicules à 8–20 M FCFA. Règle : ne jamais faire dépendre une vignette de
catalogue d'un domaine tiers ; sans photo maison, afficher les caractéristiques
réelles et une action (« Les photos » sur WhatsApp) plutôt qu'un aplat d'attente.

2026-11-16 | Un compteur construit en concaténant (`esc(label) + ' ' + n`) donne
« Haval 2 », qui se lit comme un nom de modèle, et un pluriel figé donne
« 1 modèles ». Règle : le compteur porte sa propre pastille (fond distinct) et
l'accord passe par un helper `pluriel(n, mot)`, jamais par une chaîne en dur.

2026-11-16 | Vocabulaire : « la planche se recompose » est du mot de designer.
Règle : relire les textes visibles en se demandant si un client du PK4 dirait
la phrase. Les mots de la direction artistique restent dans les commentaires.

2026-11-16 | Les photos du parc sont des recadrages serrés dont le ratio va de 1,17
à 2,57. Dans un cadre fixe en `object-fit: contain`, le véhicule étroit tient par la
hauteur et paraît minuscule, le large tient par la largeur et paraît écrasé : la
grille redevient hétérogène alors que la CSS, elle, est régulière. Règle : homogénéiser
à la source (canevas commun, véhicule centré, échelle normalisée **par la surface** —
ni par la largeur ni par la hauteur), pas dans la feuille de style.

2026-11-16 | Premier réflexe : recadrer `assets/img/parc/` sur place. Erreur — ces
mêmes fichiers servent la vitrine de l'en-tête, la prévisualisation des marques et le
bandeau défilant, qui ont besoin du recadrage serré. Les attributs `width`/`height` de
ces blocs sont devenus faux d'un coup. Règle : avant de transformer un dossier d'images
en place, `grep` tous ses usages ; si deux blocs ont des besoins opposés, produire un
second jeu (`img/grille/`) plutôt que d'arbitrer à l'aveugle.

2026-11-16 | Deux boutons de même couleur et de libellés différents (« WhatsApp » /
« Les photos ») font croire à deux destinations. Règle : une couleur = une destination =
un libellé. Si l'intention change, c'est le message pré-rempli qui change, pas le bouton.

2026-11-16 | Le défilé de la vitrine a d'abord été écrit avec `setInterval` : il
fallait alors mémoriser le temps écoulé pour reprendre au bon endroit après une
pause. Règle : faire avancer le carrousel sur l'`animationend` d'une animation
CSS et le suspendre par `animation-play-state`. La pause devient exacte et il
n'y a plus de compteur à synchroniser. Quand l'indicateur visible est retiré,
garder une « horloge » d'un pixel qui porte la durée — mais sans `opacity: 0`
ni `display: none` : un navigateur peut cesser d'animer un élément ainsi
masqué, et le défilé s'arrêterait pour de bon.

2026-11-16 | Sous `--virtual-time-budget`, Chrome headless termine les animations
CSS instantanément : `animationstart` et `animationend` tombent sur la même
milliseconde. Un test qui attend « 5,2 s par palier » y échoue alors que le site
est correct. Règle : en headless virtuel, tester le mécanisme (quelle animation
est armée, sur quel élément, avec quelle durée déclarée, et ce que fait sa fin)
en émettant soi-même l'événement, pas la durée réelle.

2026-11-16 | Section « La maison » : les trois colonnes partaient pourtant du
même pixel (`align-items: start`). Le décalage venait des tailles de texte —
« PK4 » en t-statement et le titre en t-head n'ont ni la même hauteur de
capitale ni le même interligne, donc des boîtes alignées donnent des lignes
décalées de 12 px. Règle : pour des colonnes de tailles différentes, aligner
sur `align-items: baseline`, qui fait le calcul avec les vraies métriques de
la fonte, plutôt que de corriger au `padding-top` avec un nombre magique à
réajuster à chaque palier de `clamp()`.

2026-11-16 | Dans la même section, la photo carrée grandissait avec la largeur
de la page et laissait jusqu'à 300 px de vide sous le texte. `align-self:
stretch` n'a pas suffi : un élément étiré continue de compter sa hauteur
naturelle dans le calcul du rang. Règle : pour qu'une image cesse de dicter la
hauteur d'un rang, la passer en `position: absolute` dans un porteur en
`flex: 1 1 0; min-height: 0` — et prévoir le cas empilé, où le porteur n'a plus
de voisin pour lui donner sa hauteur et doit reprendre un `aspect-ratio`.

2026-11-16 | Deux sondes de mesure fausses dans la même session : un
inline-block témoin sans `height: 0` mesure le bas de sa boîte et non la ligne
de base, et un test d'empilement fondé sur « les deux colonnes n'ont pas le
même top » se déclenche à tort dès qu'on aligne sur la ligne de base. Règle :
quand une mesure donne un résultat surprenant, suspecter la sonde avant le
site — et vérifier qu'une assertion conditionnelle s'exécute vraiment, un test
« ignoré » partout ne prouve rien.
