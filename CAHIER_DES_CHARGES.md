# CAHIER DES CHARGES
## Plateforme de Location de Voitures — Car Rental Morocco

---

## 1. PRÉSENTATION DU PROJET

### 1.1 Contexte
Le projet consiste en la conception et le développement d'une plateforme web de location de voitures au Maroc. Cette plateforme met en relation les agences de location avec les clients, permettant la réservation en ligne de véhicules de manière simple et sécurisée.

### 1.2 Objectifs
- Permettre aux clients de consulter, filtrer et réserver des voitures en ligne
- Offrir aux administrateurs un outil complet de gestion du parc automobile, des utilisateurs et des réservations
- Automatiser le processus de réservation et de paiement
- Proposer une interface moderne, responsive et multilingue

### 1.3 Périmètre
Le projet couvre le développement d'un site web full-stack accessible depuis navigateur desktop et mobile, sans application mobile native.

---

## 2. ACTEURS DU SYSTÈME

| Acteur | Description |
|--------|-------------|
| **Visiteur (Guest)** | Utilisateur non connecté, peut consulter les voitures |
| **Client (User)** | Utilisateur inscrit, peut réserver et gérer ses réservations |
| **Administrateur (Admin)** | Gestionnaire de la plateforme, accès complet |

---

## 3. SPÉCIFICATIONS FONCTIONNELLES

### 3.1 Module Authentification

**Inscription :**
- Formulaire : nom, email, mot de passe (min. 8 caractères)
- Création automatique d'un profil avec rôle "user"
- Redirection vers la page d'accueil après inscription

**Connexion :**
- Authentification par email/mot de passe
- Session persistante (localStorage)
- Déconnexion avec invalidation de session

**Contrôle d'accès :**
- Redirection vers /login si non connecté
- Redirection vers / si non admin sur pages admin
- Gestion des comptes désactivés

### 3.2 Module Client

**Consultation du catalogue :**
- Affichage de toutes les voitures disponibles en cartes
- Chaque carte affiche : image, nom, modèle, catégorie, prix/jour, disponibilité
- Barre de recherche (nom ou modèle, insensible à la casse)
- Filtres : fourchette de prix, catégorie, disponibilité
- Tri : plus récent, prix croissant, prix décroissant

**Détail d'une voiture :**
- Image pleine largeur
- Informations complètes : nom, modèle, catégorie, prix/jour, description, disponibilité
- Formulaire de réservation si disponible
- Message d'indisponibilité si non disponible

**Réservation :**
- Sélection date de début et date de fin
- Calcul automatique du prix total (prix/jour × nombre de jours)
- Validation : date début ≥ aujourd'hui, date fin > date début
- Création de réservation avec statut "pending"
- Redirection vers page de confirmation

**Paiement :**
- Affichage des instructions de virement bancaire (RIB, IBAN, montant, référence)
- Upload de la preuve de paiement (image ou PDF)
- Statuts : non payé → preuve soumise → payé / rejeté

**Tableau de bord client :**
- Liste de toutes ses réservations
- Informations : voiture, dates, prix total, statut
- Annulation possible si statut "pending"
- État vide avec lien vers l'accueil

### 3.3 Module Administrateur

**Tableau de bord :**
- Revenus totaux et revenus confirmés (en MAD)
- Nombre total de réservations (confirmées, en attente, annulées)
- Nombre d'utilisateurs inscrits
- Nombre de voitures (total et disponibles)
- Classement des meilleures voitures (par nombre de réservations et revenus)
- Liste des réservations récentes

**Gestion des voitures :**
- Ajout : nom, modèle, catégorie, prix/jour, disponibilité, description, image
- Modification de toutes les informations
- Suppression avec confirmation
- Tableau avec toutes les voitures et actions

**Gestion des utilisateurs :**
- Liste de tous les utilisateurs (nom, email, rôle, statut)
- Modification du rôle (user ↔ admin)
- Activation/désactivation de compte

**Gestion des réservations :**
- Liste de toutes les réservations avec client, voiture, dates, prix, statut
- Modification du statut (en attente, confirmé, annulé)
- Visualisation de la preuve de paiement
- Confirmation ou rejet du paiement

### 3.4 Module Notifications
- Notification in-app à la création d'une réservation
- Notification in-app à l'annulation d'une réservation
- Badge de notifications non lues dans la navbar
- Marquage comme lu au clic

### 3.5 Module Multilingue
- Langues supportées : Français, Anglais, Arabe
- Changement de langue sans rechargement de page
- Mise en page RTL pour l'arabe
- Persistance du choix en localStorage

---

## 4. SPÉCIFICATIONS TECHNIQUES

### 4.1 Stack Technologique

| Composant | Technologie | Version |
|-----------|-------------|---------|
| Frontend | React.js + TypeScript | 19.x |
| Styling | TailwindCSS | 3.x |
| Routing | React Router | 6.x |
| State serveur | TanStack Query | 5.x |
| Backend/BDD | Supabase (PostgreSQL) | — |
| Authentification | Supabase Auth | — |
| Stockage fichiers | Supabase Storage | — |
| Temps réel | Supabase Realtime | — |
| i18n | react-i18next | 14.x |
| Build tool | Vite | 8.x |

### 4.2 Architecture

```
Client (React SPA)
    ↓ HTTPS
Service Layer (TypeScript)
    ↓ Supabase JS Client
Supabase
  ├── Auth (JWT)
  ├── PostgreSQL + RLS
  ├── Storage (images)
  └── Realtime (WebSocket)
```

### 4.3 Structure de la Base de Données

**Table `profiles`**

| Champ | Type | Description |
|-------|------|-------------|
| id | UUID (PK) | Référence auth.users |
| name | TEXT | Nom complet |
| role | TEXT | 'user' ou 'admin' |
| status | TEXT | 'active' ou 'disabled' |
| created_at | TIMESTAMPTZ | Date de création |

**Table `cars`**

| Champ | Type | Description |
|-------|------|-------------|
| id | UUID (PK) | Identifiant unique |
| name | TEXT | Nom de la voiture |
| model | TEXT | Modèle |
| category | TEXT | Catégorie (Economy, SUV, Luxury...) |
| price_per_day | NUMERIC | Prix par jour en MAD |
| availability | TEXT | 'available' ou 'unavailable' |
| description | TEXT | Description |
| image_url | TEXT | URL de l'image |
| created_at | TIMESTAMPTZ | Date de création |
| updated_at | TIMESTAMPTZ | Date de modification |

**Table `reservations`**

| Champ | Type | Description |
|-------|------|-------------|
| id | UUID (PK) | Identifiant unique |
| user_id | UUID (FK) | Référence profiles |
| car_id | UUID (FK) | Référence cars |
| start_date | DATE | Date de début |
| end_date | DATE | Date de fin |
| total_price | NUMERIC | Prix total calculé |
| status | TEXT | 'pending', 'confirmed', 'cancelled' |
| payment_status | TEXT | 'unpaid', 'proof_submitted', 'paid', 'rejected' |
| payment_proof_url | TEXT | URL de la preuve de paiement |
| created_at | TIMESTAMPTZ | Date de création |

**Table `notifications`**

| Champ | Type | Description |
|-------|------|-------------|
| id | UUID (PK) | Identifiant unique |
| user_id | UUID (FK) | Référence profiles |
| type | TEXT | Type de notification |
| message | TEXT | Contenu |
| is_read | BOOLEAN | Lu ou non |
| created_at | TIMESTAMPTZ | Date de création |

### 4.4 Sécurité

- **Row-Level Security (RLS)** : chaque utilisateur ne peut accéder qu'à ses propres données
- **Hachage des mots de passe** : bcrypt via Supabase Auth
- **HTTPS** : toutes les communications chiffrées
- **Validation** : côté client (formulaires) et côté serveur (contraintes PostgreSQL)
- **Contrôle d'accès** : guards frontend + RLS backend

---

## 5. SPÉCIFICATIONS UX/UI

### 5.1 Design
- Style moderne inspiré d'Airbnb
- Palette : bleu (#2563EB) comme couleur principale
- Typographie : system-ui / Segoe UI
- Coins arrondis, ombres légères, espacement généreux

### 5.2 Responsive Design
- Mobile : 320px → 767px (1 colonne, menu hamburger)
- Tablette : 768px → 1023px
- Desktop : 1024px → 1920px (grille multi-colonnes)
- Taille minimale des éléments interactifs : 44×44px

### 5.3 Pages

| Page | URL | Accès |
|------|-----|-------|
| Accueil | / | Public |
| Détail voiture | /cars/:id | Public |
| Connexion | /login | Public |
| Inscription | /register | Public |
| Confirmation réservation | /booking-confirmation/:id | Client |
| Paiement | /payment/:id | Client |
| Tableau de bord client | /dashboard | Client |
| Tableau de bord admin | /admin/dashboard | Admin |
| Gestion voitures | /admin/cars | Admin |
| Formulaire voiture | /admin/cars/new ou /edit | Admin |
| Gestion utilisateurs | /admin/users | Admin |
| Gestion réservations | /admin/reservations | Admin |
| Page 404 | * | Public |

---

## 6. CONTRAINTES ET EXIGENCES NON FONCTIONNELLES

| Critère | Exigence |
|---------|----------|
| Performance | Chargement initial < 3 secondes |
| Disponibilité | 99% (dépend de Supabase) |
| Sécurité | Aucune donnée sensible en clair |
| Accessibilité | Éléments interactifs accessibles au clavier |
| Compatibilité | Chrome, Firefox, Edge, Safari (versions récentes) |
| Temps réel | Mise à jour des données < 3 secondes |

---

## 7. LIVRABLES

1. Code source complet (React + TypeScript)
2. Scripts SQL de migration de base de données
3. Fichier `.env.example` avec les variables d'environnement
4. Documentation de déploiement (README)
5. Données de test (seed.sql)

---

## 8. PLANNING ESTIMATIF

| Phase | Durée estimée |
|-------|---------------|
| Analyse et conception | 1 semaine |
| Mise en place infrastructure | 2 jours |
| Développement backend (BDD, RLS) | 3 jours |
| Développement frontend (pages publiques) | 1 semaine |
| Développement frontend (admin) | 1 semaine |
| Tests et corrections | 3 jours |
| Déploiement | 1 jour |
| **Total** | **~4 semaines** |

---

*Document rédigé dans le cadre du projet Car Rental Morocco — Plateforme de location de véhicules en ligne.*
