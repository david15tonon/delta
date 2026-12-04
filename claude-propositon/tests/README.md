# Vérification du catalogue

Page de test maison, sans dépendance : elle charge `index.html` dans une iframe
et vérifie le comportement réel des cartes (ouverture de la fiche, bouton
WhatsApp qui n'ouvre pas la fiche, panneau des véhicules sans photo, accord
des compteurs de marque quand le budget bouge).

```bash
php -S 127.0.0.1:8088            # depuis la racine du site
google-chrome-stable --headless --disable-gpu --virtual-time-budget=9000 \
  --dump-dom "http://127.0.0.1:8088/tests/test-cartes.html" \
  | sed -n '/<pre id="out">/,/<\/pre>/p' | sed 's/<[^>]*>//g'
```

## `test-tuiles.html` — la tuile sans photo tient dans son cadre

Le cadre du catalogue est en 3:2 : sa hauteur suit la largeur de la carte, donc
elle varie beaucoup entre le téléphone (≈112 px) et le grand écran (≈227 px).
La tuile des véhicules sans photo doit y tenir à toutes les largeurs, sans que
la pastille d'état recouvre la première caractéristique.

```bash
for w in 360 390 575 760 991 1200 1440; do
  google-chrome-stable --headless --disable-gpu --virtual-time-budget=6000 \
    --dump-dom "http://127.0.0.1:8088/tests/test-tuiles.html?w=$w" \
    | grep -o '<pre id="out">[^<]*</pre>' | sed 's/<[^>]*>//g'
done
```

Attendu à chaque largeur : `debordement non`, `pastille sur texte non`,
et une seule largeur de carte (`OK`).

## `test-vitrine.html` — le défilé de l'entête

Vérifie le mécanisme du défilé : l'horloge invisible est armée avec la bonne
durée, sa fin fait avancer le défilé jusqu'à boucler, aucun indicateur de
progression ne subsiste, le fond est bien celui des photos, et les causes de
pause se cumulent (survol, clavier, doigt, onglet caché, hors écran).

```bash
google-chrome-stable --headless --disable-gpu --virtual-time-budget=12000 \
  --window-size=1500,1400 --dump-dom "http://127.0.0.1:8088/tests/test-vitrine.html" \
  | sed -n '/<pre id="out">/,/<\/pre>/p' | sed 's/<[^>]*>//g'
```

Attention : sous `--virtual-time-budget`, Chrome termine les animations CSS
instantanément. Le test déclenche donc lui-même la fin du remplissage plutôt
que d'attendre les 5,2 s — la durée réelle, elle, est l'affaire du navigateur.

## `test-maison.html` — l'alignement de la section « La maison »

Trois colonnes de tailles de texte différentes : elles doivent partir de la
même **ligne de base** (pas du même haut de boîte) et finir au même niveau, et
la photo doit rester visible une fois les colonnes empilées.

```bash
for w in 390 760 900 1100 1300 1500 1920 2400; do
  google-chrome-stable --headless --disable-gpu --virtual-time-budget=8000 \
    --window-size=2500,1200 --dump-dom "http://127.0.0.1:8088/tests/test-maison.html?w=$w" \
    | sed -n '/<pre id="out">/,/<\/pre>/p' | sed 's/<[^>]*>//g'
done
```

En dessous de 1200 px les colonnes s'empilent : les deux assertions
d'alignement sont alors annoncées « ignoré », c'est attendu.

Ne pas déployer ce dossier.
