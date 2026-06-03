# WebSIG Hydrologique — Région Rabat-Salé-Kénitra

**Application WebGIS de cartographie des ressources en eau et des risques d'inondation**
Projet de Fin d'Études (PFE) · 2024–2025 · Université Ibn Tofail, Kénitra

---

## Description

WebSIG RSK est une application de cartographie interactive client-side (aucun serveur requis) développée avec **Leaflet.js**, **Chart.js** et du HTML5/CSS3 pur. Elle permet de visualiser :

- Les **cours d'eau** principaux (Oued Bou Regreg, Oued Sebou)
- Les **barrages et réservoirs** (Sidi Mohamed Ben Abdellah)
- Les **zones à risque d'inondation** (3 niveaux : élevé / moyen / faible)
- Les **bassins versants** (Bou Regreg et Sebou)
- Les **stations pluviométriques** (5 stations de la DMN et de l'ABHBC)

---

## Lancement

```bash
# Méthode 1 — Ouverture directe (recommandée)
# Ouvrir le fichier index.html directement dans un navigateur moderne
# (Chrome, Firefox, Edge — version récente)

# Méthode 2 — Serveur local (si problèmes CORS avec la recherche Nominatim)
python -m http.server 8000
# Puis naviguer vers http://localhost:8000
```

> **Note :** L'application fonctionne entièrement offline sauf la fonction de **recherche de lieu** (utilise l'API Nominatim d'OpenStreetMap) et le chargement des **tuiles de fond de carte** (OSM / Esri). Une connexion internet est nécessaire pour ces deux fonctionnalités.

---

## Structure des fichiers

```
websig-rabat/
├── index.html               # Point d'entrée de l'application
├── css/
│   └── style.css            # Thème sombre + mise en page responsive
├── js/
│   ├── map.js               # Initialisation Leaflet, fonds de carte, mini-carte
│   ├── layers.js            # Données GeoJSON embarquées + création des couches
│   ├── controls.js          # Interactions UI : bascule couches, recherche, mesure, export
│   └── charts.js            # Graphiques Chart.js (pluviométrie, risque, barrage)
├── data/
│   ├── rivers.geojson       # Cours d'eau (Bou Regreg, Sebou)
│   ├── dams.geojson         # Barrage SMBA (point + réservoir polygon)
│   ├── flood_zones.geojson  # Zones inondables (5 polygones, 3 niveaux)
│   ├── rain_stations.geojson# 5 stations pluviométriques
│   └── watersheds.geojson   # 2 bassins versants
└── assets/
    └── icons/               # Répertoire pour icônes personnalisées supplémentaires
```

> Les données GeoJSON sont **également embarquées** dans `js/layers.js` pour fonctionner sans serveur HTTP. Les fichiers `.geojson` dans `data/` servent à l'export / à l'utilisation avec d'autres SIG (QGIS, ArcGIS).

---

## Fonctionnalités

### Carte interactive
| Fonctionnalité | Détail |
|---|---|
| Fonds de carte | OpenStreetMap, Satellite Esri, Relief Esri |
| Mini-carte | Vue d'ensemble en bas à droite |
| Barre d'échelle | Métrique, en bas à gauche |
| Flèche Nord | En haut à droite de la carte |
| Affichage coordonnées | Latitude/Longitude en temps réel dans la barre d'outils |

### Couches thématiques
| Couche | Type | Attributs principaux |
|---|---|---|
| Cours d'eau | Polyline | nom, longueur, débit, bassin |
| Barrage SMBA | Point + Polygone | capacité, hauteur, année, niveau actuel |
| Stations pluvio. | Points | altitude, pluie annuelle, dernière mesure |
| Bassins versants | Polygones | superficie, pluie moy., coeff. ruissellement |
| Zones inondables | Polygones | niveau risque, superficie, population exposée |

### Outils
| Outil | Description |
|---|---|
| Mesure distance | Tracé polyline libre, résultat en m/km |
| Mesure surface | Tracé polygone libre, résultat en ha/km² |
| Recherche lieu | Géocodage Nominatim (OpenStreetMap) |
| Export PNG | Capture de la carte via html2canvas |
| Tableau de bord | Graphiques pluviométrie, risques, niveau barrage |

---

## Technologies utilisées

| Bibliothèque | Version | Rôle |
|---|---|---|
| [Leaflet.js](https://leafletjs.com) | 1.9.4 | Moteur cartographique principal |
| [Leaflet.draw](https://github.com/Leaflet/Leaflet.draw) | 1.0.4 | Outils de mesure et dessin |
| [Leaflet.MiniMap](https://github.com/Norkart/Leaflet-MiniMap) | 3.6.1 | Carte de contexte |
| [Chart.js](https://www.chartjs.org) | 4.4.0 | Graphiques statistiques |
| [html2canvas](https://html2canvas.hertzen.com) | 1.4.1 | Export PNG |
| [Font Awesome](https://fontawesome.com) | 6.5.1 | Icônes |
| [Inter](https://rsms.me/inter/) | — | Police de caractères |

---

## Données

Les données géographiques sont des **données de démonstration réalistes** construites à partir de :
- La localisation réelle des oueds, du barrage SMBA et des stations DMN
- Les statistiques officielles de l'**Agence du Bassin Hydraulique Bou Regreg et Chaouia (ABHBC)**
- Les cartes de risque d'inondation de la **Direction Générale de l'Eau**
- Les normales climatiques de la **Direction de la Météorologie Nationale (DMN)**

> Pour un usage académique ou professionnel, remplacer par les données officielles vectorielles téléchargeables auprès du **HCP**, de la **DGI** ou de l'**ONEE**.

---

## Captures d'écran

Pour générer des captures :
1. Ouvrir l'application dans le navigateur
2. Activer les couches souhaitées
3. Cliquer sur **Export PNG** dans la barre d'outils

Captures recommandées :
- Vue générale avec toutes les couches actives
- Zoom sur le barrage SMBA avec popup ouvert
- Zoom sur les zones inondables de Salé/Kénitra
- Tableau de bord statistique ouvert

---

## Auteur

Projet de Fin d'Études · Filière Géographie / Géomatique  
**Université Ibn Tofail** · Faculté des Lettres et Sciences Humaines  
Kénitra, Maroc · 2024–2025

---

## Licence

Usage académique — données de démonstration uniquement.
