# Atelier Web

Atelier Web est une plateforme statique de formation au numérique, en français, portée par BoyDiop Technologie. Elle accompagne les apprenants depuis les bases de la programmation jusqu'à la réalisation d'applications web, avec des leçons structurées, des exemples de code, des exercices, des quiz et des projets guidés.

Le projet ne dépend ni d'un framework, ni d'une base de données, ni d'un compte utilisateur : il s'ouvre dans un navigateur moderne et conserve la progression localement.

## Parcours disponibles

La plateforme propose sept parcours complémentaires :

- **Algorithmique et programmation avec Python** : logique, variables, conditions, boucles, collections, fonctions, fichiers, exceptions, programmation orientée objet et tests.
- **HTML** : structure d'une page, liens, médias, formulaires, métadonnées et accessibilité.
- **CSS** : styles, mise en page, composants, responsive design et adaptation aux écrans.
- **JavaScript** : DOM, événements, données, interactions et requêtes.
- **PHP** : fonctionnement côté serveur, formulaires, sessions, PDO et sécurité des entrées.
- **Python pour le développement Web** : environnements virtuels, Django, URLs, vues, templates, modèles, migrations, tests, API et préparation au déploiement.
- **Projet final** : cadrage, conception, développement, tests et présentation d'un produit web.

Chaque parcours possède ses leçons, son sommaire, ses quiz, sa progression et des projets pratiques. Les contenus sont conçus pour être parcourus dans l'ordre ou consultés librement depuis la navigation latérale.

## Fonctionnalités principales

- Page d'accueil avec présentation de la méthode, des parcours, des projets et des contacts.
- Pages dédiées à chaque formation, avec fil d'Ariane, identité visuelle, logo et couleur d'accent propres au parcours.
- Navigation desktop et mobile accessible, avec menu, focus visibles et attributs ARIA.
- Leçons avec niveau, durée, objectif, sommaire, sections pédagogiques, exercices et explications de code.
- Éditeur intégré pour les exemples HTML, CSS et JavaScript, avec aperçu en direct dans une iframe isolée et bouton de réinitialisation.
- Exemples PHP et Python sous forme de code, résultats attendus et explications, car leur exécution requiert un environnement local.
- Blocs de code copiables lorsque des commandes locales sont nécessaires.
- Projets pratiques dépliables avec contexte, objectifs, étapes, livrables, critères de réussite et pistes d'amélioration.
- Design responsive, adapté aux écrans desktop, tablette et mobile, et prise en compte de `prefers-reduced-motion`.

## Validation des leçons et progression

Une leçon ne peut être terminée qu'après la réussite de son quiz.

1. Le bouton **« Marquer la leçon comme terminée »** est désactivé tant que le quiz n'est pas réussi.
2. Une mauvaise réponse affiche une explication pédagogique et laisse l'apprenant sélectionner une nouvelle réponse.
3. Une fois toutes les réponses correctes, la correction expliquée est affichée et le bouton de validation devient actif.
4. L'apprenant doit ensuite marquer explicitement la leçon comme terminée.
5. Le bouton **« Leçon suivante »** reste indisponible tant que le quiz n'est pas réussi et que la leçon n'est pas validée.

La réussite des quiz est stockée sous la clé `atelier2-quiz` et les leçons terminées sous la clé `atelier2`, dans le `localStorage` du navigateur. Elles restent donc enregistrées après le rechargement de la page, mais ne sont pas synchronisées entre navigateurs ou appareils.

Pour réinitialiser entièrement la progression depuis la console du navigateur :

```js
localStorage.removeItem('atelier2');
localStorage.removeItem('atelier2-quiz');
location.reload();
```

## Aide pratique intégrée

Chaque page de formation et chaque leçon contient une section dépliable **« Comment écrire, enregistrer et exécuter votre code »**. Elle explique notamment :

- l'utilisation de l'éditeur intégré, la modification du code et sa réinitialisation ;
- la création d'un fichier sur son ordinateur et l'enregistrement avec `Ctrl+S` ;
- les extensions à utiliser : `.py`, `.html`, `.css`, `.js` et `.php` ;
- l'ouverture d'un terminal dans le dossier de projet ;
- les commandes adaptées à Python, Django et PHP ;
- les résultats attendus et les erreurs fréquentes : mauvais dossier, extension incorrecte, fichier non enregistré, indentation Python, console JavaScript, port déjà occupé ou serveur PHP non lancé.

### Python

Pour exécuter un fichier Python enregistré, par exemple `bonjour.py` :

```bash
python bonjour.py
```

Les leçons Python encouragent également l'utilisation de `unittest` ou `pytest` pour tester le code.

### Django

Depuis le dossier du projet, les commandes de base sont :

```bash
python -m venv .venv
python -m pip install django
python manage.py migrate
python manage.py runserver
```

Après `runserver`, ouvrez <http://127.0.0.1:8000/>. Cette commande est exclusivement réservée au développement local : elle ne doit jamais être utilisée comme serveur de production.

### PHP

Pour tester des fichiers PHP localement :

```bash
php -S localhost:8000
```

Ouvrez ensuite <http://localhost:8000/> dans le navigateur. PHP doit être installé (ou fourni par une solution telle que XAMPP).

## Démarrage

### Ouvrir directement le site

Ouvrez [index.html](./index.html) dans un navigateur moderne. Cette option est suffisante pour consulter les cours et utiliser les aperçus HTML, CSS et JavaScript.

### Utiliser un serveur local

Depuis le dossier du projet :

```bash
python -m http.server 8000
```

Puis ouvrez <http://localhost:8000/>. Pour les leçons PHP, préférez le serveur PHP présenté ci-dessus.

## Structure du projet

```text
atelier-web/
├── index.html              # Accueil
├── python.html             # Parcours Algorithmique et Python
├── html.html               # Parcours HTML
├── css.html                # Parcours CSS
├── javascript.html         # Parcours JavaScript
├── php.html                # Parcours PHP
├── pythonweb.html          # Parcours Python et Django
├── projet.html             # Parcours de synthèse
├── app.js                  # Rendu, navigation, quiz, aide pratique et progression
├── data.js                 # Données pédagogiques initiales
├── extended-data.js        # Leçons et projets complémentaires
├── python-data.js          # Contenus des parcours Python et Django
├── python-algo.js          # Ressource historique d'algorithmique Python
├── style.css               # Design system et styles responsive
├── package.json             # Dépendance et commande des tests navigateur
├── package-lock.json        # Versions verrouillées des dépendances de test
├── playwright.config.js     # Configuration des tests navigateur
├── course-logos/           # Logos SVG locaux des parcours
├── tests/                  # Vérificateurs de cours et tests navigateur
└── logo.svg                # Logo BoyDiop Technologie
```

## Architecture technique

Chaque page de parcours déclare `window.PAGE`, fournit un conteneur `<div id="app"></div>` et charge les données puis [app.js](./app.js). L'interface est générée côté client à partir de `window.COURS`.

Les données d'un parcours contiennent notamment son nom, ses introductions, son objectif, ses leçons (`L`) et ses projets. Une leçon peut inclure son titre, ses sections, un exercice, du code, un résultat attendu, une explication ligne par ligne et un quiz avec correction.

Les aperçus frontend sont injectés dans une iframe utilisant `sandbox="allow-scripts"`. Ils conviennent aux exemples pédagogiques contrôlés ; un futur éditeur acceptant du code utilisateur demanderait un renforcement supplémentaire de la sécurité.

## Personnalisation

- Modifiez les contenus pédagogiques dans [data.js](./data.js), [extended-data.js](./extended-data.js) ou [python-data.js](./python-data.js).
- Modifiez le rendu, la navigation, les quiz et la progression dans [app.js](./app.js).
- Modifiez les couleurs, typographies, composants et règles responsive dans [style.css](./style.css).
- Les logos locaux des technologies se trouvent dans [course-logos/](./course-logos/).

Pour ajouter un nouveau parcours, ajoutez ses données dans `window.COURS`, créez sa page HTML avec `window.PAGE`, puis complétez sa couleur, son logo et sa navigation dans [app.js](./app.js).

## Accessibilité et identité visuelle

Atelier Web utilise Plus Jakarta Sans pour les titres, Inter pour les textes et JetBrains Mono pour le code. Les polices sont chargées depuis Google Fonts avec des alternatives système.

L'interface comporte une navigation au clavier, des états de focus, des éléments sémantiques, des libellés ARIA, des contrastes cohérents et un comportement adapté à la réduction des animations.

Les contacts affichés sont :

- Téléphone : `77 970 87 82` — `tel:+221779708782`
- E-mail : `samba.diop3@univ-thies.sn` — `mailto:samba.diop3@univ-thies.sn`

## Vérifications

Les contrôles suivants sont disponibles ou recommandés après une modification :

```bash
node --check app.js
node tests/verifier-cours.js
node tests/verifier-exemples-python.js
```

Les tests navigateur couvrent les quiz et la progression sur les sept parcours, la réinitialisation de la progression, l'utilisation au clavier et l'affichage mobile. Après avoir installé les dépendances et le navigateur de test :

```bash
npm install
npx playwright install chromium
npm run test:browser
```

Le serveur statique de test est démarré automatiquement et écoute sur `127.0.0.1:4173`.

## Limites actuelles

- La progression est locale au navigateur et ne possède ni compte utilisateur ni synchronisation distante.
- PHP, Python et Django nécessitent un environnement local pour être réellement exécutés.
- Le projet est une application statique : il ne possède pas de backend, de base de données ni d'authentification.
- Les polices Google Fonts nécessitent une connexion ; les polices système prennent le relais hors ligne.

## Licence

Aucune licence n'est actuellement définie. Ajoutez un fichier `LICENSE` pour préciser les conditions de réutilisation et de distribution.
