window.COURS = {
  "html": {
    "name": "HTML",
    "tag": "le squelette de la page",
    "intro": [
      "HTML signifie HyperText Markup Language. C’est le langage qui décrit le contenu d’une page : les titres, les paragraphes, les liens, les listes, les tableaux, les formulaires. Sans HTML, il n’y a pas de page web.",
      "Imaginez une maison : le HTML construit les murs, les portes et les pièces. La peinture et la décoration viennent après, avec le CSS.",
      "On écrit du texte entouré de balises, par exemple <p>Bonjour</p> pour un paragraphe. Le navigateur lit ces balises et affiche la page."
    ],
    "goal": "Objectif : écrire une page complète avec titres, liens, listes, tableaux et formulaire.",
    "L": [
      {
        "t": "Votre première page",
        "p": "HTML décrit le contenu d’une page avec des balises. Chaque balise s’ouvre (<h1>) et se ferme (</h1>). Le titre principal est h1, un paragraphe est p, et tout ce qui est visible se place dans body.",
        "a": "Changez le titre, puis ajoutez un deuxième paragraphe avec votre prénom.",
        "c": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Ma page</title>\n</head>\n<body>\n  <h1>Bonjour !</h1>\n  <p>Voici ma première page web.</p>\n</body>\n</html>",
        "z": {
          "q": "Quelle balise ferme un paragraphe ?",
          "o": ["<p>", "</p>", "<end>"],
          "a": 1,
          "e": "Une balise fermante commence par une barre oblique."
        },
        "x": [
          ["<!DOCTYPE html>", "Dit au navigateur que c’est une page HTML moderne. Toujours en première ligne."],
          ["<html lang=\"fr\"> … </html>", "Contient toute la page. lang=\"fr\" indique que le texte est en français."],
          ["<head> … </head>", "La « tête » : des informations sur la page, qui ne s’affichent pas dans le corps de la page."],
          ["<meta charset=\"utf-8\">", "Permet d’afficher correctement les accents (é, è, à)."],
          ["<title>Ma page</title>", "Le titre affiché dans l’onglet du navigateur."],
          ["<body> … </body>", "Le « corps » : tout ce que le visiteur voit."],
          ["<h1>Bonjour !</h1>", "Le titre principal (h1 = heading 1). On en met un seul par page."],
          ["<p>…</p>", "Un paragraphe de texte (p = paragraph)."]
        ]
      },
      {
        "t": "Titres, liens et mise en valeur",
        "p": "Les titres vont de h1 (le plus important) à h6. Un lien utilise la balise a avec l’attribut href. Utilisez strong pour l’importance et em pour l’accent.",
        "a": "Ajoutez un lien vers un autre site et mettez un mot en strong.",
        "c": "<h1>Mon blog</h1>\n<h2>Article du jour</h2>\n<p>Apprendre le web, c’est <strong>facile</strong> si on pratique <em>un peu chaque jour</em>.</p>\n<p>Voir aussi <a href=\"https://developer.mozilla.org/fr/\">la documentation MDN</a>.</p>",
        "z": {
          "q": "Quel attribut contient l’adresse d’un lien ?",
          "o": ["src", "href", "title"],
          "a": 1,
          "e": "href indique où mène le lien."
        },
        "x": [
          ["<h2>…</h2>", "Un sous-titre. Les niveaux vont de h1 à h6 : plus le chiffre est grand, moins le titre est important."],
          ["<strong>…</strong>", "Met le texte en gras pour dire qu’il est important."],
          ["<em>…</em>", "Met le texte en italique pour l’accentuer."],
          ["<a href=\"https://…\">texte</a>", "Crée un lien. href est l’adresse où mène le lien ; le texte entre les balises est ce que la personne clique."]
        ]
      },
      {
        "t": "Listes et tableaux",
        "p": "ul crée une liste à puces, ol une liste numérotée, et chaque élément est un li. Un tableau utilise table, tr (ligne), th (en-tête) et td (cellule).",
        "a": "Ajoutez une ligne au tableau avec un autre langage.",
        "c": "<h2>Courses</h2>\n<ul>\n  <li>Pain</li>\n  <li>Riz</li>\n</ul>\n<table border=\"1\" cellpadding=\"6\">\n  <tr><th>Langage</th><th>Rôle</th></tr>\n  <tr><td>HTML</td><td>Structure</td></tr>\n  <tr><td>CSS</td><td>Style</td></tr>\n</table>",
        "z": {
          "q": "Dans un tableau, quelle balise crée une ligne ?",
          "o": ["tr", "td", "th"],
          "a": 0,
          "e": "tr = ligne, td = cellule, th = cellule d’en-tête."
        },
        "x": [
          ["<ul> … </ul>", "Une liste à puces (unordered list)."],
          ["<li>Pain</li>", "Un élément de la liste (list item)."],
          ["<table border=\"1\" cellpadding=\"6\">", "Le tableau. border=\"1\" dessine un trait, cellpadding=\"6\" ajoute de l’espace dans les cellules."],
          ["<tr> … </tr>", "Une ligne du tableau (table row)."],
          ["<th>…</th>", "Une cellule d’en-tête, en gras (table header)."],
          ["<td>…</td>", "Une cellule normale (table data)."]
        ]
      },
      {
        "t": "Les formulaires",
        "p": "Un formulaire recueille des informations. label décrit un champ, input le crée (type text, email, number…) et button envoie le tout. Le lien entre label et champ se fait avec for et id.",
        "a": "Ajoutez un champ « Âge » de type number.",
        "c": "<form>\n  <label for=\"nom\">Nom</label><br>\n  <input id=\"nom\" type=\"text\" placeholder=\"Votre nom\"><br><br>\n  <label for=\"mail\">Email</label><br>\n  <input id=\"mail\" type=\"email\"><br><br>\n  <button type=\"button\">Envoyer</button>\n</form>",
        "z": {
          "q": "Quel attribut relie un label à son champ ?",
          "o": ["for", "href", "name"],
          "a": 0,
          "e": "La valeur de for doit être identique à l’id du champ."
        },
        "x": [
          ["<form> … </form>", "Le formulaire : il regroupe les champs à remplir."],
          ["<label for=\"nom\">", "L’étiquette d’un champ. for=\"nom\" la relie au champ qui a id=\"nom\" : cliquer sur le texte active le champ."],
          ["<input id=\"nom\" type=\"text\" placeholder=\"…\">", "Un champ de saisie. type=\"text\" accepte du texte, type=\"email\" une adresse mail. placeholder affiche un exemple grisé."],
          ["<br>", "Un retour à la ligne. Cette balise n’a pas de balise fermante."],
          ["<button type=\"button\">", "Un bouton. Ici il s’affiche mais ne fait rien d’autre."]
        ]
      },
      {
        "t": "Structurer avec des balises sémantiques",
        "p": "header, nav, main, section et footer disent clairement le rôle de chaque zone. C’est mieux pour l’accessibilité (lecteurs d’écran) et pour le référencement.",
        "a": "Ajoutez une deuxième section avec son propre titre h2.",
        "c": "<header><h1>Mon site</h1></header>\n<nav><a href=\"#\">Accueil</a> | <a href=\"#\">Contact</a></nav>\n<main>\n  <section>\n    <h2>À propos</h2>\n    <p>Je découvre le développement web.</p>\n  </section>\n</main>\n<footer><small>© 2026 Mon site</small></footer>",
        "z": {
          "q": "Quelle balise contient le contenu principal de la page ?",
          "o": ["main", "footer", "nav"],
          "a": 0,
          "e": "main regroupe le contenu propre à la page, entre l’en-tête et le pied de page."
        },
        "x": [
          ["<header>", "L’en-tête de la page (titre, logo)."],
          ["<nav>", "La zone de navigation : les liens principaux."],
          ["<main>", "Le contenu principal de la page, à n’utiliser qu’une fois."],
          ["<section>", "Une partie du contenu qui traite d’un sujet."],
          ["<footer>", "Le pied de page : copyright, contacts."],
          ["<small>", "Du texte en petits caractères."]
        ]
      }
    ]
  },
  "css": {
    "name": "CSS",
    "tag": "le style et la mise en page",
    "intro": [
      "CSS signifie Cascading Style Sheets. Il décide de l’apparence du HTML : couleurs, taille du texte, espaces, bordures, position des éléments.",
      "Dans la maison, le CSS choisit la couleur des murs, la taille des fenêtres et la place des meubles.",
      "Une règle CSS dit quoi styler (le sélecteur) et comment (les propriétés). Par exemple, p { color: blue; } rend tous les paragraphes bleus."
    ],
    "goal": "Objectif : habiller une page, la mettre en page avec Flexbox et l’adapter au téléphone.",
    "L": [
      {
        "t": "Couleurs et texte",
        "p": "CSS s’écrit en règles : un sélecteur (quoi styler) et des propriétés entre accolades (comment). Les propriétés color, background et font-size changent l’apparence du texte.",
        "a": "Changez la couleur de fond du body et la taille du titre.",
        "c": "<style>\n  body { background: #fff7e0; font-family: Georgia, serif; }\n  h1 { color: #2f5bea; font-size: 2.5rem; }\n  .note { color: #1e8e5a; font-weight: bold; }\n</style>\n<h1>Du style !</h1>\n<p class=\"note\">Ce paragraphe a la classe « note ».</p>",
        "z": {
          "q": "Que fait « color: red; » ?",
          "o": ["Change la couleur du fond", "Change la couleur du texte", "Change la taille du texte"],
          "a": 1,
          "e": "background change le fond, color change le texte."
        },
        "x": [
          ["<style> … </style>", "L’endroit où l’on écrit le CSS dans la page."],
          ["body { … }", "body est le sélecteur : il désigne ce qu’on veut styler. Les accolades contiennent les règles."],
          ["background: #fff7e0;", "La couleur de fond. #fff7e0 est un code couleur ; on peut aussi écrire un nom comme red."],
          ["font-family: Georgia, serif;", "La police. Si la première n’existe pas sur l’appareil, le navigateur essaie la suivante."],
          ["color: #2f5bea;", "La couleur du texte."],
          ["font-size: 2.5rem;", "La taille du texte. 1rem est la taille normale, 2.5rem est deux fois et demie plus grand."],
          [".note { … }", "Le point désigne une classe : la règle s’applique aux éléments qui ont class=\"note\"."],
          ["font-weight: bold;", "Texte en gras. Chaque règle se termine par un point-virgule."]
        ]
      },
      {
        "t": "Le modèle de boîte",
        "p": "Chaque élément est une boîte : son contenu, le padding (espace intérieur), la border (bordure) et la margin (espace extérieur). Comprendre ces quatre couches règle la plupart des problèmes de mise en page.",
        "a": "Augmentez le padding, puis la margin, et observez la différence.",
        "c": "<style>\n  .carte {\n    width: 220px;\n    padding: 20px;\n    border: 3px solid #2f5bea;\n    border-radius: 12px;\n    margin: 30px;\n    background: #eef2ff;\n  }\n</style>\n<div class=\"carte\">Je suis une boîte.</div>",
        "z": {
          "q": "Quelle propriété crée de l’espace à l’intérieur de la bordure ?",
          "o": ["margin", "padding", "gap"],
          "a": 1,
          "e": "padding = intérieur, margin = extérieur."
        },
        "x": [
          ["width: 220px;", "La largeur de la boîte, en pixels (px)."],
          ["padding: 20px;", "L’espace à l’intérieur de la boîte, entre le texte et la bordure."],
          ["border: 3px solid #2f5bea;", "La bordure : épaisseur, style (solid = trait plein) et couleur."],
          ["border-radius: 12px;", "Arrondit les coins."],
          ["margin: 30px;", "L’espace à l’extérieur, entre la boîte et ses voisines."],
          ["background: #eef2ff;", "La couleur de fond de la boîte."],
          ["<div class=\"carte\">", "Une div est une boîte neutre qui regroupe du contenu. class=\"carte\" lui donne un nom pour que le CSS puisse la cibler."]
        ]
      },
      {
        "t": "Disposer avec Flexbox",
        "p": "Avec display: flex sur un conteneur, ses enfants se placent en ligne. justify-content répartit l’espace horizontal et gap fixe l’écart entre les éléments.",
        "a": "Essayez justify-content: space-between puis flex-direction: column.",
        "c": "<style>\n  .rangee { display: flex; gap: 12px; justify-content: center; }\n  .rangee div { background: #2f5bea; color: white; padding: 24px; border-radius: 8px; }\n</style>\n<div class=\"rangee\">\n  <div>Un</div>\n  <div>Deux</div>\n  <div>Trois</div>\n</div>",
        "z": {
          "q": "Quelle déclaration place les enfants d’un conteneur en ligne ?",
          "o": ["display: flex", "display: none", "position: fixed"],
          "a": 0,
          "e": "display: flex active Flexbox sur le conteneur."
        },
        "x": [
          ["display: flex;", "Transforme le conteneur en boîte flexible : ses enfants se placent côte à côte."],
          ["gap: 12px;", "L’écart entre les éléments."],
          ["justify-content: center;", "Centre les éléments horizontalement. Essayez space-between ou flex-end."],
          [".rangee div { … }", "Un style pour les div qui sont à l’intérieur de l’élément de classe rangee."],
          ["padding, border-radius", "Espace intérieur et coins arrondis, comme dans la leçon précédente."]
        ]
      },
      {
        "t": "Un site adapté au téléphone",
        "p": "Une media query applique des règles seulement si l’écran remplit une condition, par exemple une largeur maximale. La même page s’adapte ainsi au téléphone et à l’ordinateur.",
        "a": "Changez la limite de 500px et observez le moment où les blocs passent en colonne.",
        "c": "<style>\n  .grille { display: flex; gap: 10px; }\n  .grille div { flex: 1; background: #2f5bea; color: #fff; padding: 20px; text-align: center; }\n  @media (max-width: 500px) {\n    .grille { flex-direction: column; }\n  }\n</style>\n<div class=\"grille\"><div>A</div><div>B</div><div>C</div></div>",
        "z": {
          "q": "Que fait @media (max-width: 500px) ?",
          "o": ["Applique les règles seulement sur les petits écrans", "Limite la page à 500px pour toujours", "Supprime les images"],
          "a": 0,
          "e": "Les règles à l’intérieur ne s’appliquent que si la largeur est de 500px ou moins."
        },
        "x": [
          ["display: flex;", "Place les blocs A, B et C côte à côte."],
          ["flex: 1;", "Chaque bloc prend la même part de la largeur disponible."],
          ["@media (max-width: 500px) { … }", "« Si l’écran fait 500 pixels de large ou moins ». Les règles à l’intérieur ne s’appliquent alors que dans ce cas."],
          ["flex-direction: column;", "Les blocs s’empilent verticalement au lieu de rester côte à côte."]
        ]
      },
      {
        "t": "Survol et transitions",
        "p": "Le sélecteur :hover s’applique quand la souris passe sur un élément. Avec transition, le changement est progressif au lieu d’être brusque.",
        "a": "Faites aussi grandir le bouton avec transform: scale(1.1).",
        "c": "<style>\n  button { background: #2f5bea; color: #fff; border: 0; padding: 14px 22px; border-radius: 8px; font-size: 1rem; transition: background .3s; }\n  button:hover { background: #1e8e5a; }\n</style>\n<button>Passez la souris</button>",
        "z": {
          "q": "Quel sélecteur cible un élément survolé par la souris ?",
          "o": [":hover", ":click", "::after"],
          "a": 0,
          "e": ":hover s’active tant que le pointeur est sur l’élément."
        },
        "x": [
          ["button:hover { … }", "Une règle appliquée seulement quand la souris est sur le bouton."],
          ["transition: background .3s;", "Le changement de fond dure 0,3 seconde au lieu d’être instantané."],
          ["padding: 14px 22px;", "Deux valeurs : 14px en haut et en bas, 22px à gauche et à droite."],
          ["border: 0;", "Supprime la bordure grise que le navigateur ajoute aux boutons."]
        ]
      }
    ]
  },
  "javascript": {
    "name": "JavaScript",
    "tag": "rendre la page vivante",
    "intro": [
      "JavaScript est un vrai langage de programmation. Il tourne dans le navigateur et fait réagir la page : un clic sur un bouton, un calcul, un message qui apparaît, un menu qui s’ouvre.",
      "Dans la maison, c’est l’électricité : sans elle tout est beau, mais rien ne s’allume.",
      "Programmer, c’est donner des instructions précises, dans l’ordre, à l’ordinateur. Vous apprendrez à garder des valeurs dans des variables, à décider avec if, à répéter avec des boucles et à réagir aux actions de la personne."
    ],
    "goal": "Objectif : écrire de petits programmes qui réagissent aux clics et à la saisie.",
    "L": [
      {
        "t": "Variables et affichage",
        "p": "Une variable garde une valeur : let pour une valeur qui change, const pour une valeur fixe. Avec document.getElementById, on retrouve un élément de la page pour changer son texte.",
        "a": "Changez le prénom et l’âge, puis calculez l’âge dans 10 ans.",
        "c": "<p id=\"resultat\"></p>\n<script>\n  const prenom = \"Awa\";\n  let age = 20;\n  document.getElementById(\"resultat\").textContent =\n    prenom + \" a \" + age + \" ans.\";\n</script>",
        "z": {
          "q": "Quel mot-clé déclare une valeur qui peut changer ?",
          "o": ["const", "let", "echo"],
          "a": 1,
          "e": "const garde une valeur fixe, let permet de la modifier."
        },
        "x": [
          ["<script> … </script>", "L’endroit où l’on écrit le JavaScript dans la page."],
          ["const prenom = \"Awa\";", "Crée une variable : une boîte avec un nom qui garde une valeur. const veut dire que la valeur ne changera pas. Un texte s’écrit entre guillemets."],
          ["let age = 20;", "Une variable dont la valeur pourra changer plus tard. Un nombre s’écrit sans guillemets."],
          ["document.getElementById(\"resultat\")", "Cherche dans la page l’élément dont l’id est « resultat »."],
          [".textContent = …", "Remplace le texte de cet élément."],
          ["prenom + \" a \" + age + \" ans.\"", "Le + colle ensemble des textes et des variables."]
        ]
      },
      {
        "t": "Fonctions et conditions",
        "p": "Une fonction regroupe des instructions réutilisables. Avec if / else, le programme choisit quoi faire selon une condition.",
        "a": "Ajoutez une troisième catégorie : « senior » à partir de 65 ans.",
        "c": "<p id=\"r\"></p>\n<script>\n  function categorie(age) {\n    if (age >= 18) { return \"adulte\"; }\n    else { return \"mineur\"; }\n  }\n  document.getElementById(\"r\").textContent =\n    \"À 17 ans : \" + categorie(17) + \". À 30 ans : \" + categorie(30) + \".\";\n</script>",
        "z": {
          "q": "Que renvoie categorie(30) dans l’exemple ?",
          "o": ["mineur", "adulte", "rien"],
          "a": 1,
          "e": "30 est supérieur ou égal à 18, donc la condition if est vraie."
        },
        "x": [
          ["function categorie(age) { … }", "Crée une fonction : un bloc de code qui a un nom et que l’on peut réutiliser. age est l’information qu’on lui donne."],
          ["if (age >= 18) { … } else { … }", "Si la condition est vraie, le premier bloc s’exécute ; sinon, c’est le second. >= veut dire « supérieur ou égal »."],
          ["return \"adulte\";", "La fonction renvoie ce résultat à l’endroit où on l’a appelée."],
          ["categorie(17)", "Appelle la fonction avec la valeur 17."]
        ]
      },
      {
        "t": "Réagir à un clic",
        "p": "Un événement est une action de la personne : un clic, une saisie… addEventListener lance une fonction quand il se produit. C’est la base de toute page interactive.",
        "a": "Faites que le bouton augmente le compteur de 5 au lieu de 1.",
        "c": "<button id=\"b\">Cliquez-moi</button>\n<p>Clics : <span id=\"n\">0</span></p>\n<script>\n  let total = 0;\n  document.getElementById(\"b\").addEventListener(\"click\", function () {\n    total = total + 1;\n    document.getElementById(\"n\").textContent = total;\n  });\n</script>",
        "z": {
          "q": "Quel événement se produit quand on appuie sur un bouton ?",
          "o": ["click", "submit", "keyup"],
          "a": 0,
          "e": "click se déclenche à chaque appui sur l’élément."
        },
        "x": [
          ["<button id=\"b\">", "Un bouton. id=\"b\" est son nom unique, pour le retrouver en JavaScript."],
          ["let total = 0;", "Une variable qui compte les clics, au départ à zéro."],
          ["addEventListener(\"click\", function () { … })", "« Quand on clique, exécute ce bloc de code »."],
          ["total = total + 1;", "Ajoute 1 : on prend l’ancienne valeur, on ajoute 1 et on la range à nouveau."],
          ["…textContent = total;", "Affiche le nouveau total dans la page."]
        ]
      },
      {
        "t": "Tableaux et boucles",
        "p": "Un tableau range plusieurs valeurs entre crochets. Une boucle for répète des instructions, et .length donne le nombre d’éléments. Le premier élément a l’indice 0.",
        "a": "Ajoutez un fruit au tableau et vérifiez que la liste s’agrandit.",
        "c": "<ul id=\"liste\"></ul>\n<script>\n  const fruits = [\"mangue\", \"papaye\", \"banane\"];\n  for (let i = 0; i < fruits.length; i++) {\n    document.getElementById(\"liste\").innerHTML += \"<li>\" + fruits[i] + \"</li>\";\n  }\n</script>",
        "z": {
          "q": "Quel est l’indice du premier élément d’un tableau ?",
          "o": ["0", "1", "-1"],
          "a": 0,
          "e": "En programmation, on compte à partir de 0."
        },
        "x": [
          ["const fruits = [\"mangue\", \"papaye\", \"banane\"];", "Un tableau : plusieurs valeurs entre crochets, séparées par des virgules."],
          ["for (let i = 0; i < fruits.length; i++) { … }", "Une boucle qui répète le bloc. i commence à 0, la boucle continue tant que i est plus petit que le nombre de fruits, et i augmente de 1 à chaque tour (i++)."],
          ["fruits[i]", "Lit l’élément numéro i. Le premier a le numéro 0."],
          ["innerHTML += \"<li>…</li>\"", "Ajoute du HTML à la fin de la liste. += veut dire « ajoute à ce qui existe déjà »."]
        ]
      },
      {
        "t": "Lire ce que tape la personne",
        "p": "La valeur d’un champ se lit avec .value. L’événement input se déclenche à chaque lettre tapée, ce qui permet de réagir en direct.",
        "a": "Affichez aussi le nombre de lettres tapées.",
        "c": "<input id=\"nom\" placeholder=\"Votre prénom\">\n<p id=\"msg\">Bonjour !</p>\n<script>\n  document.getElementById(\"nom\").addEventListener(\"input\", function (e) {\n    document.getElementById(\"msg\").textContent = \"Bonjour \" + e.target.value + \" !\";\n  });\n</script>",
        "z": {
          "q": "Quelle propriété donne le texte saisi dans un champ ?",
          "o": ["value", "href", "length"],
          "a": 0,
          "e": ".value renvoie ce que la personne a écrit dans le champ."
        },
        "x": [
          ["addEventListener(\"input\", function (e) { … })", "Lance le code à chaque lettre tapée dans le champ."],
          ["e", "Le paramètre e (event) décrit ce qui vient de se passer."],
          ["e.target.value", "Le champ concerné (target) et le texte écrit dedans (value)."],
          ["\"Bonjour \" + e.target.value + \" !\"", "Colle le mot « Bonjour », le texte tapé et un point d’exclamation."]
        ]
      }
    ]
  },
  "php": {
    "name": "PHP",
    "tag": "le travail côté serveur",
    "intro": [
      "PHP tourne sur le serveur, pas dans le navigateur. La personne ne voit jamais le code PHP : elle reçoit seulement la page qu’il a fabriquée.",
      "PHP sert à recevoir des formulaires, enregistrer des données, vérifier un mot de passe ou lire une base de données. C’est la cuisine d’un restaurant : on ne la voit pas, mais c’est là que les plats sont préparés.",
      "Pour tester PHP chez vous, il faut un serveur local : installez XAMPP, ou ouvrez un terminal dans votre dossier et tapez php -S localhost:8000. Ici, les leçons montrent le code et le résultat attendu."
    ],
    "goal": "Objectif : écrire des scripts PHP avec variables, fonctions et formulaires.",
    "L": [
      {
        "t": "Votre premier script PHP",
        "p": "PHP s’exécute sur le serveur, pas dans le navigateur : il ne peut donc pas tourner ici. Installez XAMPP ou lancez « php -S localhost:8000 » dans votre dossier, enregistrez ce code dans index.php et ouvrez la page. echo affiche du texte.",
        "a": "Créez le fichier chez vous et changez le message.",
        "c": "<?php\n  echo \"Bonjour depuis PHP !\";\n?>",
        "o": "Bonjour depuis PHP !",
        "z": {
          "q": "Où s’exécute le code PHP ?",
          "o": ["Dans le navigateur", "Sur le serveur", "Dans le CSS"],
          "a": 1,
          "e": "Le serveur exécute PHP et envoie seulement le résultat au navigateur."
        },
        "x": [
          ["<?php … ?>", "Ouvre et ferme une zone de code PHP. Ce qui est en dehors reste du HTML normal."],
          ["echo \"Bonjour depuis PHP !\";", "echo écrit du texte dans la page envoyée au visiteur."],
          [";", "Le point-virgule termine chaque instruction PHP. L’oublier provoque une erreur."]
        ]
      },
      {
        "t": "Variables et conditions",
        "p": "En PHP, les variables commencent par $. Le point (.) colle des textes ensemble. if / else fonctionne comme en JavaScript.",
        "a": "Mettez $heure à 20 et vérifiez le résultat.",
        "c": "<?php\n  $prenom = \"Awa\";\n  $heure = 9;\n  if ($heure < 12) {\n    echo \"Bonjour \" . $prenom . \" !\";\n  } else {\n    echo \"Bonsoir \" . $prenom . \" !\";\n  }\n?>",
        "o": "Bonjour Awa !",
        "z": {
          "q": "Par quel symbole commence une variable PHP ?",
          "o": ["$", "#", "@"],
          "a": 0,
          "e": "Exemple : $prenom."
        },
        "x": [
          ["$prenom = \"Awa\";", "Une variable PHP : son nom commence toujours par $. Elle garde ici le texte Awa."],
          ["$heure = 9;", "Une variable qui garde un nombre."],
          ["if ($heure < 12) { … } else { … }", "Si l’heure est avant midi, on affiche « Bonjour » ; sinon « Bonsoir ». < veut dire « plus petit que »."],
          ["\"Bonjour \" . $prenom . \" !\"", "En PHP, le point colle les textes ensemble, comme le + en JavaScript."]
        ]
      },
      {
        "t": "Tableaux et boucles",
        "p": "Un tableau range plusieurs valeurs. foreach le parcourt élément par élément. C’est ainsi que PHP affiche des listes venant d’une base de données.",
        "a": "Ajoutez « MySQL » au tableau et relancez le script.",
        "c": "<?php\n  $langages = [\"HTML\", \"CSS\", \"JavaScript\", \"PHP\"];\n  foreach ($langages as $l) {\n    echo \"<li>\" . $l . \"</li>\\n\";\n  }\n?>",
        "o": "<li>HTML</li>\n<li>CSS</li>\n<li>JavaScript</li>\n<li>PHP</li>",
        "z": {
          "q": "Quelle instruction parcourt un tableau élément par élément ?",
          "o": ["foreach", "echo", "if"],
          "a": 0,
          "e": "foreach répète des instructions pour chaque élément."
        },
        "x": [
          ["$langages = [\"HTML\", …];", "Un tableau : plusieurs valeurs dans une seule variable."],
          ["foreach ($langages as $l) { … }", "Pour chaque élément du tableau : mets-le dans $l, puis exécute le bloc."],
          ["\"<li>\" . $l . \"</li>\"", "Fabrique une ligne de liste HTML avec la valeur du moment."]
        ]
      },
      {
        "t": "Les fonctions",
        "p": "Une fonction PHP se crée avec le mot function. Elle reçoit des paramètres et renvoie une valeur avec return. On peut l’appeler autant de fois que nécessaire.",
        "a": "Créez chez vous une fonction qui renvoie le double d’un nombre.",
        "c": "<?php\n  function bienvenue($nom) {\n    return \"Bienvenue, \" . $nom . \" !\";\n  }\n  echo bienvenue(\"Awa\") . \"<br>\";\n  echo bienvenue(\"Moussa\");\n?>",
        "o": "Bienvenue, Awa !\nBienvenue, Moussa !",
        "z": {
          "q": "Quel mot-clé renvoie une valeur depuis une fonction ?",
          "o": ["return", "function", "foreach"],
          "a": 0,
          "e": "return termine la fonction et donne son résultat."
        },
        "x": [
          ["function bienvenue($nom) { … }", "Crée une fonction nommée bienvenue. $nom est l’information qu’on lui donne (le paramètre)."],
          ["return \"Bienvenue, \" . $nom . \" !\";", "Renvoie le message construit."],
          ["echo bienvenue(\"Awa\");", "Appelle la fonction avec « Awa » et affiche son résultat."],
          ["\"<br>\"", "Un retour à la ligne HTML, pour séparer les deux messages."]
        ]
      },
      {
        "t": "Données dans l’adresse ($_GET)",
        "p": "Dans une adresse comme index.php?prenom=Awa, la partie après le point d’interrogation est lue par PHP dans $_GET. Nettoyez toujours la valeur avec htmlspecialchars avant de l’afficher.",
        "a": "Ajoutez un second paramètre, par exemple &ville=Mbour, et affichez-le.",
        "c": "<?php\n  $prenom = $_GET[\"prenom\"] ?? \"inconnu\";\n  echo \"Salut \" . htmlspecialchars($prenom) . \" !\";\n?>",
        "o": "Avec index.php?prenom=Awa :\nSalut Awa !\n\nSans paramètre :\nSalut inconnu !",
        "z": {
          "q": "Dans index.php?prenom=Awa, quelle variable contient « Awa » ?",
          "o": ["$_GET[\"prenom\"]", "$_POST[\"prenom\"]", "$_URL"],
          "a": 0,
          "e": "$_GET lit les paramètres placés dans l’adresse."
        },
        "x": [
          ["$_GET[\"prenom\"]", "Lit le paramètre « prenom » de l’adresse (la partie après le ?)."],
          ["?? \"inconnu\"", "Si le paramètre n’existe pas, utilise « inconnu » à la place."],
          ["htmlspecialchars(…)", "Neutralise les caractères dangereux : personne ne peut injecter de code dans votre page."]
        ]
      }
    ]
  },
  "projet": {
    "name": "Projet final",
    "tag": "tout assembler",
    "intro": [
      "Vous connaissez maintenant les quatre langages. Ce dernier parcours les réunit : une carte de visite en HTML, CSS et JavaScript, puis un formulaire de contact traité par PHP.",
      "Prenez votre temps : chaque projet est un modèle à personnaliser avec vos propres informations."
    ],
    "goal": "Objectif : créer votre première vraie page web, à votre nom.",
    "L": [
      {
        "t": "Votre page de présentation",
        "p": "Assemblez tout ce que vous avez appris : HTML pour la structure, CSS pour le style et JavaScript pour l’interaction. Ce projet est une vraie carte de visite web.",
        "a": "Remplacez les informations par les vôtres, puis ajoutez une troisième compétence à la liste.",
        "c": "<style>\n  body{font-family:system-ui,sans-serif;background:#eef2ff;display:flex;justify-content:center;padding:30px}\n  .carte{background:#fff;padding:24px;border-radius:14px;max-width:320px;box-shadow:0 2px 10px #0002}\n  h1{margin:0 0 8px;color:#2f5bea}\n  button{background:#2f5bea;color:#fff;border:0;padding:10px 16px;border-radius:8px;cursor:pointer}\n</style>\n<div class=\"carte\">\n  <h1>Awa Diop</h1>\n  <p>Développeuse web débutante</p>\n  <ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>\n  <button id=\"b\">Me contacter</button>\n  <p id=\"m\"></p>\n</div>\n<script>\n  document.getElementById(\"b\").addEventListener(\"click\", function () {\n    document.getElementById(\"m\").textContent = \"Merci, je vous réponds vite !\";\n  });\n</script>",
        "z": {
          "q": "Dans ce projet, quel langage réagit au clic sur le bouton ?",
          "o": ["HTML", "CSS", "JavaScript"],
          "a": 2,
          "e": "HTML structure, CSS décore, JavaScript réagit aux actions."
        },
        "x": [
          ["display: flex; justify-content: center;", "Centre la carte horizontalement sur la page (voir la leçon Flexbox)."],
          ["box-shadow: 0 2px 10px #0002", "Ajoute une ombre légère sous la carte."],
          ["<ul><li>…</li></ul>", "La liste à puces des compétences."],
          ["<button id=\"b\">", "Le bouton, retrouvé en JavaScript grâce à son id."],
          ["addEventListener(\"click\", …)", "Au clic, le message s’affiche dans le paragraphe qui a l’id « m »."]
        ]
      },
      {
        "t": "Un formulaire de contact en PHP",
        "p": "Un formulaire HTML envoie des données, et PHP les reçoit dans la variable $_POST. La fonction htmlspecialchars protège la page contre l’injection de code malveillant. Enregistrez ce fichier sous contact.php chez vous.",
        "a": "Ajoutez un champ « email » et affichez-le aussi dans le message.",
        "c": "<form method=\"post\">\n  <input name=\"prenom\" placeholder=\"Votre prénom\">\n  <button>Envoyer</button>\n</form>\n<?php\n  if (isset($_POST[\"prenom\"])) {\n    $p = htmlspecialchars($_POST[\"prenom\"]);\n    echo \"Merci \" . $p . \" !\";\n  }\n?>",
        "o": "Après avoir saisi « Awa » et cliqué sur Envoyer :\nMerci Awa !",
        "z": {
          "q": "Dans quelle variable PHP arrivent les données d’un formulaire envoyé en post ?",
          "o": ["$_POST", "$echo", "$form"],
          "a": 0,
          "e": "$_POST contient les champs envoyés par le formulaire."
        },
        "x": [
          ["<form method=\"post\">", "Un formulaire qui envoie ses données de façon cachée (post) vers cette même page."],
          ["<input name=\"prenom\">", "name=\"prenom\" est le nom sous lequel PHP retrouvera la valeur."],
          ["isset($_POST[\"prenom\"])", "Vérifie que le formulaire a bien été envoyé."],
          ["$_POST[\"prenom\"]", "Contient ce que la personne a écrit."],
          ["htmlspecialchars(…)", "Protège la page contre le code malveillant."],
          ["echo \"Merci \" . $p . \" !\";", "Affiche le message de remerciement."]
        ]
      }
    ]
  }
};