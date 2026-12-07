# Exercice 4 — Concevoir et planifier le projet

## Énoncé

La coordination pédagogique de la formation vous a envoyé un brief : `projet/brief-fiches-de-revision.md`. À partir de ce brief, vous allez rédiger les besoins du projet, participer au choix technique, documenter cette décision et préparer la liste des tâches. Aucune ligne de code n'est écrite dans cet exercice, et aucun fichier n'est fourni : vous les construisez.

## Étapes

1. **Lire le brief et repérer les zones floues**
   Notez au moins trois questions que vous poseriez au client. Exemples : une fiche peut-elle exister sans thème ? Que signifie « retravailler en priorité ce qu'on ne sait pas encore » ?
2. **Rédiger `PROJECT.md`, sans l'agent**
   Rubriques attendues :
   - **Objectif** : le problème résolu, et pour qui.
   - **Utilisateurs** : qui utilise l'application, pour faire quoi.
   - **Fonctionnalités** : numérotées F1, F2…, chacune avec deux ou trois critères d'acceptation vérifiables sans lire le code, dont au moins un cas d'erreur ou un cas limite.
   - **Hors périmètre** : ce que l'application ne fera pas.
   - **Contraintes** : relisez la fin du brief.

   Pour chaque zone floue de l'étape 1, choisissez une réponse raisonnable et écrivez-la dans le document.
3. **Faire relire `PROJECT.md` par l'agent**
   Agent Ask : « Relis PROJECT.md. Signale les critères d'acceptation qui ne sont pas vérifiables et les ambiguïtés. Ne modifie aucun fichier. »
   Décidez vous-même des corrections.
4. **Choisir la stack (en groupe)**
   Le groupe compare les options avec le formateur, à partir des besoins et des contraintes de `PROJECT.md`.
5. **Documenter la décision**
   - Créez `docs/decisions/ADR-000-modele.md` à partir des quatre questions vues ensemble : quel problème et quelles contraintes ? qu'a-t-on décidé ? qu'a-t-on écarté, et pourquoi ? qu'est-ce que cela implique ?
   - Rédigez `docs/decisions/ADR-001-stack-technique.md` à partir de ce modèle.
   - Créez `docs/rules/architecture.md` : la stack, l'organisation des fichiers, la responsabilité de chaque fichier.
   - Complétez `AGENTS.md` avec les commandes du projet (installer, lancer, tester).
6. **Découper en tâches**
   - Créez `docs/STATUS.md` avec la structure vue ensemble : en cours, à faire, terminé, points d'attention.
   - Demandez à l'agent Plan de proposer un découpage de `PROJECT.md` en tâches.
   - Vérifiez que chaque tâche est courte, produit un résultat visible et se rattache à une fonctionnalité. Réordonnez si nécessaire, puis reportez les tâches dans `STATUS.md`.
7. **Commit** : `git commit -m "Besoins, décision technique et plan de tâches"`.

## Objectifs pédagogiques

- Transformer un besoin exprimé librement en exigences fonctionnelles vérifiables.
- Distinguer le périmètre du hors périmètre.
- Choisir une solution technique à partir des besoins, et justifier ce choix dans un ADR.
- Découper un projet en tâches réalisables une par une.

## Contraintes

- `PROJECT.md` est rédigé par vous. L'agent ne sert qu'à le relire.
- Chaque fonctionnalité a au moins un critère qui décrit un cas d'erreur ou un cas limite.
- La première tâche de `STATUS.md` met en place le projet ; chaque tâche suivante ajoute un comportement visible.
