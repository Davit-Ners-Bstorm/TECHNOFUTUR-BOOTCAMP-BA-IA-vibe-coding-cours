# Exercice 2 — Formuler des demandes

## Énoncé

Voici trois demandes réellement envoyées à un agent sur le projet `exercice-01` (liste de courses). Elles ont produit des résultats décevants.

1. « Ajoute une suppression. »
2. « Les doublons, c'est pas bien. Corrige. »
3. « Rends la page plus jolie. »

Réécrivez chacune d'elles pour qu'un agent puisse la réaliser sans deviner.

## Étapes

1. Pour chaque demande, listez ce que l'agent devrait deviner. Exemple : supprimer quoi ? avec quel bouton ? avec ou sans confirmation ?
2. Réécrivez la demande avec quatre rubriques :
   - **Objectif** : le résultat attendu, du point de vue de l'utilisateur.
   - **Contexte utile** : les fichiers concernés, le comportement actuel.
   - **Contraintes** : ce qui ne doit pas changer, ce qui est interdit.
   - **Critère de fin** : comment vérifier que c'est terminé.
3. Relisez vos trois demandes. Repérez les phrases qui se répètent ou qui vaudraient pour toutes les demandes futures du projet (par exemple : « n'ajoute pas de dépendance »). Notez-les à part.
4. Envoyez l'une de vos demandes à l'agent Plan. Le plan correspond-il à ce que vous attendiez ? Si non, est-ce un problème de demande ou de contexte ?

## Objectifs pédagogiques

- Identifier les informations implicites d'une demande.
- Structurer une demande : objectif, contexte, contraintes, critère de fin.
- Distinguer ce qui relève de la demande ponctuelle de ce qui relève du contexte permanent du projet.

## Contraintes

- Chaque demande réécrite tient en moins de dix lignes.
- Le critère de fin doit pouvoir être vérifié en utilisant la page, sans lire le code.

## À conserver

Les phrases notées à l'étape 3 : elles serviront à rédiger `AGENTS.md` et les règles du projet au chapitre 3.
