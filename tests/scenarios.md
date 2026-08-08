# Plans et scénarios de tests fonctionnels

Ce dossier contient les scénarios de tests permettant de valider le comportement du portfolio de Raoul Saha.

## 📋 Scénarios de tests manuels

### Scénario 1 : Arrivée sur le site et chargement
1. Ouvrir `index.html` dans le navigateur.
2. Vérifier que la police 'Fraunces' et 'Inter' se chargent correctement.
3. Vérifier que la barre de navigation reste fixe en haut de page avec un effet de flou.
4. S'assurer que la pastille "Disponible pour de nouveaux projets" est verte et s'affiche uniquement sur écran large.
5. S'assurer que la machine à écrire commence à taper les textes définis.
6. S'assurer que les réseaux sociaux s'ouvrent dans de nouveaux onglets (`target="_blank"`) et de manière sécurisée (`rel="noopener noreferrer"`).

### Scénario 2 : Navigation interne et fluide
1. Cliquer successivement sur les liens du menu : Accueil, À propos, Compétences, Services, Projets, Contact.
2. Vérifier que le défilement se fait en douceur (`scroll-behavior: smooth`).
3. S'assurer que le lien actif dans le menu change dynamiquement lorsque l'on fait défiler la page manuellement.

### Scénario 3 : Menu mobile
1. Réduire la taille de la fenêtre (inférieure à 768px).
2. Vérifier que le menu classique disparaît et que le bouton hamburger s'affiche.
3. Cliquer sur le hamburger : le menu vertical doit glisser/s'afficher.
4. Cliquer sur un lien dans le menu mobile : le menu doit se fermer automatiquement et amener à la section souhaitée.
5. Fermer le menu via l'icône de croix `X`.

### Scénario 4 : Formulaire de contact
1. Tenter de soumettre le formulaire vide (la validation native HTML5 doit empêcher l'envoi).
2. Tenter de soumettre avec un e-mail invalide (la validation HTML5 doit rejeter).
3. Remplir les champs correctement et soumettre (vérifier le comportement d'envoi et la simulation/EmailJS).

### Scénario 5 : Bouton retour en haut
1. Défiler vers le bas d'au moins 500px.
2. Vérifier que le bouton avec la flèche vers le haut apparaît en bas à droite de l'écran.
3. Cliquer dessus et s'assurer que la page remonte fluidement tout en haut, puis que le bouton disparaît.
