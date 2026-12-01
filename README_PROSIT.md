# Conference App - Prosit 1 & Prosit 2

Projet Angular 21 complété à partir du projet fourni.

## Travail réalisé

### Prosit 1
- Structuration de la page d'accueil avec les composants Header, Menu, Profil, Amis, Notifications et Footer.
- Ajout du composant `ConferenceList`.
- Liste des conférences avec `@for`.
- Message si aucune conférence ne correspond.
- Recherche par titre avec `[(ngModel)]`.
- Affichage des titres en majuscules avec `uppercase`.
- Formatage des dates avec `date`.
- Couleur du bouton d'inscription selon le nombre de places restantes.
- Incrémentation du nombre de participants lors de l'inscription.
- Contrôle de l'affichage avec `@if`.
- Utilisation du data binding et des événements Angular.

### Prosit 2
- Ajout du composant `ConferenceDetails`.
- Communication parent -> enfant avec `@Input()`.
- Communication enfant -> parent avec `@Output()` et `EventEmitter`.
- La sélection d'une conférence dans la liste met automatiquement à jour le détail.
- Le bouton d'inscription du détail utilise aussi la communication entre composants.

## Lancer le projet

Dans le dossier du projet :

```bash
npm install
npm start
```

Puis ouvrir l'adresse affichée par Angular dans le navigateur.

Le dossier `node_modules` n'est pas inclus dans l'archive finale : il faut exécuter `npm install` sur la machine de destination afin d'installer les dépendances adaptées à Windows.
