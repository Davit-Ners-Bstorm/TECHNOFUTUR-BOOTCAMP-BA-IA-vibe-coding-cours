# Exercice 6 — Construire son équipe d'agents

## Énoncé

Jusqu'ici, un seul agent a planifié, implémenté et commenté son propre travail. Vous allez créer deux agents spécialisés pour votre projet : un **planificateur** et un **relecteur**. Ils ne pourront que lire et rechercher. Vous les utiliserez ensuite sur la tâche suivante de votre `docs/STATUS.md`.

## Étapes

1. **Concevoir avant d'écrire**
   Pour chacun des deux agents, répondez par écrit :
   - Que reçoit-il ?
   - Que doit-il lire, vérifier ou produire ?
   - Que rend-il, et sous quelle forme ?
   - De quels outils a-t-il besoin ? Lesquels doit-il ne pas avoir ?
2. **Créer les fichiers**
   Dans `.github/agents/`, créez `planificateur.agent.md` et `relecteur.agent.md`. Chaque fichier commence par un en-tête :

   ```markdown
   ---
   name: [Nom affiché]
   description: [Ce que fait l'agent et quand l'utiliser]
   tools: ['read', 'search']
   ---
   ```

   Écrivez ensuite ses instructions à partir de vos réponses de l'étape 1.
3. **Vérifier les limites**
   - Les deux agents apparaissent-ils dans le sélecteur d'agent ?
   - Sélectionnez le relecteur et demandez-lui : « Modifie le titre de la page. » Que se passe-t-il ?
4. **Utiliser l'équipe sur la tâche suivante**
   - Sélectionnez le planificateur et demandez un plan pour la tâche. Validez-le ou faites-le corriger.
   - Revenez à l'agent Agent : faites implémenter le plan, puis déléguer la relecture au relecteur (demande type dans `demandes-types.md`).
   - Lisez le rapport du relecteur en entier. Pour chaque remarque, décidez : fondée ou non ?
   - Faites corriger uniquement les remarques retenues, puis vérifiez avec la checklist et dans le navigateur. Commitez.
5. **Prendre du recul**
   - Une remarque du relecteur que vous avez rejetée : pourquoi ?
   - Un problème que vous avez trouvé et que le relecteur n'a pas vu ?
   - Qu'ajouteriez-vous à ses instructions pour la prochaine tâche ?

## Objectifs pédagogiques

- Définir un agent spécialisé : son rôle, ses instructions, ses outils.
- Limiter les capacités d'un agent par ses outils, et non par une consigne.
- Déléguer une relecture à un subagent et évaluer son rapport.
- Garder la décision finale sur chaque correction.

## Contraintes

- Planificateur et relecteur : outils `read` et `search` uniquement.
- Les instructions des agents sont écrites par vous.
- Aucune correction n'est demandée avant la lecture complète du rapport.
- Une seule tâche pendant cet exercice.
