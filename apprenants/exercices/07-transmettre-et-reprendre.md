# Exercice 7 — Transmettre et reprendre le travail

## Énoncé

Votre session de développement se termine. Demain, c'est peut-être une nouvelle session, un autre modèle, un autre outil ou un autre développeur qui reprendra le projet, sans accès à votre conversation. Vous allez construire le document de transmission, le faire remplir, le valider, puis vérifier qu'une nouvelle session peut effectivement reprendre le travail. Vous terminerez en extrayant votre environnement réutilisable pour vos prochains projets.

## Étapes

1. **Construire le modèle de handoff**
   Créez `docs/HANDOFF.md` avec les rubriques construites ensemble : ce dont une nouvelle session a besoin pour reprendre (travail réalisé, fichiers modifiés, décisions prises, vérifications effectuées, problèmes connus, prochaines étapes).
2. **Faire remplir le handoff**
   Avant de fermer la session, demandez à l'agent de compléter `docs/HANDOFF.md` (demande type dans `demandes-types.md`).
3. **Valider le handoff**
   - Comparez la liste « Fichiers modifiés » avec `git status` et `git diff` : y a-t-il un fichier oublié ou en trop ?
   - Refaites au moins une des vérifications annoncées. Le résultat est-il celui indiqué ?
   - Supprimez ou corrigez toute affirmation que vous ne pouvez pas confirmer.
   - Si une information doit durer au-delà de la prochaine session, déplacez-la dans `docs/STATUS.md` ou dans un ADR.
   - Commitez.
4. **Reprendre dans une nouvelle session**
   - Ouvrez une nouvelle session de chat. Si votre accès le permet, choisissez un autre modèle.
   - Envoyez la demande de reprise (voir `demandes-types.md`).
   - Avant d'autoriser la moindre modification, comparez la reformulation de l'agent avec la réalité du projet : qu'a-t-il bien compris ? Qu'a-t-il manqué ?
   - Faites-lui réaliser une petite tâche ou correction, avec la boucle habituelle.
5. **Améliorer la transmission**
   Ce qui a manqué à la nouvelle session aurait-il dû se trouver dans `HANDOFF.md`, `STATUS.md`, un ADR ou `AGENTS.md` ? Corrigez le bon fichier.
6. **Extraire votre environnement réutilisable**
   - Copiez votre projet dans un dossier `mon-environnement-agentique`, sans `node_modules`, sans `.env` et sans code applicatif.
   - Remettez `PROJECT.md`, `docs/STATUS.md`, `docs/HANDOFF.md` et `docs/rules/architecture.md` à l'état de modèle : les rubriques, sans le contenu du projet.
   - Gardez `ADR-000-modele.md` et supprimez les ADR propres au projet.
   - Gardez vos agents de `.github/agents/`, en retirant de leurs instructions ce qui est propre aux fiches de révision.
   - Gardez dans `AGENTS.md`, `security.md` et `development.md` tout ce qui vaut pour vos futurs projets.

## Objectifs pédagogiques

- Distinguer l'état du projet (`STATUS.md`), les décisions (ADR) et la transmission de session (`HANDOFF.md`).
- Valider un document produit par l'agent au lieu de le croire sur parole.
- Reprendre un développement sans dépendre de la mémoire d'une conversation.
- Constituer un environnement de travail réutilisable.

## Contraintes

- `HANDOFF.md` ne contient que des affirmations vérifiées, ou explicitement signalées comme non vérifiées.
- La nouvelle session ne reçoit aucune autre information que la demande de reprise.
- L'environnement extrait ne contient aucune information propre au projet de fiches de révision.

## Pendant les trois jours de projet

- Le premier matin : copiez votre environnement, rédigez `PROJECT.md` pour votre projet, un ADR pour le choix technique, et la liste des tâches.
- Chaque soir : un `HANDOFF.md` validé et commité.
- Chaque matin : une nouvelle session qui reprend à partir de ce handoff.
