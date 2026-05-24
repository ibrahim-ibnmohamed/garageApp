# GaragePilot

GaragePilot est un MVP de logiciel de gestion pour garage automobile construit selon le cahier des charges fourni.

## Modules inclus

- Tableau de bord administrateur : véhicules en cours, véhicules terminés, chiffre d’affaires, devis en attente, factures impayées, stock faible, présences, urgences et retards.
- Gestion des clients : coordonnées, véhicules, historique des réparations, factures et observations.
- Gestion des véhicules : marque, modèle, immatriculation, VIN, kilométrage, carburant, année, propriétaire, état d’entrée et photos simulées.
- Gestion des interventions : mécanique, diagnostic, carrosserie, entretien, réparation, statuts, responsable, dates, pièces, main-d’œuvre, photos et remarques.
- Gestion du stock : pièces à vendre, consommables internes, entrées, sorties, consommations par véhicule et alertes de seuil.
- Devis : création, validité, TVA, remise, statuts, acceptation ou refus côté client.
- Factures et paiements : génération depuis devis accepté, paiements partiels, moyens de paiement et export PDF simulé.
- Employés et présences : fiches administratives, rôles, contrats, taux horaires, pointages, absences, retards et heures supplémentaires.
- Espace client : avancement du véhicule, étapes, photos, commentaires, devis, facture et message au garage.
- Notifications : application, email ou SMS simulés pour client et administrateur.
- Modules recommandés V2 déjà cadrés dans le MVP : fournisseurs, rendez-vous et statistiques.

## Rôles

- Administrateur
- Employé / mécanicien
- Carrossier
- Magasinier
- Client

## Lancement

Ouvrir `index.html` directement dans un navigateur, ou lancer le backend PHP :

```powershell
.\start-backend.ps1
```

Puis ouvrir :

```text
http://127.0.0.1:8096
```

Les données sont sauvegardées dans `localStorage` et, si le serveur PHP est lancé, dans `data/garage.json`.
