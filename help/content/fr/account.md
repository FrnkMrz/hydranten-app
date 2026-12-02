---
title: Compte, grades <em>et historique.</em>
nav: Compte et grades
eyebrow: Paramètres
icon: i-rank
summary: Votre grade, l’historique des modifications, la déconnexion et la réinitialisation.
description: Paramètres d’Hydranten Jäger : compte OSM, style de carte, grades des pompiers, historique et réinitialisation de l’application.
lead: Les paramètres indiquent votre identité sur OpenStreetMap, le nombre de bornes ajoutées et vos modifications récentes.
order: 7
---

## Paramètres {#einstellungen}

Ouvrez-les en touchant le bouton portant votre nom (ou *Connexion OSM*) en bas de l’écran d’accueil.

:::figure settings spots=style,account,history,back
Paramètres : (1) style de carte, (2) compte OSM, (3) historique, (4) retour à la carte.
:::

1. **Style de carte :** OpenFireMap, standard, satellite ou topographique. Voir [La carte](../map/#kartenstil).
2. **Compte OSM :** votre nom OpenStreetMap. Vous pouvez vous connecter ou vous déconnecter ici.
3. **Historique :** vos dernières modifications.
4. **Retour** à l’écran d’accueil.

En dessous figurent **votre grade**, un lien vers cette documentation et l’option *Réinitialiser l’App (Urgence)*.

## Grades {#dienstgrade}

Chaque borne que vous ajoutez vous fait progresser dans les grades des sapeurs-pompiers volontaires de Bavière, en Allemagne. C’est simplement une petite motivation. Les noms des grades restent en allemand.

:::pair
:::figure settings-rank
Votre grade actuel, son insigne et votre progression vers le suivant.
:::
:::figure ranks
Touchez votre grade pour voir tous les niveaux. Ceux que vous avez atteints sont éclairés.
:::
;;;

| Grade | À partir de ce nombre de bornes |
| --- | --- |
| Feuerwehranwärter (recrue) | 0 |
| Feuerwehrmann (sapeur-pompier) | 10 |
| Oberfeuerwehrmann | 50 |
| Hauptfeuerwehrmann | 100 |
| Löschmeister | 200 |
| Oberlöschmeister | 400 |
| Hauptlöschmeister | 600 |
| Brandmeister | 1 000 |
| Oberbrandmeister | 2 500 |
| Hauptbrandmeister | 5 000 |
| Kommandant (commandant) | 10 000 |
| Kreisbrandmeister | 25 000 |
| Kreisbrandinspektor | 50 000 |
| Kreisbrandrat (chef des pompiers du district) | 100 000 |

### Qu’est-ce qui compte ? {#was-zaehlt}

Chaque **borne, citerne ou point d’aspiration** d’OpenStreetMap dont la version actuelle est associée à votre compte compte. Cela inclut les objets ajoutés avec d’autres logiciels et les bornes que vous avez seulement corrigées. Les défibrillateurs ne comptent pas.

Si quelqu’un modifie ensuite l’une de vos bornes, elle compte pour cette personne à partir de ce moment-là. Votre total peut donc aussi diminuer.

L’application demande le total à un serveur Overpass public et le conserve sur votre téléphone pendant une heure. Si les serveurs sont occupés, le message *« Rang indisponible pour le moment »* s’affiche. Touchez à nouveau le grade plus tard.

## Historique {#verlauf}

:::figure history
Historique : les dix dernières modifications clôturées, avec la date, la description et le logiciel utilisé.
:::

L’**Historique** affiche les dix dernières modifications que vous avez clôturées sur OpenStreetMap. Touchez le numéro d’une modification pour l’ouvrir sur openstreetmap.org et consulter les balises enregistrées.

## Se déconnecter {#abmelden}

**Déconnexion** coupe le lien entre l’application et votre compte OSM. Le jeton d’accès est supprimé de votre téléphone. Vos modifications sur OpenStreetMap restent inchangées.

Pour révoquer également l’autorisation côté OpenStreetMap, ouvrez les paramètres de votre compte sur openstreetmap.org, puis *Applications OAuth 2*, et retirez l’autorisation d’Hydranten Jäger.

## Réinitialiser l’application {#zuruecksetzen}

Tout en bas des paramètres se trouve **Réinitialiser l’App (Urgence)**. Cette option supprime tout ce que l’application a enregistré sur le téléphone : connexion, langue, style de carte, dernière position et cache. Ensuite, l’application redémarre comme lors de la première utilisation.

N’utilisez cette option que si l’application est bloquée ou affiche un comportement étrange. Vos données OpenStreetMap ne sont pas affectées.
