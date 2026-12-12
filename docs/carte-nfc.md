# Carte d'affaires NFC et carte de portefeuille numérique

Recherche du 12 décembre 2026.

## Principe

La puce NFC et la carte de portefeuille pointent toutes les deux vers **https://dominicsoulard.com/carte/** (page déjà dans ce dépôt). Comme ça, si l'adresse du site change un jour, on modifie la page, pas la puce.

## Options

| Option | Coût | Notes |
|---|---|---|
| Autocollants NFC NTAG215 sur une carte imprimée | Environ 0,58 $ US l'unité chez [GoToTags](https://store.gototags.com/nfc-sticker-ntag215-25-mm-circle/), 10 minimum. Prix Amazon non vérifié. | 504 octets, assez pour une adresse web. Pas fait pour le métal. |
| Carte Apple Wallet et Google Wallet avec [WalletWallet](https://walletwallet.alen.ro/) | Gratuit, sans compte | Fait un pass avec un code QR. À tester : je n'ai pas confirmé qu'une adresse web passe dans le code QR. |
| [Blinq](https://blinq.me/blog/comparing-costs-of-digital-business-card-platforms-in-2025-blinq), offre gratuite | 0 $ ; carte NFC Blinq dès 24,99 $ US | 2 cartes numériques, bouton « Ajouter à Apple Wallet », marque Blinq visible. |
| Popl, Wave, V1CE | 7 à 14 $ US par mois, cartes de 12 à 89 $ US et plus | Abonnement inutile ici. |

## Plan suggéré (sous 20 $, sans abonnement)

1. Acheter un paquet d'autocollants NTAG215.
2. Écrire l'adresse `https://dominicsoulard.com/carte/` avec l'app gratuite NFC Tools (iPhone ou Android), puis verrouiller la puce pour qu'on ne puisse pas la réécrire.
3. Coller l'autocollant au dos d'une carte imprimée dans la DA du site.
4. Faire un pass de portefeuille gratuit qui contient le même lien en code QR, pour que Dominic puisse le montrer sur son téléphone sans carte.
5. Le code QR de `carte/qr.svg` peut aussi être imprimé sur la carte, pour les téléphones sans NFC.

Rien n'a été acheté.
