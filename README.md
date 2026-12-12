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

## Direction artistique : A, « Douceur claire »

| Rôle | Couleur |
|---|---|
| Fond | `#FFFFFF` |
| Surface | `#EEF2EF` |
| Texte | `#1E2B28` |
| Boutons, liens | `#1F5C57` |
| Accent pêche | `#E9CDBE` / `#F6E3D8` |

Polices : Fraunces 500 (titres) et Figtree 400 à 700 (texte), via Google Fonts.

Animations : titre qui apparaît ligne par ligne, fond qui « respire » (zoom 1 → 1,08 en 15 s), cercle de respiration (cycle de 8 s), barre d'appel fixe sur téléphone. Tout s'arrête si l'appareil demande moins de mouvement.

Les deux autres directions (B « Ancrage », C « Carnet du corps ») sont sur la planche de DA ; il suffit de changer les variables en haut de `assets/style.css` et les polices.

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
