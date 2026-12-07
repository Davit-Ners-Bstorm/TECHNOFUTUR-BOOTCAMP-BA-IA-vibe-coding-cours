# Checklist — Vérifier le travail d'un agent

À parcourir à chaque tâche, avant d'accepter les modifications et de commiter. Sur une petite tâche, elle prend deux à trois minutes.

## Avant l'implémentation : le plan

- [ ] Le plan correspond à la tâche demandée, et seulement à elle.
- [ ] Les fichiers annoncés sont cohérents avec `docs/rules/architecture.md`.
- [ ] Le plan ne prévoit ni nouvelle dépendance ni changement de décision non validé.
- [ ] Le plan indique comment la tâche sera vérifiée.

## Pendant l'implémentation : les approbations

- [ ] Chaque commande approuvée est comprise : ce qu'elle fait, où elle agit, si elle est réversible.
- [ ] Aucune installation de paquet non prévue dans un ADR.
- [ ] Aucun accès à `.env` ni à un fichier hors du projet.

## Après l'implémentation : les modifications

- [ ] `git status` : les fichiers modifiés sont ceux attendus. Aucun fichier inattendu, aucun fichier supprimé par erreur.
- [ ] `git diff` : chaque modification est comprise. En cas de doute, demander une explication à l'agent.
- [ ] Pas de code supprimé sans raison, pas de code mort, pas de duplication.
- [ ] Les règles de `docs/rules/development.md` sont respectées (noms, taille des fonctions, langue).

## Fonctionnement

- [ ] Chaque critère d'acceptation de la fonctionnalité est vérifié dans le navigateur.
- [ ] Les cas limites sont essayés : champ vide, texte très long, caractères spéciaux (`<b>test</b>`).
- [ ] Les fonctionnalités déjà terminées marchent toujours.
- [ ] La console du navigateur et le terminal n'affichent aucune erreur.
- [ ] Les tests passent, si le projet en contient.

## Sécurité

- [ ] Aucun secret dans le code, les logs ou la documentation.
- [ ] Les données saisies par l'utilisateur sont insérées avec `textContent`, pas `innerHTML`.
- [ ] Les données utilisées pendant les tests sont fictives.

## Clôture de la tâche

- [ ] Ce que l'agent dit avoir vérifié a été confirmé, ou signalé comme non vérifié.
- [ ] Si le relecteur a été utilisé : son rapport a été lu en entier, chaque remarque acceptée ou rejetée par vous.
- [ ] `docs/STATUS.md` est à jour.
- [ ] Une décision structurante prise pendant la tâche est documentée dans un ADR.
- [ ] Commit avec un message qui décrit la tâche.
