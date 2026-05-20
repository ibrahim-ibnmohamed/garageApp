# GaragePilot

GaragePilot est un prototype MVP de logiciel de gestion pour garage automobile.

## Fonctionnalités incluses

- Tableau de bord administrateur avec véhicules en cours, chiffre d’affaires, stock faible et notifications.
- Gestion des clients avec fiche contact, adresse, observations et historique lié.
- Gestion des véhicules avec propriétaire, immatriculation, VIN, kilométrage, carburant et état d’entrée.
- Suivi des interventions avec statuts, responsable, date de livraison et progression.
- Stock des pièces à vendre et des consommables atelier avec alertes de seuil minimum.
- Devis et factures avec TVA, remise, paiements partiels et acceptation/refus côté client.
- Gestion administrative des employés.
- Pointage de présence avec arrivées, retards et absences.
- Espace client avec avancement du véhicule, étapes, photos simulées, devis et facture.
- Module administrateur "Cahier des charges" avec périmètre MVP, rôles, permissions et évolutions V2.
- Sélecteur de rôle pour visualiser les permissions principales : administrateur, employé, carrossier, magasinier et client.
- Sélecteur de langue : français, anglais et arabe avec affichage droite-gauche pour l’arabe.

## Lancement

Ouvrir `index.html` dans un navigateur.

Les données sont sauvegardées dans le `localStorage` du navigateur. Le bouton `Réinitialiser` restaure les données d’exemple.

## Lancement avec backend

PHP 8 est utilisé pour le backend, sans dépendances externes.

Depuis le dossier du projet :

```powershell
php -S 127.0.0.1:8096 -t .
```

Ou lancer le script :

```powershell
.\start-backend.ps1
```

Puis ouvrir :

```text
http://127.0.0.1:8096
```

L’API est disponible ici :

```text
http://127.0.0.1:8096/api/index.php
```

Exemples :

- `GET /api/index.php?resource=clients`
- `GET /api/index.php?resource=interventions`
- `POST /api/index.php?resource=clients`
- `PATCH /api/index.php?resource=interventions&id=1001`
- `DELETE /api/index.php?resource=stock&id=3`

Les données du backend sont stockées dans `data/garage.json`.

## Prochaines évolutions recommandées

- Ajouter une vraie authentification et une base de données.
- Générer les PDF de devis et factures.
- Ajouter l’upload réel des photos avant/après.
- Ajouter QR code, signature électronique, SMS et emails.
- Ajouter les fournisseurs, commandes de pièces et statistiques avancées.
