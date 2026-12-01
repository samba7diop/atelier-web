# Audit et recommandations — Atelier Web

Date de l’audit : 7 novembre 2026

## Avis général

Atelier Web est une bonne base de plateforme pédagogique. Le projet est simple à déployer, compréhensible pour un débutant et déjà riche en contenus : plusieurs parcours, des leçons structurées, des exemples de code, des exercices, des projets guidés et une progression locale.

Le choix d’une application statique sans framework est cohérent pour une première version. Il réduit les dépendances et facilite l’hébergement. En revanche, le projet commence à devenir assez volumineux pour être maintenu uniquement avec de gros fichiers JavaScript et des contrôles manuels.

Mon appréciation actuelle : **bonne base fonctionnelle, mais version encore à consolider avant une diffusion large**.

## Points forts

- Architecture facile à comprendre : pages HTML, données pédagogiques séparées, rendu centralisé dans `app.js` et styles regroupés dans `style.css`.
- Parcours cohérents pour HTML, CSS, JavaScript, PHP, Python, Python Web/Django et projet final.
- Progression enregistrée localement, sans compte ni backend obligatoire.
- Aperçus HTML/CSS/JavaScript isolés dans une iframe avec `sandbox="allow-scripts"`.
- Navigation mobile, lien d’accès rapide au contenu, états de focus et attributs ARIA déjà prévus.
- Chaque leçon contient un objectif, une explication, une pratique et une validation par quiz.
- Les projets guidés donnent une vraie finalité aux leçons et peuvent aider à constituer un portfolio.
- Le site peut fonctionner directement depuis les fichiers ou via un serveur local très simple.

## Priorité 1 — Corrections importantes

### 1. Empêcher le contournement de la progression

Le bouton « Leçon suivante » est protégé, mais la navigation latérale permet encore de cliquer directement sur n’importe quelle leçon. Un apprenant peut donc atteindre une leçon future sans avoir validé la précédente.

À modifier dans `app.js` :

- désactiver les leçons futures dans la navigation latérale ;
- autoriser la leçon courante et les leçons déjà terminées ;
- conserver le bouton « Leçon suivante » désactivé tant que le quiz et la validation ne sont pas terminés ;
- afficher un message clair lorsqu’une leçon est verrouillée.

### 2. Remplacer les questions générées par des questions éditoriales

La règle des cinq questions est désormais appliquée, mais les questions complémentaires sont générées à partir des sections de la leçon dans `app.js`. Cette solution garantit le nombre minimal, mais elle peut produire des choix trop longs, des distracteurs peu naturels ou des questions pédagogiquement moins précises.

Pour une vraie plateforme de formation, chaque leçon devrait déclarer explicitement ses cinq questions dans ses données :

- question centrée sur une notion précise ;
- quatre réponses courtes et plausibles ;
- une seule bonne réponse ;
- explication de la correction ;
- niveau de difficulté éventuellement indiqué ;
- question différente des autres questions de la leçon.

La génération automatique peut rester comme filet de sécurité pour détecter les leçons incomplètes, mais elle ne devrait pas être la source principale du contenu pédagogique.

### 3. Ajouter une validation réelle dans le navigateur

Le seul script de test actuel vérifie des exemples Python. Il faut ajouter des tests automatisés pour les comportements visibles :

- cinq questions affichées dans chaque leçon ;
- bouton de fin désactivé avant la réussite ;
- bouton de leçon suivante désactivé avant la validation ;
- mauvaise réponse expliquée et réessayable ;
- score final égal à 5/5 ;
- progression conservée après rechargement ;
- réinitialisation de la progression ;
- navigation clavier et affichage mobile.

Playwright serait adapté à ces tests, avec un serveur local lancé pendant la suite de tests.

## Priorité 2 — Améliorations importantes

### 4. Découper les données et réduire le chargement initial

Toutes les pages chargent plusieurs fichiers de données, dont de gros contenus Python, même lorsqu’ils ne sont pas nécessaires. Cela augmente le temps de chargement et rend les modifications plus risquées.

Améliorations recommandées :

- un fichier de données par parcours ;
- chargement différé du parcours ouvert ;
- séparation des données de cours et des données de projets ;
- minification et compression en production ;
- cache HTTP avec versionnement des fichiers ;
- suppression des anciennes ressources non utilisées.

### 5. Améliorer la robustesse des données

Les objets de cours sont libres et aucune validation automatique ne vérifie leur structure. Une leçon incomplète peut donc casser l’affichage ou afficher un quiz invalide.

Ajouter un validateur qui contrôle au minimum :

- titre, introduction et objectif présents ;
- cinq questions exactement ou au moins cinq ;
- options non vides ;
- index de bonne réponse valide ;
- explication présente ;
- identifiant stable pour la leçon ;
- liens de navigation valides.

Ce validateur doit être exécuté avant chaque livraison.

### 6. Gérer les versions de progression avec plus de soin

La progression est stockée dans `localStorage`, ce qui est adapté à une démo ou à un usage individuel. Il faut toutefois prévoir :

- une version du schéma de stockage ;
- une migration documentée lors des changements de quiz ;
- un bouton visible pour réinitialiser la progression ;
- une information claire indiquant que la progression est propre au navigateur ;
- une gestion utilisateur lorsque `localStorage` est indisponible ou plein.

Pour un usage réel dans une école, il faudra ensuite un compte, une synchronisation serveur et une sauvegarde distante.

## Priorité 3 — Qualité pédagogique et produit

### 7. Ajouter des objectifs mesurables

Les objectifs sont présents, mais ils gagneraient à être formulés avec des verbes observables : « créer », « expliquer », « corriger », « tester », « manipuler ». Ajouter aussi un résultat attendu à la fin de chaque leçon aiderait l’apprenant à comprendre ce qu’il sait réellement faire.

### 8. Introduire des niveaux de difficulté

Chaque leçon pourrait proposer une progression courte :

- question de rappel ;
- question de compréhension ;
- question d’application ;
- question d’analyse ;
- question de correction d’erreur.

Cela rendrait le quiz plus utile qu’une simple vérification de mémoire.

### 9. Ajouter une recherche et des filtres

Quand le nombre de leçons augmente, la navigation latérale devient longue. Une recherche par mot-clé, un filtre par niveau et un filtre par technologie rendraient le contenu plus rapide à retrouver.

### 10. Ajouter une page de suivi plus complète

Le site gagnerait à afficher :

- pourcentage par parcours ;
- nombre de quiz réussis ;
- temps estimé restant ;
- dernières leçons ouvertes ;
- projets commencés et terminés ;
- bouton de reprise directe.

## Accessibilité à vérifier manuellement

La base est encourageante, mais il faut tester le site avec de vrais scénarios :

- navigation complète au clavier ;
- ordre de focus logique ;
- zoom à 200 % ;
- écran de téléphone étroit ;
- lecteur d’écran ;
- contraste des textes, boutons et états d’erreur ;
- messages de quiz annoncés aux technologies d’assistance ;
- absence de dépendance exclusive au survol de la souris.

Les messages de réussite et d’erreur du quiz devraient idéalement utiliser une zone `aria-live` pour être annoncés automatiquement.

## Sécurité et confidentialité

Le projet ne possède pas de backend et ne traite pas de données sensibles, ce qui limite fortement les risques. Les aperçus de code doivent toutefois rester isolés et les contenus affichés avec `innerHTML` doivent être strictement contrôlés.

Avant une évolution vers du code utilisateur ou un backend :

- renforcer l’isolation des aperçus ;
- appliquer une politique CSP ;
- éviter d’injecter du contenu non fiable avec `innerHTML` ;
- valider et échapper toutes les données provenant d’un formulaire ;
- ajouter une politique de confidentialité si des comptes ou des statistiques sont ajoutés.

## Qualité du code et organisation

Pour faciliter la maintenance :

- adopter un formatage automatique cohérent ;
- ajouter ESLint ou un contrôle JavaScript équivalent ;
- remplacer progressivement les lignes très longues de `app.js` par des fonctions plus petites ;
- utiliser des noms de propriétés plus explicites que `L`, `z`, `a`, `x` et `p` ;
- documenter le modèle d’une leçon dans un fichier séparé ;
- éviter de mélanger rendu, stockage, navigation et contenu pédagogique dans le même module ;
- corriger l’encodage des documents qui affichent des séquences comme `Ã©` ou `â€™`.

## Feuille de route proposée

### Étape 1 — Fiabiliser la version actuelle

1. Verrouiller les leçons futures dans la navigation latérale.
2. Ajouter le validateur de données et les tests du quiz.
3. Vérifier l’encodage UTF-8 de tous les fichiers.
4. Ajouter une zone `aria-live` pour les corrections.
5. Tester les sept parcours sur mobile et au clavier.

### Étape 2 — Améliorer l’expérience d’apprentissage

1. Remplacer les questions générées par des questions écrites manuellement.
2. Ajouter les niveaux de difficulté et les objectifs mesurables.
3. Créer une page de suivi globale.
4. Ajouter recherche et filtres.
5. Afficher un résumé de réussite à la fin de chaque parcours.

### Étape 3 — Préparer une version professionnelle

1. Découper et charger les contenus à la demande.
2. Ajouter une chaîne de validation et de tests dans CI.
3. Ajouter comptes, synchronisation et sauvegarde serveur si nécessaire.
4. Mettre en place une politique de sécurité et de confidentialité.
5. Déployer avec compression, cache et suivi des erreurs.

## Conclusion

Le site a une vraie valeur pédagogique et peut déjà servir de prototype utilisable. Sa priorité n’est pas d’ajouter encore beaucoup de fonctionnalités, mais de fiabiliser les règles de progression, d’améliorer la qualité éditoriale des quiz et d’automatiser les tests. Une fois ces trois sujets traités, Atelier Web pourra évoluer proprement vers une plateforme plus professionnelle sans perdre sa simplicité actuelle.

## État après la première mise en œuvre

Les premières recommandations ont été appliquées :

- les leçons futures sont verrouillées dans la navigation latérale jusqu’à la validation de la précédente ;
- les scores et les corrections du quiz utilisent des zones `aria-live` ;
- un validateur de structure a été ajouté dans `tests/verifier-cours.js` ;
- la commande de validation du contenu des cours est documentée dans `README.md`.

Il reste à écrire manuellement les questions pédagogiques, à ajouter les tests navigateur et à optimiser le chargement des données.
