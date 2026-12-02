---
title: Ajouter les <em>données.</em>
nav: Ajouter des données
eyebrow: Étapes 3 et 4
icon: i-pencil
topnav: yes
summary: Type, position, diamètre, plaque et envoi.
description: Vérifiez la position, choisissez le type et l’emplacement, indiquez le diamètre, le numéro, la source d’eau et la plaque, puis envoyez le tout à OpenStreetMap.
lead: Après la photo, vérifiez la position et indiquez le type de borne. Presque tout est facultatif. Ne renseignez que ce dont vous êtes sûr.
order: 4
---

## Le formulaire {#formular}

:::figure form-top spots=back,marker,expand,photo,type,upload
En haut, la carte avec le repère et la photo ; en dessous, les données ; tout en bas, le bouton d’envoi.
:::

1. **Retour :** abandonne la photo et rouvre l’appareil photo.
2. **Repère :** c’est ici que la borne sera ajoutée. Vous pouvez le déplacer.
3. **Agrandir la carte :** ouvre une carte en plein écran pour placer précisément le point.
4. **Photo :** touchez-la pour l’agrandir et l’enregistrer.
5. **Type :** qu’y a-t-il sur place ? Voir les choix ci-dessous.
6. **ENVOYER À OSM :** enregistre la borne dans OpenStreetMap.

## Vérifier la position {#position}

En haut à droite de la carte, l’application indique la précision du GPS, par exemple *« Précision GPS ±4 m. Vérifiez la position avant l’enregistrement. »* Si elle est faible, vérifiez attentivement le repère.

Le repère tombe-t-il exactement sur la borne ? Sinon :

- **Glisser :** faites glisser le repère jusqu’au bon endroit.
- **Toucher :** touchez la carte et le repère s’y déplace.
- **Plus précis :** agrandissez la carte avec le bouton en bas à gauche. Le style *Satellite* montre particulièrement bien les bordures et les pelouses.

Vous pouvez déplacer la carte d’environ 200 mètres autour de votre position. Les éléments plus éloignés ne peuvent pas être ajoutés.

## Quel type ? {#typ}

Choisissez ce que vous voyez. En cas de doute, choisissez le type que vous reconnaissez et laissez les autres champs vides.

<div class="types">
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-pillar"/></svg>
    <div><h3>Pilier</h3><p>Une colonne hors sol, généralement rouge ou jaune, avec des raccords sur les côtés.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-underground"/></svg>
    <div><h3>Souterrain</h3><p>Une plaque au sol, souvent accompagnée d’un panneau rouge et blanc sur un mur ou un poteau proche.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-wall"/></svg>
    <div><h3>Mural</h3><p>Un raccord dans ou sur un mur de bâtiment, souvent derrière une petite porte.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-dry"/></svg>
    <div><h3>Colonne sèche</h3><p>Une conduite fixe sans pression d’eau. Les pompiers y pompent l’eau.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-cistern"/></svg>
    <div><h3>Citerne / réservoir</h3><p>Réservoir souterrain d’eau pour la lutte contre l’incendie, généralement avec un panneau et un raccord d’aspiration.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-suction"/></svg>
    <div><h3>Point d’aspiration</h3><p>Emplacement aménagé près d’un étang, d’un lac ou d’une rivière, où les pompiers puisent directement l’eau.</p></div>
  </article>
</div>

Tout en bas se trouve aussi **Défibrillateur**. Choisissez-le pour ajouter un AED au lieu d’une borne ; le formulaire affiche alors ses propres champs. Voir [Défibrillateurs](../aed/).

:::figure form-type spots=main,more,aed,sign
Choix du type : (1) les deux types les plus courants, (2) autres points d’eau, (3) défibrillateur, (4) panneau, uniquement pour les bornes souterraines.
:::

### Panneau des bornes souterraines {#schild}

Une borne souterraine peut être difficile à trouver sous la neige, les feuilles ou une voiture. Le panneau sert à la localiser. En Allemagne, il a un bord rouge, un grand **H**, le diamètre et deux distances. Choisissez :

- **Oui** s’il y a un panneau.
- **Non** si vous êtes certain qu’il n’y en a pas.
- **Inconnu** si vous n’en voyez pas ou si vous avez un doute.

Par exemple, si le panneau indique *H 100*, **100** est le diamètre de la conduite en millimètres. Saisissez-le dans le champ *Diamètre* ci-dessous.

## Position et autres données {#details}

:::figure form-details spots=position,diameter,ref,source
Les données sous le type : (1) position, (2) diamètre, (3) numéro, (4) source d’eau.
:::

Tous les champs sont facultatifs. Les champs laissés vides ne sont pas enregistrés.

| Champ | À renseigner | Balise créée |
| --- | --- | --- |
| **Position** | Où se trouve la borne ? *Trottoir*, *Rue*, *Parking*, *Espace vert* ou *Aucun*. | `fire_hydrant:position` |
| **Diamètre / taille** | Diamètre de la conduite en millimètres, p. ex. `80`, `100`, `150`. Il figure sur le panneau. Bornes uniquement. | `fire_hydrant:diameter` |
| **Volume** | Capacité en m³, p. ex. `100`. Citernes uniquement. | `water_tank:volume` |
| **Numéro / référence** | Numéro sur la borne ou son panneau, s’il y en a un. | `ref` |
| **Source d’eau** | Origine de l’eau. Pour les nouvelles bornes, *Réseau* est présélectionné ; pour les points d’aspiration, p. ex. *Étang* ou *Rivière*. | `water_source` |
| **Note** | Indication pour les autres contributeurs, p. ex. « souvent recouverte par des voitures ». Elle est publique. | `note` |

:::warn Uniquement les informations dont vous êtes sûr
Un diamètre erroné est pire qu’aucun diamètre. Les sapeurs-pompiers planifient à partir de ces données. Ne devinez pas : lisez l’indication sur le panneau ou la borne.
:::

## Envoyer les données {#hochladen}

Tout est correct ? Touchez **ENVOYER À OSM**. L’application vous montre ce qu’elle fait :

:::steps
1. **Trouver le nom du lieu :** l’application demande à Nominatim le nom de la rue et de la commune. Le nom est ajouté à la description de la modification.
2. **Ouvrir un groupe de modifications :** OpenStreetMap crée un groupe, p. ex. *« Adding Hydrant in Nürnberg via Hydranten Jäger »*.
3. **Enregistrer la borne :** le point est créé avec ses balises.
4. **Fermer le groupe :** c’est terminé. L’ID du nouveau nœud et le numéro du groupe s’affichent.
:::

:::figure upload
Envoi réussi : l’application affiche le journal, l’ID du nouveau nœud et le numéro du groupe de modifications.
:::

Touchez **Terminé**. Vous revenez à l’écran d’accueil et la nouvelle borne apparaît déjà sur la carte.

:::note Quand les autres la verront-ils ?
Elle est enregistrée immédiatement dans OpenStreetMap. Les cartes comme [OpenFireMap](https://openfiremap.org/) la reprennent généralement en quelques minutes ou quelques heures.
:::

### En cas de problème {#fehler}

- **« Aucun identifiant OSM trouvé » :** vous n’êtes pas connecté à OpenStreetMap. Connectez-vous dans les paramètres ; voir [Bien démarrer](../getting-started/#anmelden).
- **« Échec de l’envoi » :** la connexion a probablement été interrompue. Vérifiez-la et réessayez ; le formulaire est conservé.
- D’autres réponses figurent dans la [FAQ](../faq/#probleme).
