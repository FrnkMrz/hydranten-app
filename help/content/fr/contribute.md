---
title: Contribuer <em>au projet.</em>
nav: Contribuer
eyebrow: Communauté
icon: i-people
summary: Vérifier, signaler, traduire, programmer et utiliser les données.
description: Comment aider Hydranten Jäger autrement qu’en cartographiant : vérifier les bornes, signaler des bugs, traduire, programmer et utiliser les données.
lead: Chaque borne que vous ajoutez est utile. Pour aller plus loin, voici quelques idées, d’une promenade avec votre téléphone à une pull request.
order: 10
---

## Sur le terrain {#unterwegs}

- **Combler les manques :** repérez les rues sans points rouges sur la carte et vérifiez-les lors de votre prochaine promenade.
- **Vérifier l’existant :** le type, l’emplacement et le diamètre sont-ils corrects ? Une correction vaut autant qu’une nouvelle contribution. Voir [Vérifier et modifier](../edit/).
- **Lire les panneaux :** le diamètre des bornes souterraines y est souvent indiqué. Cette information rend la contribution vraiment utile.
- **Ajouter des défibrillateurs :** y en a-t-il un à la mairie, au supermarché ou au club sportif ? Ajoutez-le avec ses horaires d’accès. Voir [Défibrillateurs](../aed/).

## Pour les sapeurs-pompiers {#feuerwehren}

Les sapeurs-pompiers connaissent généralement mieux que quiconque les bornes de leur secteur. Une soirée avec Hydranten Jäger permet de s’entraîner à reconnaître les lieux et de mettre à jour les données OpenStreetMap. Toutes les personnes qui utilisent des cartes libres en profitent, y compris les brigades voisines.

La carte [OpenFireMap](https://openfiremap.org/) affiche ensuite les bornes de votre secteur et permet d’imprimer des plans au format PDF. Le [guide OpenFireMap pour les sapeurs-pompiers](https://openfiremap.org/help/fire-brigades/) explique comment faire (en allemand uniquement, pour l’Allemagne).

:::warn Données officielles
Vous ne pouvez recopier dans OpenStreetMap des plans du fournisseur d’eau ou de la commune qu’avec leur autorisation explicite. Vous pouvez toujours ajouter ce que vous avez constaté sur place.
:::

## Bugs et idées {#feedback}

Quelque chose ne fonctionne pas ou vous avez une idée ? Ouvrez un [ticket sur GitHub](https://github.com/FrnkMrz/hydranten-app/issues) ou écrivez à [info@openfiremap.org](mailto:info@openfiremap.org). Les informations utiles :

- modèle du téléphone et navigateur (p. ex. *iPhone 15, Safari*),
- ce que vous avez fait et ce qui s’est passé,
- une capture d’écran.

## Traduction {#uebersetzen}

L’application est disponible en 15 langues ; la documentation existe actuellement en allemand, anglais, arabe, tchèque, espagnol et français. D’autres langues suivront. Vous parlez l’une d’elles et souhaitez relire des textes ? Contactez-nous. Le guide pour ajouter une langue à la documentation se trouve dans `help/TRANSLATING.md` du projet.

## Code {#code}

Hydranten Jäger est un logiciel libre sous licence MIT. Pour l’exécuter localement :

```bash
git clone https://github.com/FrnkMrz/hydranten-app.git
cd hydranten-app
npm install
npm run dev
```

Avant une pull request, lancez `npm test` et `npm run lint`. Les nouveaux textes de l’application doivent figurer dans tous les fichiers de langue de `src/locales/`. Les pages de documentation se trouvent dans `help/content/`. Lancez `npm run help:shots` pour refaire les captures d’écran.

## Utiliser les données {#daten}

Tout ce qui est cartographié avec Hydranten Jäger se trouve dans OpenStreetMap et relève donc de l’[Open Database License](https://www.openstreetmap.org/copyright). Vous pouvez utiliser librement ces données, y compris dans vos cartes et plans opérationnels, à condition d’indiquer *« © OpenStreetMap contributors »* et de partager vos modifications sous la même licence.

Les données se consultent facilement avec [Overpass Turbo](https://overpass-turbo.eu/), par exemple pour obtenir toutes les bornes d’une commune. Des cartes et exports prêts à l’emploi sont disponibles sur [OpenFireMap](https://openfiremap.org/).
