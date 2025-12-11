# 🎨 Mandala Courbes Tournantes - Dessin 95

Un magnifique mandala génératif créé avec **p5.js**, combinant des formes géométriques complexes, des spirales hypnotiques et une riche palette de couleurs vives.

## 📸 Aperçu

Ce projet génère un mandala symétrique avec :
- **3 couches de pétales externes** avec dégradé de couleurs (rose magenta → violet → bleu cyan)
- **Formes intermédiaires** alternant triangles dorés et losanges verts
- **48 petites formes détaillées** (cercles, carrés, triangles) en couleurs vives
- **3 spirales internes** tournoyantes
- **Cœur complexe** avec anneaux concentriques de formes variées
- **Centre lumineux** blanc et rose magenta

## 🚀 Utilisation

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Aucune installation requise !

### Lancer le projet
1. Ouvrez le fichier `index.html` dans votre navigateur
2. Le mandala s'affichera automatiquement
3. Deux boutons s'affichent en haut à gauche :
   - **Export PNG** : Sauvegarde le dessin en image PNG haute définition
   - **Export SVG** : Sauvegarde le dessin au format vectoriel SVG

### Structure du projet
```
Project/
├── index.html          # Fichier HTML principal
├── sketch.js           # Code principal p5.js avec export
├── style.css           # Styles CSS
└── lib/
    ├── p5js/
    │   └── p5.min.js   # Bibliothèque p5.js
    └── v3ga/
        └── dessins_geometriques/
            └── init_trace.js
```

## 💾 Exporter votre création

### Export en PNG
1. Cliquez sur le bouton **"Export PNG"** (rose magenta)
2. Une image PNG haute résolution (800x800) sera téléchargée
3. Le fichier s'appelle `mandala_courbes_tournantes.png`
4. Format idéal pour : imprimer, partager sur les réseaux sociaux, éditer dans Photoshop

### Export en SVG
1. Cliquez sur le bouton **"Export SVG"** (violet)
2. Un fichier vectoriel SVG sera téléchargé
3. Le fichier s'appelle `mandala_courbes_tournantes.svg`
4. Format idéal pour : imprimer sans perte de qualité, agrandir infiniment, éditer dans Illustrator ou Inkscape

**Conseil** : Les fichiers SVG sont parfaits si vous souhaitez imprimer votre mandala très grand ou le modifier dans un logiciel de design vectoriel.

## 🎨 Personnalisation

Vous pouvez modifier `sketch.js` pour transformer votre mandala :

### Couleurs
Cherchez les sections `fill()` et `stroke()` et changez les valeurs RGB :
```javascript
fill(255, 20, 147, 200); // Rose magenta
fill(138, 43, 226, 180); // Violet
fill(0, 191, 255, 160);  // Bleu cyan
```

### Taille du canevas
Modifiez `createCanvas()` au début de `setup()` :
```javascript
createCanvas(800, 800); // Changez les dimensions
```

### Nombre de pétales ou de détails
Modifiez les boucles `for` :
```javascript
let numPetals = 12 - layer * 2; // Nombre de pétales par couche
```

## 🛠️ Détails techniques

- **Bibliothèque** : p5.js (version minimifiée)
- **Langage** : JavaScript
- **Export** : Utilise les fonctions natives p5.js (`saveCanvas()`) et Web API (Blob)
- **Résolution** : 800x800 pixels par défaut
- **Mode angle** : Degrés (DEGREES)

## 👤 Auteur

**Yohan SENERET** - yohan.seneret@edu.devinci.fr

Création inspirée par les mandalas géométriques et les courbes mathématiques.

## 📝 Notes

- Le PNG capture exactement ce qui s'affiche à l'écran
- Le SVG récrée le dessin en utilisant des formes vectorielles
- Tous les fichiers téléchargés sont créés localement dans votre navigateur (pas d'upload)
- Les noms des fichiers exportés incluent automatiquement l'extension (.png ou .svg)

## 🎯 Idées d'utilisation

- Imprimer et encadrer comme art décoration
- Utiliser comme wallpaper ou fond d'écran
- Créer des variations en modifiant les paramètres
- Importer le SVG dans des logiciel de design pour des modifications avancées
- Créer des animations basées sur ce design
- Utiliser comme motif pour du textile ou de la céramique

---

**Profitez bien de votre mandala ! 🌟✨**
