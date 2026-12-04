#!/bin/bash
# Fabrique assets/img/grille/ à partir de assets/img/parc/.
#
# Pourquoi un second jeu d'images : assets/img/parc sert aussi la vitrine de
# l'en-tête, la prévisualisation des marques et le bandeau défilant, qui ont
# besoin des recadrages serrés d'origine. La grille du catalogue, elle, a besoin
# du contraire : un cadre commun et un véhicule à la même échelle d'une carte à
# l'autre. Les deux jeux cohabitent, on ne recadre jamais le parc sur place.
#
# Méthode : on détoure la marge blanche, puis on met le véhicule à l'échelle par
# la SURFACE (et non par un seul côté) avant de le centrer sur un canevas 3:2.
# Normaliser par la largeur ferait paraître minuscule un véhicule large et bas ;
# par la hauteur, un véhicule étroit déborderait. La surface égalise le poids
# visuel, qui est ce que l'œil compare.
set -e
cd "$(dirname "$0")/../assets/img"
mkdir -p grille
for f in parc/*.jpg; do
  n=$(basename "$f" .jpg)
  dims=$(magick "$f" -fuzz 4% -trim -format "%w %h" info:)
  tw=${dims% *}; th=${dims#* }
  cible=$(python3 -c "
import math
tw,th=$tw,$th
s=math.sqrt(0.40*900*600/(tw*th))   # 40 % de la surface du canevas
s=min(s, 810/tw, 456/th)            # garde-fous : 90 % de large, 76 % de haut
print(round(tw*s), round(th*s))")
  vw=${cible% *}; vh=${cible#* }
  magick "$f" -fuzz 4% -trim +repage -resize "${vw}x${vh}!" \
    -background white -gravity center -extent 900x600 -quality 88 "grille/$n.jpg"
  magick "grille/$n.jpg" -quality 84 -define webp:method=6 "grille/$n.webp"
  printf "%-28s %sx%s -> %sx%s sur 900x600\n" "$n" "$tw" "$th" "$vw" "$vh"
done
