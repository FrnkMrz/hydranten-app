---
title: Questions <em>et aide.</em>
nav: Questions et aide
eyebrow: FAQ
icon: i-question
topnav: yes
summary: Questions fréquentes et solutions en cas de problème.
description: Réponses aux questions courantes sur Hydranten Jäger et aide en cas de souci de GPS, boussole, appareil photo, connexion ou envoi.
lead: Les questions les plus fréquentes et les solutions quand quelque chose bloque. Votre question ne figure pas ici ? Écrivez-nous.
order: 8
---

## Généralités {#allgemein}

### Est-ce une application officielle des sapeurs-pompiers ? {#offiziell}

Non. Hydranten Jäger est un projet communautaire gratuit fondé sur OpenStreetMap. Les données cartographiées sont publiques, mais ne remplacent pas les plans de bornes officiels des fournisseurs d’eau.

### L’application est-elle payante ? {#kosten}

Non. Elle est gratuite, sans publicité ni suivi. Son code source est ouvert ([GitHub](https://github.com/FrnkMrz/hydranten-app)).

### Dois-je installer quelque chose ? {#installation}

Non. L’application fonctionne dans votre navigateur. Pour y accéder plus rapidement, ajoutez-la à l’écran d’accueil ; voir [Bien démarrer](../getting-started/#installieren).

### Ai-je besoin d’un compte OSM ? {#konto}

Pas pour consulter la carte. Pour envoyer, modifier ou supprimer des données, oui : chaque modification OpenStreetMap est associée à un compte. Le compte est gratuit.

### L’application fonctionne-t-elle partout ? {#weltweit}

Oui, dans le monde entier. En Allemagne, en Autriche, en Suisse, au Liechtenstein et au Luxembourg, la carte charge particulièrement vite grâce à un jeu de données régional. Ailleurs, les données viennent directement d’OpenStreetMap.

### Quand les autres verront-ils ma borne ? {#sichtbar}

Elle apparaît tout de suite dans l’application et est enregistrée dans OpenStreetMap dès l’envoi. Les cartes et services utilisant OSM la reprennent généralement en quelques minutes ou quelques heures.

### À quoi servent les grades ? {#dienstgrade}

Plus le nombre de bornes associées à votre compte augmente, plus vous progressez dans les grades bavarois, de Feuerwehranwärter (recrue) à Kreisbrandrat (chef des pompiers du district). Voir [Compte et grades](../account/#dienstgrade).

### Puis-je cartographier des bornes sur un terrain privé ? {#privat}

Oui, si vous pouvez les voir depuis un espace public. N’entrez pas dans une propriété sans autorisation.

## Confidentialité {#datenschutz}

### Ma photo est-elle enregistrée quelque part ? {#foto}

Non. La photo est traitée temporairement dans le navigateur. Elle n’est ni envoyée ni analysée. Si vous choisissez de l’enregistrer ou de la partager, une copie avec la position GPS est créée sur votre téléphone.

### Que montre OpenStreetMap à mon sujet ? {#oeffentlich}

Votre nom d’utilisateur OSM, l’heure de la modification et ce que vous avez changé. OpenStreetMap fonctionne ainsi : chaque modification est consultable publiquement. Personne ne voit où vous étiez lorsque vous avez pris la photo, seulement la position de la borne.

### Que stocke l’application sur mon téléphone ? {#lokal}

La connexion, la langue, le style de carte, votre dernière position et les bornes ajoutées ou supprimées récemment. Ces informations restent dans le stockage du navigateur. *Réinitialiser l’application* dans les paramètres les efface toutes. La liste détaillée figure dans la [politique de confidentialité](/datenschutz/#en).

## En cas de problème {#probleme}

### « GPS indisponible » ou « Aucune position suffisamment précise » {#gps}

- Le navigateur est-il autorisé à accéder à la position ? Voir [Bien démarrer](../getting-started/#freigaben).
- La **localisation précise** est-elle activée ? L’application exige une précision d’au moins 40 mètres.
- Sortez, loin des grands bâtiments.
- Ouvrez brièvement une application de cartes pour réactiver le GPS, puis revenez.

### Le repère est décalé {#marker}

Le métal à proximité perturbe souvent la boussole : voitures, lampadaires ou clôtures. Faites quelques pas et bougez le téléphone en dessinant un huit. Avant l’envoi, vous pouvez toujours déplacer le repère à la main.

### La boussole affiche 0° ou ne bouge pas {#kompass}

Sur iPhone, l’application a besoin de l’autorisation **Mouvement et orientation**. Elle est demandée lorsque vous touchez COMMENCER. Si vous l’avez refusée, fermez entièrement l’application et rouvrez-la. Les ordinateurs n’ont généralement pas de boussole ; le repère reste alors sur votre position.

### « Caméra indisponible » {#kamera}

Autorisez l’appareil photo dans le navigateur et fermez les applications qui l’utilisent (p. ex. un appel vidéo).

### Aucune borne n’apparaît sur la carte {#keine-hydranten}

- Le message *« Les données des hydrants sont indisponibles »* apparaît-il en haut ? Votre connexion est peut-être coupée ou les serveurs surchargés. Attendez un peu et touchez le bouton de localisation.
- Il est possible qu’aucune borne n’ait encore été cartographiée dans votre secteur. C’est justement une bonne raison d’être ici !

### Impossible de se connecter {#anmeldung}

- Votre navigateur autorise-t-il les fenêtres pop-up et les redirections vers openstreetmap.org ?
- Si vous ne revenez pas à l’application après la connexion, rouvrez hydrantenjaeger.de et réessayez.
- Pour *« 401 »* ou *« Aucun identifiant OSM trouvé »*, déconnectez-vous dans les paramètres, puis reconnectez-vous.

### Échec de l’envoi {#upload}

Vérifiez votre connexion Internet et réessayez. Le formulaire est conservé. Si l’application signale un **conflit**, quelqu’un vient de modifier la borne. Consultez les changements, choisissez *Recharger la version actuelle* et saisissez à nouveau votre modification.

### L’application se bloque ou affiche d’anciennes données {#haengt}

1. Fermez complètement l’application, puis rouvrez-la.
2. Si une nouvelle version est proposée, touchez **Mettre à jour**.
3. Si cela ne suffit pas : Paramètres › **Réinitialiser l’App (Urgence)**. Vous devrez ensuite vous reconnecter.

## Contact {#kontakt}

Vous avez trouvé un bug ou une idée ? Écrivez à [info@openfiremap.org](mailto:info@openfiremap.org) ou ouvrez un [ticket sur GitHub](https://github.com/FrnkMrz/hydranten-app/issues). Le modèle de téléphone, le navigateur et une capture d’écran sont utiles.
