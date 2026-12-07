/* Delta Motors — source de verite unique du catalogue.
 * La grille et la fiche lisent ce fichier : les deux ne peuvent pas diverger.
 * price  : entier en FCFA, mis en forme a l'affichage (fr-FR).
 * status : stock | route | commande.
 * sheet  : vignette du catalogue, canevas commun 900x600, vehicule centre,
 *          surface occupee normalisee. A regenerer avec scripts/recadre-grille.sh.
 * image  : photo 4:3 sur fond blanc pour la fiche, ou null si elle reste chez un tiers.
 * remote : URL d'origine relevee sur le site actuel, conservee comme reference.
 * A tenir a jour avec l'equipe commerciale (prix, disponibilite, photos). */
window.DELTA_VEHICLES = [
  {
    "id": "gw-poer",
    "brand": "greatwall",
    "brandLabel": "Great Wall",
    "title": "Great Wall Poer",
    "price": 19000000,
    "remote": "https://greatwall-ci.com/wp-content/uploads/2021/07/grey-1.png",
    "image": "assets/img/vehicules/gw-poer.jpg",
    "status": "commande",
    "statusLabel": "Sur commande",
    "tags": [
      "Pickup",
      "4x4",
      "8AT"
    ],
    "summary": "Pickup 4x4 Essence super luxury 8AT",
    "description": "Le Great Wall Poer est un pickup robuste et polyvalent, alliant capacités de travail sérieuses et confort moderne. Avec son châssis renforcé, ses modes 4×4, et son intérieur bien équipé, il est adapté tant aux exigences du terrain qu’aux trajets quotidiens.",
    "features": [
      "Moteur 2.0 L turbo (essence ou diesel selon version) – ≈ 194 ch (essence) / 160-163 ch (diesel)",
      "Couple ≈ 360-400 N·m selon version (essence ou diesel)",
      "Boîte automatique ZF 8 vitesses (ZF-8AT) ou manuelle selon configuration locale",
      "Transmission 4×4 intelligente avec sélection 2WD/4WD et blocage de différentiel (selon version)",
      "Cabine double (5 places), sièges conducteur électriques et passager avant réglables",
      "Sellerie cuir ou simili-cuir, sièges avant chauffants",
      "Écran multimédia tactile ~9 pouces, Apple CarPlay & Android Auto",
      "Caméra de recul + radars avant/arrière, parfois vue 360° selon version",
      "ABS, EBD, ESC, aide au départ en côte (HHC), assistance en descente (HDC)",
      "Châssis “ladder frame” haute résistance",
      "Roues alliage 17-18 pouces selon version",
      "Capacité de charge utile ≈ 1050 kg selon marché"
    ],
    "sheet": "assets/img/grille/gw-poer.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "haval-h9",
    "brand": "haval",
    "brandLabel": "Haval",
    "title": "Haval H9",
    "price": 23200000,
    "remote": "https://e7.pngegg.com/pngimages/632/147/png-clipart-great-wall-haval-h9-car-great-wall-haval-h6-haval-h2-car-car-vehicle.png",
    "image": "assets/img/vehicules/haval-h9.jpg",
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "SUV Premium",
      "4x4",
      "Noire/Gris/Verte"
    ],
    "summary": "SUV premium spacieux et tout terrain",
    "description": "Le Haval H9 est un SUV full-size robuste et haut de gamme, doté d’une architecture sur châssis (“body-on-frame”). Il propose 7 places, un confort généreux, des technologies modernes et des capacités tout-terrain sérieuses, tout en maintenant une allure imposante et des finitions soignées.",
    "features": [
      "Moteur essence turbo 2.0 L (≈ 224 ch, 385-390 Nm selon version)",
      "Boîte automatique 8 vitesses (8AT)",
      "Transmission intégrale 4×4 permanente avec modes (terrain, neige, sport, etc.)",
      "7 places avec habitacle cuir, sièges avant chauffants, ventilés et réglages électriques avec mémoire (selon version)",
      "Écran central tactile ~14,6 pouces + instrumentation numérique (~10-25 pulgadas selon version)",
      "Climatisation tri-zone / multi-zone pour confort arrière et avant",
      "Caméras 360°, capteurs de stationnement avant et arrière",
      "Aides à la conduite : régulateur adaptatif, surveillance des angles morts, avertissement de collision, maintien de voie, assistance au départ en côte et avec descente (Hill-Descent Control)",
      "Suspension robuste off-road, bon débattement, différentiel(s) ou verrouillage différentiel pour franchissement (selon version / éditions “Warrior” etc.)",
      "Dimensions généreuses : longueur environ 5070 mm, largeur ~1976 mm, hauteur ~1930 mm, empattement ≈ 2 850 mm",
      "Consommation / efficacité raisonnables pour son gabarit : environ 10,7 L / 100 km selon cycle WLTC pour la version essence 2.0T",
      "Sécurité : plusieurs airbags (avant, latéraux, rideaux), ABS + EBD, ESP, contrôle de stabilité, alerte de franchissement involontaire de ligne, etc."
    ],
    "sheet": "assets/img/grille/haval-h9.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "haval-tank500",
    "brand": "haval",
    "brandLabel": "Haval",
    "title": "Haval Tank 500",
    "price": 33000000,
    "remote": "https://catalogue.automobile.tn/big/2025/08/47411.png?t=1754394652",
    "image": "assets/img/vehicules/haval-tank500.jpg",
    "status": "commande",
    "statusLabel": "Sur commande",
    "tags": [
      "Luxe",
      "V6 Twin-Turbo",
      "4x4"
    ],
    "summary": "SUV de luxe tout terrain avec moteur puissant",
    "description": "Le Haval Tank 500 est un SUV premium 7 places au design imposant et raffiné. Construit sur châssis séparé, il combine luxe et performances hors route. Son habitacle spacieux et technologique, associé à ses capacités tout-terrain de haut niveau, en font un véhicule idéal aussi bien pour la ville que pour l’aventure.",
    "features": [
      "Moteur V6 bi-turbo essence 3.0L (≈348 ch, 500 Nm)",
      "Boîte automatique 9 vitesses (9AT)",
      "Transmission intégrale 4x4 avec modes tout-terrain",
      "Capacité de franchissement : garde au sol ~224 mm, profondeur de gué ~800 mm",
      "Habitacle 7 places avec sellerie cuir haut de gamme",
      "Sièges avant chauffants, ventilés et massants (selon version)",
      "Écran tactile central 14,6 pouces + combiné numérique 12,3 pouces",
      "Toit ouvrant panoramique et climatisation tri-zone",
      "Système audio premium multicanal",
      "Caméra 360° et système d’aide au stationnement",
      "Régulateur de vitesse adaptatif et freinage d’urgence autonome",
      "Surveillance des angles morts et aide au maintien de voie",
      "Capacité de remorquage jusqu’à 3000 kg"
    ],
    "sheet": "assets/img/grille/haval-tank500.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "jac-t8-essence",
    "brand": "jac",
    "brandLabel": "JAC",
    "title": "JAC T8 Essence",
    "price": 13000000,
    "remote": "https://koto.ci/_ipx/q_90/https://api.koto.ci/wp-content/uploads/2024/09/Voiture-JAC-T8-Image-secondaire.webp",
    "image": "assets/img/vehicules/jac-t8-essence.jpg",
    "status": "commande",
    "statusLabel": "Sur commande",
    "tags": [
      "Pickup",
      "Essence"
    ],
    "summary": "Pickup T8 Essence",
    "description": "Pick-up JAC T8 esssence 2.4T 4×4, cabine double 5 places. Puissant, moderne et bien équipé pour les usages mixtes route / terrain.",
    "features": [
      "Moteur essence Turbo 2.4L (~204 ch, 320 Nm) 4×4 6 vitesses manuelle",
      "Cabine double 5 places",
      "Charge utile ≈ 900 kg",
      "Longueur ≈ 5325 mm, largeur ≈ 1880 mm, hauteur ≈ 1830 mm",
      "Garde au sol ≈ 220 mm",
      "Freins à disque AV/AR, ABS, ESC",
      "Pneus 265/60 R18",
      "Équipements confort : climatisation, système multimédia, vitres électriques",
      "Sécurité : airbags, caméra de recul, radars de stationnement"
    ],
    "sheet": "assets/img/grille/jac-t8-essence.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "jac-t8-diesel",
    "brand": "jac",
    "brandLabel": "JAC",
    "title": "JAC T8 Diesel (4x4)",
    "price": 14000000,
    "remote": "https://catalogue.automobile.tn/big/2024/10/47238.jpg?t=1728304485",
    "image": "assets/img/vehicules/jac-t8-diesel.jpg",
    "status": "commande",
    "statusLabel": "Sur commande",
    "tags": [
      "Pickup",
      "Diesel",
      "4x4"
    ],
    "summary": "Pickup T8 Diesel 4x4",
    "description": "Pickup JAC T8 Diesel 4x4, parfait pour les terrains difficiles.",
    "features": [
      "Moteur Diesel",
      "Transmission 4x4",
      "Double cabine",
      "Grande capacité de charge",
      "Suspension renforcée"
    ],
    "sheet": "assets/img/grille/jac-t8-diesel.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "jac-t6-diesel",
    "brand": "jac",
    "brandLabel": "JAC",
    "title": "JAC T6 Diesel (4x4)",
    "price": 12600000,
    "remote": "https://jaclibya.com/wp-content/uploads/2024/07/t6color2.webp",
    "image": null,
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "Pickup",
      "Diesel",
      "4x4",
      "Grise"
    ],
    "summary": "Pickup T6 Diesel 4x4",
    "description": "Le JAC T6 Diesel 4x4 combine robustesse et efficacité. Idéal pour le travail intensif et les terrains exigeants, il offre un excellent compromis entre performance et économie de carburant.",
    "features": [
      "Moteur Turbo Diesel 2.8L (~115 ch, 260 Nm)",
      "Transmission manuelle 6 vitesses avec système 4x4 enclenchable",
      "Cabine double 5 places spacieuse",
      "Charge utile jusqu’à 1 tonne",
      "Châssis renforcé pour terrains difficiles",
      "Garde au sol ≈ 210 mm",
      "ABS + EBD, airbags frontaux",
      "Équipements confort : climatisation, système audio, vitres électriques",
      "Caméra de recul et radars de stationnement (selon version)"
    ],
    "sheet": null,
    "w": 640,
    "h": 480
  },
  {
    "id": "jac-camionnette-1042",
    "brand": "jac",
    "brandLabel": "JAC",
    "title": "JAC Camionnette 1042",
    "price": 10500000,
    "remote": "https://dercomaq-api.s3.amazonaws.com/images/models/2024-03-13e97d0674-a668-4ce2-972e-c9ff89651ae9JAC%20N85%2034%20DELANTERO%20%281%29.jpg",
    "image": "assets/img/vehicules/jac-camionnette-1042.jpg",
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "Utilitaire",
      "Blanche"
    ],
    "summary": "Camionnette utilitaire robuste",
    "description": "Camionnette utilitaire JAC Urban 1042 double cabine, conçue pour le transport de marchandises avec robustesse et capacité de charge élevée. Adaptée tant en milieu urbain qu’en trajet périurbain.",
    "features": [
      "Moteur Diesel 2,746 cc turbo intercooler (~147 ch à ~3200 tr/min)",
      "Couple élevé ≈ 355 Nm entre 1 800-2 600 tr/min",
      "Transmission manuelle 6 vitesses + marche arrière",
      "Charge utile ≈ 2 600 kg",
      "Dimensions : ~5 995 mm de longueur, ~1 900-2 310 mm de largeur, ~2 420 mm de hauteur",
      "Vitesse maxi ≈ 115 km/h (selon version / chargement)",
      "Freins hydrauliques à double circuit avec assistance, ABS selon version",
      "Châssis renforcé, suspension à ressorts semieliptique avant et arrière avec amortisseurs",
      "Pneus 205/75 R17.5 ou équivalent selon version",
      "Plateau / benne de dimension ~3 130 mm utile selon version pick-up",
      "Consommation “raisonnable” pour sa catégorie de poids, facilité d’entretien localement"
    ],
    "sheet": "assets/img/grille/jac-camionnette-1042.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "jac-camionnette-1090k",
    "brand": "jac",
    "brandLabel": "JAC",
    "title": "JAC Camionnette 1090K",
    "price": 14900000,
    "remote": "https://image.made-in-china.com/2f0j00ELZqitVsAKkj/Chinese-Manufacturer-4X2-JAC-Brand-2-Tons-to-3-Tons-Small-Light-Lorry-Goods-Delivery-and-Transport-Cargo-Truck-for-Algeria-Market.webp",
    "image": "assets/img/vehicules/jac-camionnette-1090k.jpg",
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "Utilitaire",
      "Blanche"
    ],
    "summary": "Camionnette utilitaire grande capacité",
    "description": "Camionnette utilitaire JAC 1090K, adaptée pour charges lourdes, usage commercial ou transport de marchandises sur longues distances.",
    "features": [
      "Moteur Diesel performant (~3,5-4,0 L turbo, estimé)",
      "Puissance estimée entre 100-140 ch, couple élevé pour charge lourde",
      "Transmission manuelle robustes (5 ou 6 vitesses selon version)",
      "Très grande capacité de charge utile (≈ 3-4 tonnes selon version)",
      "Châssis renforcé, benne grande dimension pour transport marchandises volumineuses",
      "Suspension arrière renforcée, adaptée aux charges lourdes",
      "Freinage ABS et système de frein à tambour/disque selon version",
      "Cabine spacieuse (3 places ou double cabine selon configuration), confort de base",
      "Entretien simple, pièces d’usage disponibles localement",
      "Pneus résistants pour usage mixte route / pistes"
    ],
    "sheet": "assets/img/grille/jac-camionnette-1090k.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "jac-sunray",
    "brand": "jac",
    "brandLabel": "JAC",
    "title": "JAC Sunray",
    "price": 16900000,
    "remote": "https://jacuae.com/en/wp-content/uploads/2024/10/sunraybus-1.jpg",
    "image": "assets/img/vehicules/jac-sunray.jpg",
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "SUV",
      "Familial",
      "Blanche"
    ],
    "summary": "SUV familial spacieux et confortable",
    "description": "Le JAC Sunray 2024 est un minibus spacieux offrant une conduite confortable pour les passagers et une performance fiable pour les conducteurs. Idéal pour les entreprises de transport, écoles ou hôtels, il assure une expérience de voyage agréable.",
    "features": [
      "Moteur Diesel 2.7L 4 cylindres turbo (~150 ch, 355 Nm)",
      "Transmission manuelle 6 vitesses",
      "Capacité de 16 places assises",
      "Dimensions : L 5990 mm × l 2098 mm × H 2675 mm",
      "Sécurité : ABS, EBD, airbags conducteur et passager, ESP",
      "Climatisation et confort : sièges en cuir, système multimédia tactile",
      "Assistance au démarrage en côte",
      "Radar de recul pour faciliter le stationnement"
    ],
    "sheet": "assets/img/grille/jac-sunray.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "changan-uni-k-4x2",
    "brand": "changan",
    "brandLabel": "Changan",
    "title": "Changan Uni-K 4x2",
    "price": 17700000,
    "remote": "https://api.koto.ci//wp-content/uploads/2024/09/Avis-sur-le-Changan-UNI-K-min-1024x522.jpg",
    "image": "assets/img/vehicules/changan-uni-k-4x2.jpg",
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "SUV",
      "4x2",
      "Grise sombre"
    ],
    "summary": "SUV moderne et élégant",
    "description": "SUV Changan Uni-K 4x2, design moderne et technologies avancées.",
    "features": [
      "Moteur turbo essence",
      "Transmission automatique",
      "Écrans tactiles multiples",
      "Système audio premium",
      "Aides à la conduite"
    ],
    "sheet": "assets/img/grille/changan-uni-k-4x2.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "changan-uni-k-4x4",
    "brand": "changan",
    "brandLabel": "Changan",
    "title": "Changan Uni-K 4x4",
    "price": 19700000,
    "remote": "https://www.changan.ma/sites/default/files/2024-06/978x460-UNI-K-BLANC.png",
    "image": null,
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "SUV",
      "4x4",
      "Grise claire"
    ],
    "summary": "SUV tout terrain performant",
    "description": "SUV Changan Uni-K 4x4, performance tout-terrain et confort premium.",
    "features": [
      "Moteur 2.0L turbo essence, 233 ch (171 kW)",
      "Transmission automatique à 8 rapports",
      "Transmission intégrale (4x4)",
      "Couple maximal de 390 Nm",
      "Vitesse maximale de 210 km/h",
      "Consommation moyenne de 8,9 L/100 km",
      "Réservoir de carburant de 70 L",
      "Dimensions : 4865 mm (L) x 1948 mm (l) x 1690 mm (H)",
      "Poids à vide : environ 1845 kg",
      "Capacité du coffre : 518 L (extensible à 1412 L)",
      "Écran tactile de 12 pouces compatible Apple CarPlay et Android Auto",
      "Système audio SONY avec 14 haut-parleurs",
      "Sièges en cuir ergonomiques et chauffants",
      "Volant sport à double D avec réglage électrique",
      "Caméra panoramique à 360°",
      "Lampes antibrouillard LED stylisées",
      "Poignée de porte cachée pour un design aérodynamique"
    ],
    "sheet": null,
    "w": 640,
    "h": 480
  },
  {
    "id": "dongfeng-shine-max",
    "brand": "dongfeng",
    "brandLabel": "Dongfeng",
    "title": "Dongfeng Shine Max",
    "price": 12100000,
    "remote": "https://dongfengmotor.lv/wp-content/uploads/2024/11/shine-black-2-1.png",
    "image": null,
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "Berline",
      "Premium",
      "Noire"
    ],
    "summary": "Berline haut de gamme",
    "description": "Berline Dongfeng Shine Max, élégance et confort pour les longs trajets.",
    "features": [
      "Moteur 1.5L turbo essence, 188-190 ch",
      "Transmission automatique 7DCT",
      "Couple maximal 300 Nm",
      "Vitesse maximale 210 km/h",
      "Consommation moyenne 5,5-6,2 L/100 km",
      "Réservoir de carburant 52 L",
      "Dimensions : 4797 mm (L) x 1870 mm (l) x 1475 mm (H)",
      "Poids à vide : environ 1232 kg",
      "Capacité du coffre : 506 L",
      "Intérieur ergonomique et spacieux",
      "Écran tactile 10,25 pouces compatible Apple CarPlay et Android Auto",
      "Sièges confortables et finition premium",
      "Toit panoramique transparent",
      "Caméra de recul et assistance au stationnement",
      "Surveillance des angles morts et alerte de franchissement de ligne",
      "Système de contrôle de la pression des pneus",
      "Alarme antivol intégrée",
      "Phares LED et design extérieur élégant"
    ],
    "sheet": null,
    "w": 640,
    "h": 480
  },
  {
    "id": "dongfeng-shine-gs-top",
    "brand": "dongfeng",
    "brandLabel": "Dongfeng",
    "title": "Dongfeng Shine GS Top",
    "price": 12100000,
    "remote": "https://dongfengpanama.com.pa/assets/img/carros/AeolusGS/Portada2.jpg",
    "image": null,
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "Berline",
      "Premium",
      "Noire/Grise"
    ],
    "summary": "Berline haut de gamme",
    "description": "Berline / crossover compact moderne, version 'Top' richement équipée : confort, sécurité et connectivité avancée.",
    "features": [],
    "sheet": null,
    "w": 640,
    "h": 480
  },
  {
    "id": "dongfeng-shine-gs-middle",
    "brand": "dongfeng",
    "brandLabel": "Dongfeng",
    "title": "Dongfeng Shine GS Middle",
    "price": 10600000,
    "remote": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKsWJXyh5ik28HquW8wnGVKwua68fd2VmcSQ&s",
    "image": "assets/img/vehicules/dongfeng-shine-gs-middle.jpg",
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "Berline",
      "Intermédiaire",
      "Noire/Grise"
    ],
    "summary": "Berline intermédiaire",
    "description": "Berline Shine GS Middle, confort et économie au quotidien.",
    "features": [
      "Moteur essence 1.5L",
      "Transmission automatique 7DCT",
      "Intérieur ergonomique",
      "Système multimédia tactile",
      "Régulateur de vitesse",
      "Couleurs disponibles : Noire, Grise"
    ],
    "sheet": "assets/img/grille/dongfeng-shine-gs-middle.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "dongfeng-shine-e1",
    "brand": "dongfeng",
    "brandLabel": "Dongfeng",
    "title": "Dongfeng Shine E1",
    "price": 8600000,
    "remote": "https://cdn.carprices.ae/assets/2024_Dongfeng_Shine_Banner_57b71adfde.png",
    "image": null,
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "Berline",
      "Économique",
      "Noire/Grise"
    ],
    "summary": "Berline économique",
    "description": "Berline Shine E1, pratique et économique pour les trajets quotidiens.",
    "features": [
      "Moteur essence 1.5L",
      "Transmission manuelle",
      "Intérieur confortable",
      "Système multimédia basique",
      "Couleurs disponibles : Noire, Grise"
    ],
    "sheet": null,
    "w": 640,
    "h": 480
  },
  {
    "id": "dongfeng-shine-gdct-e3",
    "brand": "dongfeng",
    "brandLabel": "Dongfeng",
    "title": "Dongfeng Shine GDCT E3",
    "price": 9950000,
    "remote": "https://img.tipcars.com/fotky_velke/12957068_1/1741771050/E/dongfeng-shine-e3-automat.jpg",
    "image": null,
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "Berline",
      "Automatique",
      "Noire/Grise"
    ],
    "summary": "Berline automatique",
    "description": "Berline Shine 6DCT E3, confort et technologie avancée pour la conduite urbaine.",
    "features": [
      "Moteur essence 1.5L",
      "Transmission 6DCT",
      "Intérieur spacieux",
      "Système multimédia tactile",
      "Couleurs disponibles : Noire, Grise"
    ],
    "sheet": null,
    "w": 640,
    "h": 480
  },
  {
    "id": "dongfeng-shine-gdct-e2",
    "brand": "dongfeng",
    "brandLabel": "Dongfeng",
    "title": "Dongfeng Shine GDCT E2",
    "price": 9200000,
    "remote": "https://ymimg1.b8cdn.com/resized/car_model/11806/pictures/13388906/webp_mobile_listing_main_2023_Dongfeng_A60_Max_Exterior_02.webp",
    "image": "assets/img/vehicules/dongfeng-shine-gdct-e2.jpg",
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "Berline",
      "Automatique",
      "Noire"
    ],
    "summary": "Berline automatique",
    "description": "Berline Shine 6DCT E2, idéale pour les trajets quotidiens avec confort.",
    "features": [
      "Moteur essence 1.5L",
      "Transmission 6DCT",
      "Intérieur confortable",
      "Système multimédia basique",
      "Couleur disponible : Noire"
    ],
    "sheet": "assets/img/grille/dongfeng-shine-gdct-e2.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "dongfeng-forthing-t5-evo",
    "brand": "dongfeng",
    "brandLabel": "Dongfeng",
    "title": "Dongfeng Forthing T5 Evo",
    "price": 13200000,
    "remote": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCFoCPGY_R6z8553pG6cXO3lZg2ZehNVhFpg&s",
    "image": "assets/img/vehicules/dongfeng-forthing-t5-evo.jpg",
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "SUV",
      "Sport",
      "Noire"
    ],
    "summary": "SUV sportif",
    "description": "SUV Forthing T5 EVO, design moderne et technologie avancée pour une conduite confortable.",
    "features": [
      "Moteur essence 1.5-2.0L turbo",
      "Transmission automatique",
      "Intérieur premium",
      "Écran tactile multimédia",
      "Couleur disponible : Noire"
    ],
    "sheet": "assets/img/grille/dongfeng-forthing-t5-evo.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "geely-pro",
    "brand": "geely",
    "brandLabel": "Geely",
    "title": "Geely Pro",
    "price": 12600000,
    "remote": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyVzVX1MzBS3Q6tNagX9hKgz1JwyM7pXWQ6Q&s",
    "image": "assets/img/vehicules/geely-pro.jpg",
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "SUV",
      "Compact",
      "Grise/Blanche"
    ],
    "summary": "SUV compact et moderne",
    "description": "Berline Geely Pro, élégance et confort avec options modernes.",
    "features": [
      "Moteur essence 1.5L turbo",
      "Transmission automatique",
      "Intérieur spacieux",
      "Écran tactile multimédia",
      "Couleurs disponibles : Grise, Blanche"
    ],
    "sheet": "assets/img/grille/geely-pro.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "exeed-rx",
    "brand": "exeed",
    "brandLabel": "Exeed",
    "title": "Exeed RX 2.0, 7DCT 4X4 Confort",
    "price": 26000000,
    "remote": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCcuKrhJQ0rZTr5bkffWaHDCvi6HZIKaNHgA&s",
    "image": "assets/img/vehicules/exeed-rx.jpg",
    "status": "route",
    "statusLabel": "Stock en route",
    "tags": [
      "SUV",
      "4x4",
      "Luxe"
    ],
    "summary": "SUV de luxe tout équipé",
    "description": "SUV Exeed RX 2.0 7DCT 4x4, luxe et confort pour les trajets urbains et tout-terrain.",
    "features": [
      "Moteur 2.0L turbo essence",
      "Transmission automatique 7DCT",
      "Transmission intégrale 4x4",
      "Sièges cuir premium",
      "Écran multimédia tactile",
      "Stock en route"
    ],
    "sheet": "assets/img/grille/exeed-rx.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "kinglong-king-win",
    "brand": "kinglong",
    "brandLabel": "King Long",
    "title": "King Long King Win",
    "price": 12100000,
    "remote": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHl87UT4Q9wlayTD5s10RMkpWHamGqKkRS5Q&s",
    "image": "assets/img/vehicules/kinglong-king-win.jpg",
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "Bus",
      "15 places",
      "Blanche"
    ],
    "summary": "Bus 15 places",
    "description": "Bus King Long King Win, capacité de 15 places, confortable et fiable.",
    "features": [
      "Moteur Diesel",
      "Transmission manuelle ou automatique",
      "15 places assises",
      "Climatisation",
      "Couleur : Blanche"
    ],
    "sheet": "assets/img/grille/kinglong-king-win.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "china-ruive-r4l",
    "brand": "other",
    "brandLabel": "Exclusivités",
    "title": "China Ruive R4L",
    "price": 14100000,
    "remote": "https://www.auto-infos.fr/mediatheque/0/3/5/000286530_600x400_c.png",
    "image": "assets/img/vehicules/china-ruive-r4l.jpg",
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "SUV",
      "Compact",
      "Blanche"
    ],
    "summary": "SUV compact",
    "description": "Camion utilitaire China Ruiye R4L, robuste et adapté au transport de marchandises.",
    "features": [
      "Moteur Diesel",
      "Transmission manuelle",
      "Grande capacité de charge",
      "Climatisation",
      "Couleur : Blanche"
    ],
    "sheet": "assets/img/grille/china-ruive-r4l.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "kaiyi-x3-middle",
    "brand": "kaiyi",
    "brandLabel": "Kaiyi",
    "title": "Kaiyi X3 Middle",
    "price": 7600000,
    "remote": "https://carbike360-ae.s3.me-central-1.amazonaws.com/medium_KAIYI_X3_Pro_Left_Side_Front_View_23552b65e8.jpg",
    "image": "assets/img/vehicules/kaiyi-x3-middle.jpg",
    "status": "route",
    "statusLabel": "Stock en route",
    "tags": [
      "SUV",
      "Compact",
      "Intermédiaire"
    ],
    "summary": "SUV compact version intermédiaire",
    "description": "Kaiyi X3 Middle, SUV compact avec équipements essentiels.",
    "features": [
      "Moteur essence 1.5L",
      "Transmission manuelle ou automatique",
      "Écran tactile multimédia",
      "Caméra de recul et capteurs",
      "Stock en route"
    ],
    "sheet": "assets/img/grille/kaiyi-x3-middle.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "kaiyi-x3-full",
    "brand": "kaiyi",
    "brandLabel": "Kaiyi",
    "title": "Kaiyi X3 Full Option",
    "price": 8500000,
    "remote": "https://asiamotors.bh/wp-content/uploads/2024/12/kaiyi-3-1.png",
    "image": "assets/img/vehicules/kaiyi-x3-full.jpg",
    "status": "route",
    "statusLabel": "Stock en route",
    "tags": [
      "SUV",
      "Compact",
      "Full Option"
    ],
    "summary": "SUV compact version full option",
    "description": "Kaiyi X3 Full Option, SUV compact avec toutes les options disponibles.",
    "features": [
      "Moteur essence 1.5L",
      "Transmission automatique",
      "Intérieur complet avec écran tactile et connectivité",
      "Caméra de recul et capteurs",
      "Stock en route"
    ],
    "sheet": "assets/img/grille/kaiyi-x3-full.jpg",
    "w": 900,
    "h": 600
  },
  {
    "id": "byd-song",
    "brand": "byd",
    "brandLabel": "BYD",
    "title": "BYD Song Plus Hybride",
    "price": 18700000,
    "remote": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgvAU4s_aQsOP1M-yrPRW0OsGStudIRuzHvQ&s",
    "image": "assets/img/vehicules/byd-song.jpg",
    "status": "stock",
    "statusLabel": "En stock",
    "tags": [
      "Hybride",
      "105km électrique",
      "Noire/Grise"
    ],
    "summary": "SUV hybride avec une autonomie de 105 km",
    "description": "SUV BYD Song Plus Hybride, autonomie électrique de 105 km pour une conduite écologique.",
    "features": [
      "Moteur hybride essence-électrique",
      "Autonomie électrique : 105 km",
      "Recharge rapide disponible",
      "Écran tactile 12,8 pouces",
      "Toit panoramique électrique",
      "Système de freinage régénératif",
      "Connectivité smartphone avancée"
    ],
    "sheet": "assets/img/grille/byd-song.jpg",
    "w": 900,
    "h": 600
  }
];
