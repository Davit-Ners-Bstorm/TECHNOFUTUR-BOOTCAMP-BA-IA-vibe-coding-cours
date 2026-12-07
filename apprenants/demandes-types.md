# Demandes types

Des points de départ à adapter. Les règles permanentes du projet sont déjà dans `AGENTS.md` et `docs/rules/` : inutile de les répéter dans chaque demande.

## Planifier une tâche (agent Plan)

```text
Tâche T4 de docs/STATUS.md : filtrer la liste par thème (F2 dans PROJECT.md).
Propose un plan : fichiers modifiés, étapes, vérification de chaque critère d'acceptation de F2.
N'ajoute pas de dépendance. Si quelque chose n'est pas clair dans F2, pose-moi la question.
```

## Implémenter un plan validé (agent Agent)

```text
Implémente le plan validé pour T4, avec la modification suivante : [ajustement éventuel].
À la fin, indique ce que tu as vérifié, comment, et ce que tu n'as pas pu vérifier.
Mets à jour docs/STATUS.md. Ne fais pas de commit.
```

## Faire expliquer du code (agent Ask)

```text
Explique la fonction renderList de public/js/app.js ligne par ligne,
pour quelqu'un qui connaît les bases de JavaScript.
Pourquoi utilise-t-elle textContent plutôt que innerHTML ?
```

## Signaler un bug

```text
Bug sur T5 (F3) :
- Étapes : filtrer sur le thème « HTML », cliquer sur « Supprimer » sur la première fiche, confirmer.
- Attendu : la fiche HTML disparaît.
- Obtenu : une fiche d'un autre thème disparaît.
- Console : aucune erreur.
Cherche la cause avant de modifier quoi que ce soit, et explique-la-moi.
Propose ensuite une correction limitée à ce bug.
```

## Planifier avec le planificateur (agent Planificateur sélectionné)

```text
Tâche T5 de docs/STATUS.md (F3 dans PROJECT.md).
Propose un plan selon tes instructions.
```

## Déléguer la relecture à un subagent (agent Agent)

```text
Implémente le plan validé pour T5.
Ensuite, utilise le subagent Relecteur : donne-lui la tâche et la liste
des fichiers que tu as modifiés.
Présente-moi son rapport tel quel, puis propose les corrections
sans les appliquer.
```

## Fin de session : rédiger le handoff

```text
Nous arrêtons la session. Complète docs/HANDOFF.md selon son modèle :
travail réalisé, fichiers modifiés, décisions prises, vérifications effectuées
(avec leur résultat), problèmes connus, prochaines étapes.
N'indique comme vérifié que ce que tu as réellement exécuté ou constaté pendant cette session.
Ne modifie aucun autre fichier.
```

## Reprendre dans une nouvelle session

```text
Tu reprends ce projet sans accès à la session précédente.
Lis AGENTS.md, docs/STATUS.md, docs/HANDOFF.md et les ADR de docs/decisions/.
Résume en quelques lignes : l'état du projet, ce qui a été fait lors de la dernière session,
les problèmes connus et la prochaine étape que tu proposes.
Ne modifie aucun fichier avant que j'aie validé ce résumé.
```
