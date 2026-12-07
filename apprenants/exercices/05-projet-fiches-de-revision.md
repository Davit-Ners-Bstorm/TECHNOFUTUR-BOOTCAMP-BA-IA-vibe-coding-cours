# Projet — Développer l'application de fiches de révision

## Énoncé

Votre dépôt `fiches-revision` contient maintenant les besoins (`PROJECT.md`), les règles, la décision technique (ADR-001) et la liste des tâches (`docs/STATUS.md`). Vous allez développer l'application tâche par tâche avec l'agent, en appliquant la boucle de travail. Vous restez responsable de chaque modification acceptée.

L'application obtenue servira de base au module suivant, dans lequel vous lui ajouterez une fonction d'IA.

## Étapes

### La boucle, pour chaque tâche

1. **Choisir** la prochaine tâche de `docs/STATUS.md` et la passer « En cours ».
2. **Planifier** avec l'agent Plan, en citant la tâche et ses critères d'acceptation. Corrigez le plan si nécessaire.
3. **Implémenter** avec l'agent Agent. Lisez chaque demande d'approbation.
4. **Vérifier** avec la checklist (`checklist-verification.md`) : relecture des modifications, critères d'acceptation, console, cas limites.
5. **Corriger** si nécessaire, en décrivant précisément le problème à l'agent, ou annuler et reformuler.
6. **Commiter** une fois la tâche vérifiée, avec `docs/STATUS.md` à jour.

### Ordre de réalisation

| Tâche | Contenu | Fonctionnalité |
|---|---|---|
| T1 | Serveur et page vide servie dans le navigateur | ADR-001 |
| T2 | Créer une fiche et l'afficher dans la liste | F1 |
| T3 | Conserver les fiches après rechargement | F5 |
| T4 | Filtrer la liste par thème | F2 |
| T5 | Modifier et supprimer une fiche | F3 |
| T6 | Réviser les fiches non maîtrisées | F4 |
| T7 | Afficher et réinitialiser la progression | F6 |

Les numéros correspondent au découpage le plus courant ; suivez celui de votre `STATUS.md` s'il diffère.

T1 et T2 sont réalisées en même temps que la démonstration. Les tâches suivantes sont réalisées en autonomie.

### Questions à vous poser en cours de route

- Après T2 : comment le texte d'une fiche est-il inséré dans la page ? Est-ce conforme à `security.md` ?
- Après T3 : où se trouve le code qui accède au stockage ? Est-ce conforme à `architecture.md` ?
- Après T5 : supprimez une fiche alors qu'un filtre est actif. Est-ce bien la bonne fiche qui disparaît ?
- À tout moment : si l'agent propose de modifier une décision ou une règle, qui doit trancher, et où cette décision doit-elle être écrite ?

## Objectifs pédagogiques

- Développer une application de façon incrémentale avec un agent, une tâche à la fois.
- Relire, tester et corriger le code produit par l'agent avant de l'accepter.
- Utiliser les commits Git comme points de restauration.
- Tenir `docs/STATUS.md` à jour pour que le projet puisse être repris à tout moment.

## Maquette

![Maquette de l'application](../projet/maquette-fiches-de-revision.png)

Indicative : la disposition et le style sont libres, les fonctionnalités et critères de `PROJECT.md` font foi.

## Contraintes

- Niveau de permission : Manual permissions.
- Une tâche par cycle : pas de demande du type « fais toutes les fonctionnalités ».
- Aucune dépendance autre que celles décidées dans un ADR.
- Aucune tâche n'est cochée dans `STATUS.md` sans que ses critères d'acceptation aient été vérifiés dans le navigateur.
- Données fictives uniquement : les fiches portent sur des notions de cours.
