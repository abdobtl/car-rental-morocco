# CAHIER DES CHARGES
## Plateforme de Location de Voitures de Luxe — Car Rental Morocco

---

**Projet de Fin d'Année (PFA)**

**Réalisé par :**  
BOUTLANE Abderrahmane  
ELKHATTABI Haytam

**Encadré par :**  
Prof. EDDAIF Meriem

**École :**  
EMSI — École Marocaine des Sciences de l'Ingénieur  
Filière : Ingénierie Informatique et Réseaux

**Année universitaire :** 2025-2026

---

## 1. PRÉSENTATION GÉNÉRALE DU PROJET

### 1.1 Nom du projet
**Car Rental Morocco** — Plateforme web de location de voitures de luxe au Maroc

### 1.2 Nature du projet
Application web moderne (SPA - Single Page Application) permettant la location de véhicules de luxe en ligne avec gestion complète des réservations, paiements et administration.

### 1.3 Domaine d'application
Secteur automobile — Location de véhicules de luxe et premium au Maroc

### 1.4 Public cible
- **Clients** : Touristes, professionnels en déplacement, particuliers recherchant des véhicules de luxe
- **Administrateurs** : Gestionnaires d'agences de location, personnel administratif

---

## 2. CONTEXTE ET PROBLÉMATIQUE

### 2.1 Contexte

Le marché marocain de la location de voitures connaît une croissance soutenue, portée par le développement du tourisme et la mobilité professionnelle. Cependant, le segment des véhicules de luxe souffre d'un manque de plateformes digitales modernes offrant une expérience utilisateur premium.

Les agences de location traditionnelles s'appuient encore largement sur des processus manuels : réservations téléphoniques, déplacements physiques, gestion papier des contrats, et paiements en espèces. Cette approche génère des inefficacités opérationnelles et une expérience client dégradée.

### 2.2 Problématique

**Comment moderniser l'expérience de location de voitures de luxe au Maroc tout en garantissant sécurité, accessibilité multilingue et outils de gestion performants pour les administrateurs ?**

Les défis identifiés sont :
- Absence de plateformes modernes dédiées aux véhicules de luxe
- Manque de transparence sur la disponibilité en temps réel
- Processus de réservation et paiement peu sécurisés
- Interfaces non adaptées aux utilisateurs arabophones (absence de support RTL)
- Outils de gestion inadaptés pour les administrateurs

### 2.3 Opportunités

- Digitalisation croissante du secteur automobile marocain
- Demande forte pour des expériences utilisateur premium
- Technologies web modernes permettant des interfaces riches et performantes
- Infrastructure cloud (Supabase) réduisant les coûts de développement backend

---

## 3. OBJECTIFS DU PROJET

### 3.1 Objectifs généraux

Développer une plateforme web complète, sécurisée et performante pour la location de voitures de luxe, offrant :
- Une expérience utilisateur premium avec design luxury (navy & gold)
- Une gestion complète du cycle de réservation (consultation → réservation → paiement)
- Des outils d'administration avancés (statistiques, gestion, validation)
- Un support multilingue avec direction RTL pour l'arabe

### 3.2 Objectifs pour les clients

- **Consultation** : Parcourir un catalogue de véhicules de luxe avec filtres avancés (prix, catégorie, disponibilité)
- **Recherche** : Rechercher des véhicules par nom ou modèle
- **Réservation** : Effectuer des réservations en ligne avec sélection de dates et calcul automatique du prix
- **Paiement** : Procéder au paiement via virement bancaire avec upload de preuve
- **Suivi** : Suivre l'état de leurs réservations en temps réel
- **Multilingue** : Utiliser l'interface en français, anglais ou arabe (avec support RTL)
- **Assistance IA** : Bénéficier de recommandations personnalisées via chatbot IA

### 3.3 Objectifs pour les administrateurs

- **Gestion du parc** : Ajouter, modifier, supprimer des véhicules avec upload d'images
- **Gestion des utilisateurs** : Superviser les comptes (rôles, statuts)
- **Gestion des réservations** : Valider, confirmer ou annuler les réservations
- **Validation des paiements** : Visualiser et valider les preuves de paiement
- **Statistiques** : Accéder à des tableaux de bord avec revenus, taux d'occupation, performances
- **Notifications** : Recevoir des alertes en temps réel sur les nouvelles réservations
- **Import en masse** : Importer plusieurs véhicules simultanément

### 3.4 Objectifs techniques

- **Architecture moderne** : React 19 + TypeScript + Supabase
- **Sécurité** : Row-Level Security (RLS) au niveau base de données
- **Performance** : Temps de chargement < 3 secondes, mise en cache intelligente
- **Temps réel** : Mises à jour instantanées via WebSocket (Supabase Realtime)
- **Responsive** : Interface adaptée desktop, tablette et mobile
- **Accessibilité** : Conformité WCAG 2.1 niveau AA
- **Tests** : Couverture de tests unitaires avec Vitest

---

## 4. ACTEURS DU SYSTÈME

### Tableau 1 : Identification des acteurs

| Acteur | Description | Rôle principal |
|--------|-------------|----------------|
| **Visiteur (Guest)** | Utilisateur non authentifié | Consulter le catalogue de voitures, voir les détails des véhicules |
| **Client (User)** | Utilisateur inscrit et authentifié | Effectuer des réservations, gérer son profil, suivre ses réservations, procéder aux paiements |
| **Administrateur (Admin)** | Gestionnaire de la plateforme | Gérer le parc automobile, les utilisateurs, les réservations, valider les paiements, accéder aux statistiques |

---

## 5. BESOINS FONCTIONNELS DÉTAILLÉS

### 5.1 Module Authentification

#### Inscription
- Formulaire avec champs : nom complet, email, mot de passe (min. 8 caractères)
- Validation côté client et serveur
- Création automatique d'un profil avec rôle "user" et statut "active"
- Email de confirmation (optionnel)
- Redirection vers la page d'accueil après inscription réussie

#### Connexion
- Authentification par email et mot de passe
- Génération d'un JWT (JSON Web Token) par Supabase Auth
- Session persistante stockée en localStorage
- Gestion des erreurs (identifiants incorrects, compte désactivé)
- Redirection vers la page demandée après connexion

#### Déconnexion
- Invalidation de la session
- Suppression du token JWT
- Redirection vers la page d'accueil

#### Contrôle d'accès
- Routes protégées nécessitant une authentification
- Routes admin nécessitant le rôle "admin"
- Redirection automatique vers /login si non authentifié
- Redirection vers / si tentative d'accès admin sans privilèges

### 5.2 Module Client

#### Consultation du catalogue
- Affichage de toutes les voitures sous forme de cartes (grid responsive)
- Chaque carte affiche : image, nom, modèle, catégorie, prix/jour, badge de disponibilité
- Pagination ou scroll infini (selon le nombre de véhicules)
- État vide avec message si aucune voiture disponible

#### Recherche et filtrage
- **Barre de recherche** : Recherche par nom ou modèle (insensible à la casse, recherche partielle)
- **Filtre par prix** : Fourchette min-max avec sliders
- **Filtre par catégorie** : Sélection multiple (Economy, SUV, Luxury, Sport, Supercar)
- **Filtre par disponibilité** : Disponible uniquement / Tous
- **Tri** : Plus récent, Prix croissant, Prix décroissant
- Mise à jour instantanée des résultats sans rechargement de page

#### Détail d'une voiture
- Page dédiée avec URL `/cars/:id`
- Galerie d'images (ou image unique si une seule photo)
- Informations complètes : nom, modèle, catégorie, prix/jour, description, disponibilité
- Formulaire de réservation intégré si véhicule disponible
- Message d'indisponibilité avec lien vers le catalogue si véhicule non disponible
- Bouton "Retour" vers le catalogue

#### Réservation
- Formulaire avec sélection de dates (date picker)
- Champs : Date de début, Date de fin
- Calcul automatique du nombre de jours
- Calcul automatique du prix total (prix/jour × nombre de jours)
- Validations :
  - Date de début ≥ aujourd'hui
  - Date de fin > date de début
  - Dates obligatoires
- Création de réservation avec statut "pending" et payment_status "unpaid"
- Redirection vers page de confirmation `/booking-confirmation/:id`

#### Paiement
- Page dédiée `/payment/:id`
- Affichage des informations de réservation (voiture, dates, prix)
- Instructions de virement bancaire :
  - RIB de l'agence
  - IBAN
  - Montant exact
  - Référence de réservation
- Upload de preuve de paiement (image ou PDF, max 5 MB)
- Stockage dans Supabase Storage (bucket `car-images`)
- Mise à jour du payment_status à "proof_submitted"
- Message de confirmation avec délai de validation (24-48h)

#### Tableau de bord client
- Page `/dashboard`
- Liste de toutes les réservations de l'utilisateur
- Affichage par carte avec informations : voiture, dates, prix total, statut, statut de paiement
- Badges colorés pour les statuts (pending, confirmed, cancelled)
- Bouton "Annuler" pour les réservations en statut "pending"
- Confirmation modale avant annulation
- État vide avec message et lien vers le catalogue si aucune réservation

#### Profil utilisateur
- Page `/profile`
- Affichage des informations : nom, email, rôle, date d'inscription
- Modification du nom (email non modifiable)
- Changement de mot de passe (optionnel)

### 5.3 Module Administrateur

#### Tableau de bord admin
- Page `/admin/dashboard`
- **Statistiques principales** :
  - Revenus totaux (toutes réservations confirmées + pending)
  - Revenus confirmés (réservations confirmées uniquement)
  - Nombre total de réservations
  - Nombre de réservations par statut (pending, confirmed, cancelled)
  - Nombre d'utilisateurs inscrits
  - Nombre de voitures (total et disponibles)
- **Classement des meilleures voitures** :
  - Top 5 par nombre de réservations
  - Revenus générés par véhicule
- **Réservations récentes** :
  - Liste des 5 dernières réservations
  - Informations : client, voiture, dates, prix, statut

#### Gestion des voitures
- Page `/admin/cars`
- Tableau avec toutes les voitures
- Colonnes : Image miniature, Nom, Modèle, Catégorie, Prix/jour, Disponibilité, Actions
- Actions : Modifier, Supprimer
- Bouton "Ajouter une voiture" → `/admin/cars/new`
- Bouton "Bulk Import" pour import en masse (JSON)
- Confirmation modale avant suppression

#### Formulaire d'ajout/modification de voiture
- Page `/admin/cars/new` ou `/admin/cars/:id/edit`
- Champs :
  - Nom (texte, obligatoire)
  - Modèle (texte, obligatoire)
  - Catégorie (sélection, obligatoire)
  - Prix par jour (nombre, obligatoire, > 0)
  - Disponibilité (sélection : available / unavailable)
  - Description (textarea, optionnel)
  - Image (upload fichier, optionnel)
- Validation côté client et serveur
- Upload d'image vers Supabase Storage
- Redirection vers `/admin/cars` après succès

#### Gestion des utilisateurs
- Page `/admin/users`
- Tableau avec tous les utilisateurs
- Colonnes : Nom, Email, Rôle, Statut, Date d'inscription, Actions
- Actions :
  - Changer le rôle (user ↔ admin)
  - Activer/Désactiver le compte (active ↔ disabled)
- Confirmation modale avant changement de rôle ou statut

#### Gestion des réservations
- Page `/admin/reservations`
- Tableau avec toutes les réservations
- Colonnes : Client, Voiture, Dates, Prix total, Statut, Statut de paiement, Actions
- Actions :
  - Modifier le statut (pending, confirmed, cancelled)
  - Voir la preuve de paiement (si soumise)
  - Confirmer le paiement (payment_status → paid)
  - Rejeter le paiement (payment_status → rejected)
- Modale pour visualiser la preuve de paiement avec boutons Confirmer/Rejeter
- Mise à jour en temps réel via WebSocket

#### Ajout rapide de voitures de luxe
- Page `/admin/add-luxury-cars`
- Prévisualisation des 5 voitures de luxe du carousel hero
- Bouton "Ajouter toutes les voitures"
- Insertion en masse dans la base de données
- Messages de succès/erreur pour chaque voiture

### 5.4 Module Notifications

#### Notifications en temps réel
- Cloche de notifications dans la navbar
- Badge avec nombre de notifications non lues
- Dropdown avec liste des notifications
- Types de notifications :
  - `reservation_created` : Nouvelle réservation créée
  - `reservation_cancelled` : Réservation annulée
- Marquage comme lu au clic
- Mise à jour en temps réel via Supabase Realtime (WebSocket)

### 5.5 Module Multilingue

#### Support de 3 langues
- **Français** (langue par défaut)
- **Anglais**
- **Arabe** (avec support RTL - Right-to-Left)

#### Fonctionnalités
- Sélecteur de langue dans la navbar
- Changement de langue sans rechargement de page
- Persistance du choix en localStorage
- Inversion automatique du layout pour l'arabe (RTL)
- Traduction de tous les textes (UI, messages d'erreur, notifications)

#### Fichiers de traduction
- Structure : `src/locales/{lang}/{namespace}.json`
- Namespaces : common, auth, cars, reservations, admin, errors
- Gestion via react-i18next

### 5.6 Module IA et Chatbot

#### Chatbot flottant
- Bouton flottant en bas à droite
- Interface de chat avec historique
- Intégration Google Gemini AI
- Fonctionnalités :
  - Recommandations de voitures basées sur les préférences
  - Réponses aux questions sur les véhicules
  - Assistance à la réservation
- Contexte : Catalogue de voitures disponibles

#### Recommandations IA
- Composant `AICarRecommendation` sur la page d'accueil
- Suggestions personnalisées basées sur l'historique (si connecté)
- Affichage de 3 voitures recommandées

### 5.7 Module 3D et Animations

#### Carousel 3D de voitures
- Section hero avec carousel de 5 voitures de luxe
- Images réelles (Unsplash) :
  - Lamborghini Huracán
  - Ferrari F8 Tributo
  - Porsche 911 Turbo S
  - Audi RS7 Sportback
  - BMW M5 Competition
- Animations CSS :
  - Floating up/down (4s ease-in-out infinite)
  - Soft gold glow underneath (drop-shadow)
  - Fade-in/scale transition between cars (300ms)
- Auto-slide toutes les 3 secondes
- Pagination interactive (dots cliquables)
- Nom de la voiture affiché sous l'image

#### Effets visuels
- Fond animé avec 150 étoiles scintillantes (canvas)
- 3 orbs lumineux animés (gradients radiaux)
- Effet parallaxe à la souris sur les orbs
- Animations fade-up au chargement des pages
- Transitions fluides entre les pages

---

## 6. BESOINS NON FONCTIONNELS

### Tableau 2 : Besoins non fonctionnels

| Catégorie | Exigence | Détail |
|-----------|----------|--------|
| **Performance** | Temps de chargement initial < 3 secondes | Optimisation avec code splitting, lazy loading, mise en cache |
| **Sécurité** | Authentification JWT | Tokens sécurisés générés par Supabase Auth |
| **Sécurité** | Row-Level Security (RLS) | Isolation des données au niveau base de données |
| **Disponibilité** | 99% uptime | Dépend de l'infrastructure Supabase |
| **Compatibilité** | Navigateurs modernes | Chrome, Firefox, Edge, Safari (versions récentes) |
| **Responsive** | Adaptation mobile/tablette/desktop | Breakpoints : 320px, 768px, 1024px, 1920px |
| **Internationalisation** | Support FR/EN/AR + RTL | react-i18next avec direction dynamique |
| **Scalabilité** | Support de 1000+ utilisateurs simultanés | Architecture serverless Supabase |
| **Maintenance** | Code TypeScript typé | Réduction des bugs, meilleure maintenabilité |

---

## 7. CONTRAINTES TECHNIQUES

### 7.1 Stack technologique imposée

#### Frontend
- **React 19.2.5** : Framework UI moderne avec hooks et concurrent features
- **TypeScript 6.0.2** : Typage statique pour robustesse et maintenabilité
- **Vite 8.0.9** : Build tool ultra-rapide avec HMR (Hot Module Replacement)
- **TailwindCSS 3.4.19** : Framework CSS utility-first pour design moderne
- **React Router 6.21.3** : Routing côté client avec lazy loading

#### State Management
- **TanStack Query 5.56.0** : Gestion d'état serveur avec cache, invalidation, refetch automatique

#### Backend & Database
- **Supabase 2.39.3** : Backend-as-a-Service (BaaS)
  - PostgreSQL : Base de données relationnelle
  - Supabase Auth : Authentification JWT
  - Supabase Storage : Stockage d'images
  - Supabase Realtime : WebSocket pour mises à jour temps réel

#### Internationalisation
- **i18next 23.7.16** : Framework i18n
- **react-i18next 14.0.1** : Intégration React pour traductions

#### 3D & Animations
- **Three.js 0.184.0** : Bibliothèque 3D WebGL
- **React Three Fiber 9.6.1** : Intégration React pour Three.js
- **@react-three/drei 10.7.7** : Helpers et composants 3D

#### Intelligence Artificielle
- **@google/generative-ai 0.24.1** : SDK Google Gemini AI pour chatbot

#### Tests
- **Vitest 1.2.0** : Framework de tests unitaires ultra-rapide
- **@testing-library/react 16.0.0** : Tests de composants React
- **@testing-library/jest-dom 6.9.1** : Matchers DOM personnalisés

### 7.2 Design System

#### Palette de couleurs
- **Background principal** : `#020818` (navy très foncé)
- **Gold accent** : `#C9A84C` (or luxury)
- **Glass panels** : `rgba(255,255,255,0.05)` avec backdrop-blur
- **Borders** : `rgba(255,255,255,0.1)`
- **Text primary** : `#FFFFFF`
- **Text secondary** : `rgba(255,255,255,0.7)`
- **Text muted** : `rgba(255,255,255,0.5)`

#### Typographie
- **Headings** : Cormorant Garamond (serif, elegant)
- **Body** : DM Sans (sans-serif, modern)
- **Tailles** : 12px (xs), 14px (sm), 16px (base), 18px (lg), 24px (xl), 32px (2xl), 48px (3xl)

#### Composants UI
- **Boutons** : Rounded-xl, transitions 200ms, variants (primary, secondary, danger)
- **Inputs** : Glass panels, focus ring gold, validation inline
- **Cards** : Glass panels, border subtle, hover effects
- **Modals** : Backdrop blur, animations fade-in
- **Badges** : Rounded-full, couleurs par statut

### 7.3 Architecture du système

```
┌─────────────────────────────────────────┐
│         Client (React SPA)              │
│  ├─ Pages (15+)                         │
│  ├─ Components (25+)                    │
│  ├─ Contexts (Auth, I18n, Notif)       │
│  ├─ Hooks (Realtime)                    │
│  └─ Services (API calls)                │
└──────────────┬──────────────────────────┘
               │ HTTPS + WebSocket
┌──────────────▼──────────────────────────┐
│      Supabase Backend (BaaS)            │
│  ├─ PostgreSQL (5 tables + RLS)        │
│  ├─ Auth (JWT tokens)                   │
│  ├─ Storage (car-images bucket)         │
│  └─ Realtime (WebSocket subscriptions)  │
└─────────────────────────────────────────┘
```

### 7.4 Structure de la base de données

#### Table `profiles`
```sql
id          UUID PRIMARY KEY → auth.users(id)
name        TEXT NOT NULL
role        TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin'))
status      TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'disabled'))
created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
```

#### Table `cars`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
name            TEXT NOT NULL
model           TEXT NOT NULL
category        TEXT NOT NULL
price_per_day   NUMERIC(10,2) NOT NULL CHECK (price_per_day > 0)
availability    TEXT NOT NULL DEFAULT 'available' CHECK (availability IN ('available', 'unavailable'))
description     TEXT
image_url       TEXT
created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
```

#### Table `reservations`
```sql
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
user_id             UUID NOT NULL → profiles(id)
car_id              UUID NOT NULL → cars(id)
start_date          DATE NOT NULL
end_date            DATE NOT NULL
total_price         NUMERIC(10,2) NOT NULL CHECK (total_price > 0)
status              TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled'))
payment_status      TEXT DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'proof_submitted', 'paid', 'rejected'))
payment_proof_url   TEXT
created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
CONSTRAINT valid_date_range CHECK (end_date > start_date)
```

#### Table `notifications`
```sql
id          UUID PRIMARY KEY DEFAULT gen_random_uuid()
user_id     UUID NOT NULL → profiles(id)
type        TEXT NOT NULL CHECK (type IN ('reservation_created', 'reservation_cancelled'))
message     TEXT NOT NULL
is_read     BOOLEAN NOT NULL DEFAULT FALSE
created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
```

### 7.5 Politiques RLS (Row-Level Security)

#### Profiles
- Users can read their own profile
- Admins can read all profiles
- Admins can update any profile

#### Cars
- Anyone can read cars (public)
- Only admins can insert/update/delete cars

#### Reservations
- Users can read their own reservations
- Admins can read all reservations
- Users can insert reservations for themselves
- Users can update (cancel) their own pending reservations
- Admins can update any reservation

#### Notifications
- Users can read their own notifications
- Users can update (mark as read) their own notifications

---

## 8. CRITÈRES DE VALIDATION ET DE RÉCEPTION

### 8.1 Critères fonctionnels

| Critère | Description | Validation |
|---------|-------------|------------|
| **Authentification** | Inscription, connexion, déconnexion fonctionnent correctement | Tests manuels + unitaires |
| **Catalogue** | Affichage, recherche, filtres et tri opérationnels | Tests manuels |
| **Réservation** | Création de réservation avec calcul de prix correct | Tests unitaires + manuels |
| **Paiement** | Upload de preuve et mise à jour du statut | Tests manuels |
| **Admin - Voitures** | CRUD complet avec upload d'images | Tests manuels |
| **Admin - Utilisateurs** | Modification de rôles et statuts | Tests manuels |
| **Admin - Réservations** | Validation de paiements et changement de statuts | Tests manuels |
| **Notifications** | Réception en temps réel | Tests manuels |
| **Multilingue** | Changement de langue et RTL pour l'arabe | Tests manuels |

### 8.2 Critères non fonctionnels

| Critère | Métrique | Validation |
|---------|----------|------------|
| **Performance** | Chargement initial < 3s | Lighthouse, WebPageTest |
| **Responsive** | Affichage correct sur mobile/tablette/desktop | Tests manuels multi-devices |
| **Sécurité** | RLS actif, JWT valide, pas de failles XSS/CSRF | Audit de sécurité |
| **Accessibilité** | Score Lighthouse > 90 | Lighthouse audit |
| **Compatibilité** | Fonctionne sur Chrome, Firefox, Edge, Safari | Tests manuels |

### 8.3 Livrables

1. **Code source complet** (GitHub repository)
2. **Base de données** (migrations SQL + seed data)
3. **Documentation technique** (README, architecture, API)
4. **Guide d'installation** (étapes de déploiement)
5. **Rapport PFA** (50-55 pages)
6. **Présentation PowerPoint** (soutenance)

### 8.4 Planning de réception

- **Semaine 12** : Livraison finale du code et de la documentation
- **18 Mai 2026** : Soutenance devant le jury

---

## 9. CONCLUSION

Ce cahier des charges définit l'ensemble des spécifications fonctionnelles, techniques et organisationnelles du projet **Car Rental Morocco**. Il constitue le document de référence pour le développement, les tests et la validation de la plateforme.

Le respect de ces spécifications garantira la livraison d'une solution moderne, sécurisée et performante, répondant aux besoins des clients et des administrateurs dans le secteur de la location de voitures de luxe au Maroc.

---

**Document rédigé le :** 17 Mai 2026  
**Version :** 1.0  
**Statut :** Validé

