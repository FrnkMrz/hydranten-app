---
title: Fonctionnement <em>technique.</em>
nav: Technologie
eyebrow: Sous le capot
icon: i-code
topnav: yes
summary: Sources de données, calcul des 3 mètres, OAuth, envoi et sécurité.
description: Comment Hydranten Jäger est conçu : une application web sans serveur propre, des données de bornes venant d’OpenFireMap et d’Overpass, le décalage de 3 mètres, OAuth 2.0 avec PKCE, l’envoi à OpenStreetMap, la sécurité et la confidentialité.
lead: Pour celles et ceux qui veulent savoir ce qui se passe au toucher d’un bouton. En bref, tout fonctionne dans votre navigateur. Les données sont enregistrées directement dans OpenStreetMap ; aucun serveur propre ne les stocke.
order: 9
---

## En bref {#ueberblick}

:::diagram architecture
L’application fonctionne entièrement dans le navigateur. Elle communique directement avec OpenStreetMap, les sources de données cartographiques et les serveurs de tuiles. Aucun serveur Hydranten Jäger ne conserve les données des utilisateurs.
:::

- **Pas de serveur backend propre.** hydrantenjaeger.de ne sert que des fichiers statiques (GitHub Pages). Tout le reste se passe dans votre navigateur.
- **Les données appartiennent à OpenStreetMap.** Vos contributions sont directement intégrées à la carte mondiale libre, sous l’[Open Database License](https://www.openstreetmap.org/copyright).
- **Code ouvert.** Le code complet se trouve sur [GitHub](https://github.com/FrnkMrz/hydranten-app) (licence MIT).

## L’application web {#web-app}

| Composant | Utilité |
| --- | --- |
| **JavaScript Vanilla** (modules ES) | Toute l’application, sans framework. Léger et rapide à charger. |
| **Vite** | Serveur de développement et compilation de production. |
| **Tailwind CSS** | Mise en forme. |
| **Leaflet** | Cartes de l’écran d’accueil et du formulaire. |
| **vite-plugin-pwa / Workbox** | Service worker : fichiers accessibles hors ligne et avis de mise à jour. |
| **geolib** | Calcul géodésique du décalage de 3 mètres. |
| **piexifjs** | Écriture de la position GPS dans les données EXIF de la photo enregistrée. |
| **pmtiles** et tuiles vectorielles | Lecture du jeu régional de bornes et de la carte OpenFireMap. |
| **MapLibre GL** | Dessin du fond de carte vectoriel OpenFireMap (WebGL). |

L’application est une **application web progressive** (PWA). Le service worker met en cache l’application (HTML, JavaScript, CSS, icônes) pour qu’elle démarre rapidement. Les tuiles de carte et les données de bornes nécessitent une connexion. Une fois par heure, l’application recherche une nouvelle version et demande confirmation avant de recharger, afin de ne pas perdre une contribution en cours.

## Origine des données de bornes {#daten-laden}

:::diagram loading
D’abord, le jeu régional rapide, puis la mise à jour en direct d’Overpass. Hors de cette zone, l’application interroge directement Overpass.
:::

À partir du zoom 14, l’application charge dans la zone visible les points balisés `emergency=fire_hydrant`, `water_tank`, `suction_point` et `defibrillator`.

:::steps
1. **Jeu régional :** si la zone se trouve en Allemagne, Autriche, Suisse, Liechtenstein ou Luxembourg, l’application lit les points d’un fichier PMTiles produit par le [pipeline OpenFireMap](https://openfiremap.org/) (`pipeline.openfiremap.org`). Ce fichier est généré régulièrement à partir d’OpenStreetMap. Les requêtes HTTP Range ne chargent que les tuiles nécessaires : la carte apparaît en quelques centaines de millisecondes.
2. **Mise à jour en direct :** l’application demande ensuite à Overpass uniquement les points **plus récents** que le jeu (`newer:`). Ils remplacent les anciennes données. En cas d’échec, les données régionales restent visibles.
3. **Overpass directement :** hors de cette zone, ou si le jeu est inaccessible, tous les points viennent d’Overpass.
:::

**Résilience d’Overpass.** Les serveurs Overpass publics sont souvent occupés. L’application alterne donc entre quatre instances : `overpass-api.de`, `lz4.overpass-api.de`, `z.overpass-api.de` et `overpass.kumi.systems`. En cas d’erreur réseau, de délai dépassé (12 s par requête), de surcharge (429, 5xx) ou d’autre erreur HTTP, elle passe au serveur suivant. Un serveur qui vient de limiter les requêtes est mis en pause pendant 30 à 90 secondes. Seule une erreur HTTP 400 interrompt immédiatement la recherche, car une requête mal formée échouerait partout.

**Cache.** L’application conserve en mémoire pendant trois minutes les zones déjà chargées (jusqu’à douze) pour éviter une nouvelle requête lors de petits déplacements.

## Fond de carte OpenFireMap {#grundkarte}

Le style par défaut *OpenFireMap* est une carte vectorielle. L’application charge un fichier PMTiles de `pipeline.openfiremap.org`, uniquement pour la zone visible, puis l’affiche avec MapLibre au-dessus de la carte OpenStreetMap classique. Le style est conçu pour les interventions : zones calmes sans rouge, numéros de maison lisibles tôt, sens uniques, ponts, tunnels, passages à niveau et bâtiments importants en cas d’urgence.

La carte est disponible en Allemagne, Autriche et Suisse. Hors de cette zone, ou en cas d’échec du fichier, d’une requête Range ou de WebGL, la carte OpenStreetMap située dessous reste visible. Les bornes en sont indépendantes : elles sont toujours affichées au-dessus sous forme de points.

## Modifications visibles immédiatement {#sofort-sichtbar}

Après l’envoi, Overpass et le jeu régional mettent un peu de temps à intégrer les changements. Pour afficher immédiatement une borne, l’application mémorise dans le stockage du navigateur les points créés, modifiés et supprimés (`created_hydrants`, `updated_hydrants`, `deleted_hydrants`). Elle superpose cette liste aux données chargées lors de l’affichage de la carte. Cette technique s’appelle une **interface optimiste**.

## Décalage de 3 mètres {#versatz}

:::diagram offset
Le point de départ est la position GPS. L’application avance de 3 mètres dans la direction du regard et y place le repère.
:::

1. **Position :** au déclenchement, l’application récupère une position récente et précise (`enableHighAccuracy`). Elle l’accepte uniquement si elle date de moins de 20 secondes et si sa précision est d’au moins 40 mètres.
2. **Direction :** si le GPS fournit la direction du déplacement, l’application l’utilise. Sinon, elle consulte la boussole : `deviceorientationabsolute` sur Android et `webkitCompassHeading` sur iPhone. Un filtre passe-bas (facteur 0,15) lisse les mesures instables.
3. **Calcul :** avec `computeDestinationPoint` de geolib, l’application calcule le point situé à 3 mètres dans cette direction sur l’ellipsoïde terrestre, et non sur une carte plane.
4. **Sans direction :** le repère reste sur la position GPS.

Le repère ne peut ensuite être déplacé que d’environ 200 mètres (±0,002°), afin d’éviter l’ajout dans OpenStreetMap de points éloignés.

## Connexion avec OAuth 2.0 et PKCE {#anmeldung}

L’application utilise le standard **OAuth 2.0 avec code d’autorisation et PKCE**, recommandé pour les applications sans serveur propre :

:::steps
1. L’application crée un **vérificateur de code** aléatoire et en déduit un **défi de code** avec SHA-256, ainsi qu’un **état** aléatoire pour détecter les réponses falsifiées.
2. Elle vous redirige vers `openstreetmap.org/oauth2/authorize` et demande les droits `read_prefs` (lire votre nom) et `write_api` (modifier les données cartographiques).
3. Vous vous connectez **sur OpenStreetMap**. L’application ne voit jamais votre mot de passe.
4. OpenStreetMap vous renvoie un code à usage unique. L’application vérifie l’état et échange le code et le vérificateur contre un jeton d’accès.
5. Le jeton est conservé dans le stockage du navigateur (`osm-auth`) et renouvelé automatiquement avant son expiration.
:::

L’identifiant client de l’application est public. Avec PKCE, c’est prévu et ce n’est pas un secret.

## Envoi vers OpenStreetMap {#hochladen}

:::diagram upload
Chaque envoi crée un petit groupe de modifications indépendant : l’ouvrir, écrire un point et le fermer.
:::

Chaque modification passe par l’API OSM 0.6 en trois étapes :

1. **Ouvrir un groupe de modifications** (`PUT /changeset/create`) avec les balises `created_by=Hydranten Jäger v<version>`, `comment` (p. ex. *« Adding Hydrant in Nürnberg via Hydranten Jäger »*) et `locale`. Le nom du lieu est ajouté au commentaire après une recherche inversée avec **Nominatim**.
2. **Écrire le point :** `PUT /node/create` pour une nouvelle borne. En modification, `PUT /node/<id>` avec le numéro de version lu à l’ouverture. En suppression, `DELETE /node/<id>`.
3. **Fermer le groupe** (`PUT /changeset/<id>/close`).

Lors d’une modification, seules les balises modifiées sont écrites. Si quelqu’un a modifié le point entre-temps (version différente, **409 Conflict**), l’application n’écrase rien. Elle charge la version actuelle, indique ce qui a changé depuis le chargement et vous laisse choisir : garder le brouillon ou recharger. Un point ne peut être déplacé que si l’API OSM confirme qu’il n’appartient à aucune voie. En cas d’incertitude, la position reste verrouillée. Toutes les valeurs sont échappées pour XML avant l’envoi. Les identifiants de nœud et de groupe sont validés avant leur insertion dans une adresse.

## Balises écrites {#tags}

| Type dans l’application | Balises |
| --- | --- |
| Pilier | `emergency=fire_hydrant` + `fire_hydrant:type=pillar` |
| Souterrain | `emergency=fire_hydrant` + `fire_hydrant:type=underground` |
| Mural | `emergency=fire_hydrant` + `fire_hydrant:type=wall` |
| Colonne sèche | `emergency=fire_hydrant` + `fire_hydrant:type=dry_hydrant` |
| Citerne / réservoir | `emergency=water_tank` |
| Point d’aspiration | `emergency=suction_point` |
| Défibrillateur | `emergency=defibrillator` |

Selon le type et les informations saisies, ces balises sont ajoutées :

| Information | Balise | Valeurs |
| --- | --- | --- |
| Position | `fire_hydrant:position` | `sidewalk`, `lane`, `parking_lane`, `green` |
| Diamètre | `fire_hydrant:diameter` | millimètres, p. ex. `100` |
| Volume (citerne) | `water_tank:volume` | p. ex. `100 m3` |
| Numéro | `ref` | texte libre |
| Source d’eau | `water_source` | `main`, `groundwater`, `pond`, `lake`, `river`, `reservoir` |
| Panneau (souterrain) | `fire_hydrant:diameter:signed`, `ref:signed` | `yes` / `no` |
| Note | `note` | texte libre |
| Données AED | `defibrillator:location`, `access`, `opening_hours`, `indoor`, `level`, `operator`, `phone`, `description`, `ref` | voir [Défibrillateurs](../aed/#angaben) |

Lors d’une modification, seules les balises modifiées sont enregistrées ; toutes les autres restent inchangées. Si un changement de type supprime des balises, l’application les montre d’abord. Pour les défibrillateurs, aucune balise n’est jamais supprimée. Les balises utilisées figurent aussi dans le [fichier taginfo](/taginfo.json) lisible par machine.

## Photo et EXIF {#foto}

La photo vient de l’image de la caméra dans un élément `<canvas>` et reste en mémoire sous forme de blob. Elle n’est jamais transmise. Si vous enregistrez une copie, `piexifjs` écrit la position de la borne dans les données GPS EXIF du JPEG. Sur téléphone, l’application ouvre le menu de partage (Web Share API) ; sur ordinateur, elle lance un téléchargement.

## Grade {#rang}

Pour calculer votre grade, l’application demande à Overpass combien de points `emergency=fire_hydrant`, `suction_point` ou `water_tank` ont été modifiés en dernier par votre nom OSM (`node(user:"…")` avec `out count`). Cette requête mondiale ne porte pas sur une zone de carte. L’application utilise les mêmes quatre serveurs et attend jusqu’à 50 secondes. Le résultat est conservé une heure.

## Sécurité {#sicherheit}

- **Politique de sécurité du contenu :** l’application ne charge des scripts que depuis sa propre adresse et ne communique qu’avec les services explicitement autorisés (OpenStreetMap, Overpass, Nominatim, pipeline OpenFireMap et serveurs de tuiles). Les scripts intégrés, plug-ins et cadres sont bloqués.
- **Aucun script tiers**, suivi, publicité ou cookie.
- **Les données OpenStreetMap sont du texte non fiable.** Les noms et les balises sont échappés ou ajoutés comme `textContent`, jamais interprétés comme HTML.
- **Politique de référent** `strict-origin` : les autres services voient au plus que la requête vient de hydrantenjaeger.de, pas la page d’origine.
- **Dépendances :** CI recherche les vulnérabilités connues avec `npm audit` à chaque compilation.

Vous avez trouvé un problème de sécurité ? Ne le signalez pas publiquement ; écrivez à [info@openfiremap.org](mailto:info@openfiremap.org).

## Confidentialité, techniquement {#datenschutz}

| Service | Données reçues | Quand |
| --- | --- | --- |
| GitHub Pages (hydrantenjaeger.de) | Adresse IP (journal serveur) | À l’ouverture de l’application et de la documentation |
| Tuiles : OpenStreetMap, Esri, OpenTopoMap | Adresse IP, secteur cartographique | À l’affichage de la carte, selon le style |
| Pipeline OpenFireMap | Adresse IP, secteur cartographique | Chargement des bornes DE, AT, CH, LI, LU et carte OpenFireMap DE, AT, CH |
| Serveurs Overpass | Adresse IP, secteur cartographique, nom OSM pour le grade | Chargement des bornes et calcul du grade |
| Nominatim | Adresse IP, position de la borne | Lors de l’envoi (nom du lieu dans le commentaire) |
| OpenStreetMap | Jeton, données de la borne, position | Connexion, envoi, modification et suppression |

Sur le téléphone, l’application conserve dans `localStorage` : le jeton (`osm-auth`), votre nom OSM et votre photo de profil, la langue, le style de carte, votre dernière position, les listes permettant l’affichage immédiat et le nombre de points du grade en cache. La photo et les images de l’appareil photo ne sont jamais enregistrées ni transmises. Le texte juridiquement contraignant figure dans la [politique de confidentialité](/datenschutz/#en).

Cette documentation ne charge rien depuis d’autres serveurs : ni polices, ni scripts, ni outils d’analyse.

## Qualité et publication {#qualitaet}

Chaque modification du code passe par un processus GitHub Actions :

1. **Lint** avec ESLint et **contrôle de sécurité** des dépendances.
2. **Traductions :** les 15 langues doivent contenir tous les textes. L’allemand et l’anglais sont obligatoires.
3. **Tests unitaires et d’intégration** avec Vitest : logique des balises, connexion, bascule Overpass, règles de sécurité et pages de confidentialité.
4. **Compilation de production**, documentation comprise.
5. **Tests de bout en bout sur mobile** avec Playwright sur un Pixel 5 et un iPhone 12 simulés : ajout et modification d’une borne, connexion, carte et pages légales.

La nouvelle version n’est publiée sur GitHub Pages que si toutes les étapes réussissent.

## Cette documentation {#doku}

La documentation est générée depuis les fichiers Markdown du dossier `help/` du projet. Un script Playwright prend automatiquement les captures de l’application réelle au format téléphone, avec GPS, boussole, appareil photo et connexion simulés. Il mesure aussi la position des boutons pour que les numéros restent justes lorsque l’interface change. Rien n’est envoyé durant ce processus.

## Liens {#links}

- [Code source sur GitHub](https://github.com/FrnkMrz/hydranten-app)
- [OpenFireMap](https://openfiremap.org/) : la carte des données
- [Wiki OSM : bornes incendie](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Dfire_hydrant)
- [Wiki OSM : défibrillateurs](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Ddefibrillator)
- [API Overpass](https://wiki.openstreetmap.org/wiki/Overpass_API)
- [OAuth 2.0 sur OpenStreetMap](https://wiki.openstreetmap.org/wiki/OAuth)
