# Exercice 1 — Prendre en main l'agent

## Énoncé

Le dossier `exercice-01` contient une petite page web : une liste de courses à laquelle on peut ajouter des articles. Vous allez explorer ce projet avec GitHub Copilot, puis faire planifier et réaliser une petite fonctionnalité par l'agent, en contrôlant chaque étape.

Fonctionnalité à ajouter : afficher sous le titre le nombre d'articles de la liste, mis à jour à chaque ajout.

## Étapes

1. **Ask** — Ouvrez le dossier `exercice-01` dans VS Code. Avec l'agent Ask, demandez ce que fait le projet et comment ses fichiers sont organisés.
   Vérifiez qu'aucun fichier n'a été modifié.
2. **Plan** — Avec l'agent Plan, demandez un plan pour la fonctionnalité.
   Avant de l'accepter : quels fichiers seront modifiés ? Le plan propose-t-il quelque chose que vous n'avez pas demandé ? Faites-le corriger si nécessaire.
3. **Agent** — Faites implémenter le plan. Lisez chaque demande d'approbation avant de répondre : que fait l'action, et est-elle nécessaire ?
4. **Relecture et test** — Relisez les fichiers modifiés. Ouvrez `index.html` dans le navigateur, ajoutez deux articles, vérifiez le compteur et la console du navigateur. Choisissez Keep ou Undo.
5. **Pour aller plus loin** — Restaurez un checkpoint antérieur à l'implémentation et constatez l'effet sur les fichiers et sur la conversation. Rejouez ensuite la demande : le résultat est-il identique ?

## Objectifs pédagogiques

- Distinguer les agents Ask, Plan et Agent.
- Lire une demande d'approbation et décider de l'accepter ou non.
- Relire une modification, l'accepter ou l'annuler.
- Revenir à un état antérieur avec un checkpoint.

## Contraintes

- Niveau de permission : Manual permissions.
- Aucune donnée personnelle dans vos demandes.
- Vous ne modifiez aucun fichier vous-même pendant cet exercice : tout passe par l'agent.

## À noter pour la mise en commun

- Le nombre d'approbations demandées, et pour quelles actions.
- Une différence entre votre plan et celui d'un autre participant.
