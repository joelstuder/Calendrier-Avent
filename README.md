# Calendrier de l'Avent Kaamelott

Site familial : un château en 3D où chaque jour de décembre ouvre une case avec un épisode et ses répliques cultes.

## Remplir une case
Tout se passe dans **calendrier.js** (un bloc par jour) et dans le dossier **medias/** (GIF et MP3 de chaque jour).

```js
{ jour: 2, episode: "Livre … — Titre", youtube: "lien YouTube", debut: 0, fin: 0,
  repliques: [ { texte: "…", personnage: "…", gif: "medias/02.gif", mp3: "medias/02.mp3" } ] },
```

Plusieurs vidéos à la suite dans une même case (la 24) : remplacer `youtube` par `parties: [ { titre: "1re partie", youtube: "…" }, { titre: "2e partie", youtube: "…" } ]`.

## Tester avant le jour J
Ajouter `#apercu` à la fin de l'adresse : un menu permet de choisir un « jour simulé ».

## Organisation
- `index.html`, `style.css`, `calendrier.js` : la page et les données
- `js/app.js` : le moteur 3D compilé (ne pas modifier à la main)
- `source/` : le code du moteur et des salles (`source/salles/`)
- `textures/`, `modeles/` : textures et objets 3D libres de droits (Poly Haven, CC0)
- `medias/` : GIF et MP3 des répliques (générés sur kaamelott.fspot.org)

Après une modification dans `source/`, `calendrier.js` ou `style.css`, lancer `./build.sh` : il régénère `js/app.js` et met à jour les numéros de version (`?v=…`) dans `index.html`, pour que les navigateurs prennent tout de suite la nouvelle version.
