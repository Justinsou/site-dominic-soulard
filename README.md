# Site de Dominic Soulard, massothérapeute

Première version du nouveau site de [dominicsoulard.com](https://dominicsoulard.com) : massothérapie et accompagnement psychocorporel à domicile dans le grand Montréal.

Site statique (HTML, CSS, un peu de JavaScript), sans étape de compilation. Mobile d'abord, en français, accessible.

## Voir le site sur ton ordinateur

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000. (Ouvrir `index.html` directement fonctionne aussi pour l'accueil, mais les liens vers les dossiers marchent mieux avec un petit serveur.)

## Pages

| Adresse | Fichier | Contenu |
|---|---|---|
| `/` | `index.html` | Accueil : service, deux approches, déroulement d'une séance, tarifs, entreprise, certificats-cadeaux, FAQ |
| `/approche/` | `approche/index.html` | Massage psychocorporel et suédois, formation |
| `/massage-a-domicile/` | `massage-a-domicile/index.html` | Avantages, déroulement, secteurs |
| `/contact/` | `contact/index.html` | Téléphone, courriel, tarifs |
| `/carte/` | `carte/index.html` | Carte de visite numérique : appeler, ajouter aux contacts (vCard), code QR |

Les adresses `/approche/`, `/contact/` et `/massage-a-domicile/` sont les mêmes que sur le site WordPress actuel, pour ne pas perdre le référencement Google.

## Direction artistique : B, « Onde »

L'eau qui reçoit une goutte : le toucher qui se propage, en surface puis en profondeur. Clin d'œil à l'image de goutte du site d'origine.

| Rôle | Couleur | Contraste |
|---|---|---|
| Abysse (fonds profonds, texte sur clair) | `#0B2545` | 13,6:1 avec l'écume |
| Marée (cartes sur fond profond) | `#13406B` | 9,4:1 avec l'écume |
| Écume (bandes claires, texte sur profond) | `#EAF2F7` | |
| Glacier (liens et détails sur profond) | `#9CC9E8` | 8,7:1 sur l'abysse |
| Corail (boutons, texte abysse dessus) | `#FF7A59` | 6:1 |

Polices : Boska 400 italique et 500 (titres) et General Sans 400 à 600 (texte), de Fontshare (gratuites, usage commercial). Elles sont hébergées dans `assets/fonts/`, sans appel à Google Fonts.

Effets retenus sur la planche d'inspirations :

- **2, motif signature** : lignes d'ondes concentriques (`assets/onde.svg`) en marge des bandes profondes, derrière la carte de visite et sur la photo à venir.
- **8, titre ligne par ligne** : chaque ligne monte de sous un cache, 0,9 s, 120 ms entre les lignes, une seule fois au chargement.
- **9, ondes au toucher** : sur la photo de la goutte, une onde part du doigt ou du clic ; une onde part seule du centre toutes les 2,4 s tant que la photo est à l'écran.
- **13, Ken Burns** : zoom lent de 1 à 1,08 en 15 s sur les photos d'en-tête.
- **16, grain photo** : bruit fixe (SVG `feTurbulence`) à 22 % sur les bandes profondes.
- **18, cascade** : les cartes de tarifs et les étapes arrivent une à une (100 ms d'écart) quand la section entre à l'écran.

Si l'appareil demande moins de mouvement, rien ne bouge et tout est visible d'emblée. Sans JavaScript, tout est visible aussi.

Logo : proposition 6, « Signature et horizon » : le nom en Boska italique (vectorisé dans `assets/logo.svg`), souligné d'une ligne d'eau qui finit sur un point corail. L'icône (`favicon.svg` et les PNG) garde le D et la ligne.

Photos d'ambiance (Unsplash, licence libre) dans `assets/img/` : goutte (J7Y955o_8mM), eau profonde (Cj0tPzC5Uic), eau claire (f4BbfW1EFq0), massage du dos (a9pFSC8dTlo). À remplacer par une vraie photo de Dominic quand elle existe.

## Accessibilité

- Lien « Aller au contenu », repères `header`, `nav`, `main`, `footer`.
- Contrastes AA ou mieux (texte 14,7:1, bouton 7,7:1).
- Focus clavier visible, cibles de 44 px minimum, menu mobile avec `aria-expanded` et touche Échap.
- FAQ en `details`/`summary` natifs.
- Textes alternatifs sur les images et le visuel animé.
- `prefers-reduced-motion` respecté.

## À compléter avec Dominic

Les blocs jaunes « À compléter » dans les pages sont visibles exprès pendant la révision. À retirer une fois remplis (classe `.a-completer`).

- [ ] Secteurs desservis (quartiers, villes)
- [ ] Frais de déplacement selon le secteur, s'il y en a
- [ ] Taxes incluses ou non dans les tarifs
- [ ] Modes de paiement acceptés
- [ ] Disponibilités (jours, heures)
- [ ] Politique d'annulation
- [ ] Ce que le client prépare à la maison, durée totale de la visite
- [ ] Massage sur chaise : durée par employé, minimum d'heures
- [ ] Certificats-cadeaux : format, validité
- [ ] Photo récente de Dominic (la photo actuelle date de 2013)
- [ ] Relecture des textes de la page Approche : certains passages sont reformulés de près à partir du site actuel
- [ ] Confirmer l'adresse courriel (`dominique.soulard@videotron.ca`, telle qu'écrite sur le site actuel)

Aucun fait n'a été inventé : diplômes, heures de formation, tarifs et coordonnées viennent du site actuel.

## Pas encore fait

- Rien n'est en ligne. Le site WordPress actuel n'a pas été touché.
- Pour mettre en ligne plus tard : GitHub Pages, Netlify ou Cloudflare Pages (gratuits), puis pointer le domaine `dominicsoulard.com`.
- Réservation en ligne (GOrendezvous ou Fresha sont les plus utilisés au Québec) : à décider avec Dominic.

## Documents

- [`docs/recherche-contenu.md`](docs/recherche-contenu.md) : ce qu'un site de massothérapeute doit contenir, d'après 46 sites
- [`docs/carte-nfc.md`](docs/carte-nfc.md) : carte d'affaires NFC et carte de portefeuille numérique
