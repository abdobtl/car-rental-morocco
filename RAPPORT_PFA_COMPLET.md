# RAPPORT DE PROJET DE FIN D'ANNÉE

## Plateforme de Location de Voitures au Maroc
### Car Rental Morocco

---

**Réalisé par :**  
BOUTLANE Abderrahmane  
ELKHATTABI Haytam

**Encadré par :**  
Prof. EDDAIF Meriem

**École :**  
EMSI — École Marocaine des Sciences de l'Ingénieur  
Filière : Ingénierie Informatique et Réseaux

**Année universitaire :** 2025-2026  
**Date de soutenance :** 18 Mai 2026

---


## ÉLÉMENTS PRÉLIMINAIRES

### Dédicaces

*À nos parents, pour leur soutien inconditionnel et leurs sacrifices.*  
*À nos enseignants, pour leur guidance et leur expertise.*  
*À tous ceux qui ont cru en notre projet.*

---

### Remerciements

Nous tenons à exprimer notre profonde gratitude à toutes les personnes qui ont contribué, de près ou de loin, à la réalisation de ce projet de fin d'année.

Nos remerciements s'adressent en premier lieu à notre encadrante, **Professeur EDDAIF Meriem**, pour son accompagnement, ses conseils avisés et sa disponibilité tout au long de ce projet. Son expertise et ses orientations nous ont permis de mener à bien ce travail dans les meilleures conditions.

Nous remercions également l'ensemble du corps professoral de l'**EMSI** pour la qualité de la formation dispensée durant notre cursus, qui nous a permis d'acquérir les compétences techniques et méthodologiques nécessaires à la réalisation de ce projet.

Nos remerciements vont aussi à nos familles pour leur soutien moral et matériel, ainsi qu'à nos camarades de promotion pour les échanges enrichissants et l'entraide dont nous avons bénéficié.

Enfin, nous remercions tous ceux qui ont accepté de tester notre plateforme et qui nous ont fait part de leurs retours constructifs, contribuant ainsi à l'amélioration continue de notre solution.

---

### Résumé

Le secteur de la location de voitures au Maroc connaît une transformation digitale progressive, mais souffre encore d'un manque de plateformes modernes, sécurisées et accessibles. Ce projet présente **Car Rental Morocco**, une plateforme web complète de location de véhicules développée avec des technologies de pointe.

L'application permet aux clients de consulter un catalogue de voitures, d'effectuer des réservations en ligne avec sélection de dates, et de procéder au paiement via virement bancaire avec upload de preuve. Les administrateurs disposent d'un tableau de bord complet pour gérer le parc automobile, les utilisateurs, les réservations et valider les paiements.

La solution repose sur une architecture moderne : **React 19** avec **TypeScript** pour le frontend, **Supabase** (PostgreSQL + Auth + Storage + Realtime) pour le backend, **TailwindCSS** pour le design, et **TanStack Query** pour la gestion d'état. La sécurité est assurée par **Row-Level Security (RLS)** au niveau de la base de données, garantissant l'isolation des données par utilisateur.

Le projet intègre également des fonctionnalités avancées : support multilingue (français, anglais, arabe avec RTL), notifications en temps réel via WebSocket, chatbot IA pour recommandations, et interface 3D pour la présentation des véhicules. Le design adopte un thème luxury avec palette navy et gold, offrant une expérience utilisateur premium.

Les tests réalisés confirment la fiabilité, la performance et la sécurité de la plateforme. Ce projet démontre la faisabilité d'une solution complète de location de voitures adaptée au marché marocain, avec des perspectives d'évolution vers l'intégration de paiements en ligne (Stripe, CMI Maroc), le développement d'une application mobile, et l'expansion vers d'autres pays d'Afrique du Nord.

**Mots-clés :** Location de voitures, Plateforme web, React, TypeScript, Supabase, PostgreSQL, RLS, Temps réel, Multilingue, Maroc

---

### Abstract

The car rental sector in Morocco is undergoing a gradual digital transformation, but still suffers from a lack of modern, secure and accessible platforms. This project presents **Car Rental Morocco**, a comprehensive web-based vehicle rental platform developed with cutting-edge technologies.

The application allows customers to browse a car catalog, make online reservations with date selection, and proceed with payment via bank transfer with proof upload. Administrators have a complete dashboard to manage the vehicle fleet, users, reservations and validate payments.

The solution is based on a modern architecture: **React 19** with **TypeScript** for the frontend, **Supabase** (PostgreSQL + Auth + Storage + Realtime) for the backend, **TailwindCSS** for design, and **TanStack Query** for state management. Security is ensured by **Row-Level Security (RLS)** at the database level, guaranteeing data isolation per user.

The project also integrates advanced features: multilingual support (French, English, Arabic with RTL), real-time notifications via WebSocket, AI chatbot for recommendations, and 3D interface for vehicle presentation. The design adopts a luxury theme with navy and gold palette, offering a premium user experience.

Tests conducted confirm the reliability, performance and security of the platform. This project demonstrates the feasibility of a complete car rental solution adapted to the Moroccan market, with prospects for evolution towards integration of online payments (Stripe, CMI Morocco), development of a mobile application, and expansion to other North African countries.

**Keywords:** Car rental, Web platform, React, TypeScript, Supabase, PostgreSQL, RLS, Real-time, Multilingual, Morocco

---

### Liste des Abréviations et Acronymes

| Acronyme | Signification |
|----------|---------------|
| **API** | Application Programming Interface — Interface de programmation d'application |
| **BDD** | Base de Données |
| **CRUD** | Create, Read, Update, Delete — Créer, Lire, Mettre à jour, Supprimer |
| **IA** | Intelligence Artificielle |
| **JWT** | JSON Web Token — Jeton d'authentification JSON |
| **MAD** | Dirham Marocain (devise) |
| **MCD** | Modèle Conceptuel de Données |
| **PFA** | Projet de Fin d'Année |
| **PostgreSQL** | Système de gestion de base de données relationnelle open-source |
| **RBAC** | Role-Based Access Control — Contrôle d'accès basé sur les rôles |
| **RIB** | Relevé d'Identité Bancaire |
| **RLS** | Row-Level Security — Sécurité au niveau des lignes |
| **RTL** | Right-to-Left — Direction de texte de droite à gauche (arabe) |
| **SGBD** | Système de Gestion de Base de Données |
| **SPA** | Single Page Application — Application web monopage |
| **SQL** | Structured Query Language — Langage de requête structuré |
| **TypeScript** | Langage de programmation typé basé sur JavaScript |
| **UML** | Unified Modeling Language — Langage de modélisation unifié |
| **UUID** | Universally Unique Identifier — Identifiant unique universel |
| **WebSocket** | Protocole de communication bidirectionnelle en temps réel |

---

### Liste des Figures

| Figure | Titre | Page |
|--------|-------|------|
| **Figure 1** | Architecture globale du système | 28 |
| **Figure 2** | Diagramme de Gantt — Planification du projet | 22 |
| **Figure 3** | Modèle Conceptuel de Données (MCD) | 26 |
| **Figure 4** | Diagramme des cas d'utilisation | 30 |
| **Figure 5** | Diagramme de séquence — Inscription et Connexion | 32 |
| **Figure 6** | Diagramme de séquence — Réservation et Paiement | 33 |
| **Figure 7** | Diagramme de classes | 35 |
| **Figure 8** | Interface — Page d'accueil (catalogue de voitures) | 40 |
| **Figure 9** | Interface — Page de connexion | 41 |
| **Figure 10** | Interface — Détail d'une voiture | 42 |
| **Figure 11** | Interface — Formulaire de réservation | 43 |
| **Figure 12** | Interface — Page de paiement | 44 |
| **Figure 13** | Interface — Tableau de bord client | 45 |
| **Figure 14** | Interface — Tableau de bord administrateur | 46 |
| **Figure 15** | Interface — Gestion des voitures (admin) | 47 |
| **Figure 16** | Interface — Gestion des utilisateurs (admin) | 48 |
| **Figure 17** | Interface — Gestion des réservations (admin) | 49 |
| **Figure 18** | Interface — Mode arabe (RTL) | 50 |

---

### Liste des Tableaux

| Tableau | Titre | Page |
|---------|-------|------|
| **Tableau 1** | Identification des acteurs du système | 24 |
| **Tableau 2** | Associations entre entités | 25 |
| **Tableau 3** | Tableau des cas d'utilisation | 29 |
| **Tableau 4** | Structure de la table `profiles` | 27 |
| **Tableau 5** | Structure de la table `cars` | 27 |
| **Tableau 6** | Structure de la table `reservations` | 28 |
| **Tableau 7** | Structure de la table `notifications` | 28 |
| **Tableau 8** | Besoins non fonctionnels | 26 |
| **Tableau 9** | Outils et technologies utilisés | 37 |

---

### Sommaire

**ÉLÉMENTS PRÉLIMINAIRES**
- Dédicaces .................................................. 2
- Remerciements ............................................ 3
- Résumé ................................................... 4
- Abstract ................................................. 5
- Liste des abréviations et acronymes ..................... 6
- Liste des figures ........................................ 7
- Liste des tableaux ....................................... 8
- Sommaire ................................................. 9

**INTRODUCTION GÉNÉRALE** .................................. 11

**CHAPITRE 1 : PRÉSENTATION DE L'ÉCOLE ET DU CONTEXTE** .... 13
1. Historique de l'EMSI .................................... 14
2. Secteur d'activité ...................................... 14
3. Organigramme ............................................ 15
4. Missions de l'EMSI ...................................... 15

**CHAPITRE 2 : PRÉSENTATION DU PROJET** .................... 17
1. Introduction ............................................ 18
2. Objectifs du projet ..................................... 18
3. Analyse des solutions existantes ........................ 19
4. Limites des solutions existantes ........................ 21
5. Solution proposée ....................................... 21
6. Planification du projet ................................. 22
7. Conclusion .............................................. 23

**CHAPITRE 3 : ANALYSE ET CONCEPTION** ..................... 24
1. Introduction ............................................ 25
2. Identification des acteurs .............................. 25
3. Associations entre entités .............................. 25
4. Besoins fonctionnels .................................... 26
5. Besoins non fonctionnels ................................ 26
6. Modèle Conceptuel de Données (MCD) ...................... 26
7. Structure de la base de données ......................... 27
8. Tableau des cas d'utilisation ........................... 29
9. Diagrammes UML .......................................... 30
10. Conclusion ............................................. 36

**CHAPITRE 4 : RÉALISATION ET DÉVELOPPEMENT** .............. 37
1. Introduction ............................................ 38
2. Outils utilisés ......................................... 38
3. Difficultés rencontrées et solutions .................... 39
4. Interface finale ........................................ 40
5. Conclusion .............................................. 51

**CONCLUSION GÉNÉRALE ET PERSPECTIVES** .................... 52

**RÉFÉRENCES BIBLIOGRAPHIQUES** ............................ 54

**ANNEXES** ................................................ 56
- Annexe A : Cahier des charges ............................ 57
- Annexe B : Captures d'écran complémentaires .............. 60
- Annexe C : Extraits de code pertinents ................... 62

---


## INTRODUCTION GÉNÉRALE

Le secteur automobile marocain connaît une croissance soutenue depuis plusieurs années, portée par le développement des infrastructures touristiques, l'expansion du tissu économique et l'augmentation de la mobilité professionnelle. Dans ce contexte, la location de voitures s'impose comme un service essentiel, répondant aux besoins des touristes, des professionnels en déplacement et des particuliers recherchant une solution de mobilité temporaire.

Cependant, malgré l'importance de ce marché, le secteur de la location de véhicules au Maroc demeure largement dominé par des processus traditionnels : réservations téléphoniques, déplacements physiques en agence, gestion manuelle des contrats et paiements en espèces ou par chèque. Cette approche présente plusieurs inconvénients majeurs : perte de temps pour les clients, risques d'erreurs dans la gestion des réservations, difficulté de comparaison des offres, et absence de traçabilité numérique des transactions.

### Problématique

Face à la digitalisation croissante des services et aux attentes des consommateurs modernes, le secteur de la location de voitures au Maroc accuse un retard significatif. Les plateformes existantes, lorsqu'elles existent, souffrent de plusieurs limitations : interfaces vieillissantes, absence de support multilingue, systèmes de paiement peu sécurisés, manque de transparence sur la disponibilité en temps réel, et outils de gestion inadaptés pour les administrateurs.

Cette situation soulève plusieurs questions : **Comment moderniser l'expérience de location de voitures au Maroc ? Comment garantir la sécurité des transactions et des données personnelles ? Comment offrir une interface accessible aux utilisateurs arabophones, francophones et anglophones ? Comment fournir aux gestionnaires d'agences des outils performants pour optimiser leur activité ?**

### Objectifs du projet

Ce projet vise à concevoir et développer **Car Rental Morocco**, une plateforme web moderne et complète de location de voitures, répondant aux besoins des clients et des administrateurs. Les objectifs spécifiques sont les suivants :

**Pour les clients :**
- Consulter un catalogue de véhicules avec filtres avancés (prix, catégorie, disponibilité)
- Effectuer des réservations en ligne avec sélection de dates et calcul automatique du prix
- Procéder au paiement via virement bancaire avec upload de preuve
- Suivre l'état de leurs réservations en temps réel
- Bénéficier d'une interface multilingue (français, anglais, arabe)

**Pour les administrateurs :**
- Gérer le parc automobile (ajout, modification, suppression de véhicules)
- Superviser les utilisateurs (gestion des rôles et statuts)
- Valider les réservations et les paiements
- Accéder à des statistiques détaillées (revenus, taux d'occupation, performances)
- Recevoir des notifications en temps réel sur les nouvelles réservations

**Objectifs techniques :**
- Développer une architecture moderne et scalable
- Garantir la sécurité des données par Row-Level Security (RLS)
- Assurer des performances optimales avec mise en cache intelligente
- Implémenter des mises à jour en temps réel via WebSocket
- Adopter un design responsive et accessible

### Stack technique

Le projet repose sur une stack technologique moderne et éprouvée :

- **Frontend** : React 19 avec TypeScript pour un code robuste et maintenable
- **Styling** : TailwindCSS pour un design moderne et responsive
- **Backend** : Supabase (PostgreSQL + Auth + Storage + Realtime)
- **Gestion d'état** : TanStack Query pour la synchronisation serveur-client
- **Routing** : React Router v6 pour la navigation
- **Internationalisation** : react-i18next pour le support multilingue
- **Build tool** : Vite pour des temps de compilation ultra-rapides

Cette stack garantit une expérience développeur optimale, des performances élevées et une maintenabilité à long terme.

### Plan du rapport

Ce rapport est structuré en quatre chapitres :

**Chapitre 1** présente l'École Marocaine des Sciences de l'Ingénieur (EMSI), son historique, son organisation et ses missions, afin de contextualiser le cadre académique dans lequel ce projet a été réalisé.

**Chapitre 2** expose la présentation détaillée du projet : objectifs, analyse des solutions existantes à travers l'étude de cinq articles scientifiques, identification des limites, proposition de solution et planification via un diagramme de Gantt.

**Chapitre 3** détaille l'analyse et la conception du système : identification des acteurs, spécification des besoins fonctionnels et non fonctionnels, modélisation de la base de données avec le Modèle Conceptuel de Données (MCD), et conception UML (diagrammes de cas d'utilisation, de séquence et de classes).

**Chapitre 4** décrit la réalisation et le développement : présentation des outils utilisés, difficultés rencontrées et solutions apportées, et description détaillée des interfaces finales avec captures d'écran.

Enfin, une conclusion générale synthétise les résultats obtenus, les difficultés rencontrées et les perspectives d'évolution du projet.

---


## CHAPITRE 1 : PRÉSENTATION DE L'ÉCOLE ET DU CONTEXTE

### 1. Historique de l'EMSI

L'**École Marocaine des Sciences de l'Ingénieur (EMSI)** est un établissement d'enseignement supérieur privé fondé en **1986** à Casablanca. Pionnière dans le domaine de la formation en ingénierie au Maroc, l'EMSI s'est rapidement imposée comme une référence dans l'enseignement des sciences de l'ingénieur, de l'informatique et du management.

En **2019**, l'EMSI a rejoint le réseau **Honoris United Universities**, le premier réseau panafricain d'enseignement supérieur privé, regroupant des institutions de renom à travers le continent africain. Cette intégration a permis à l'EMSI de renforcer son rayonnement international, d'enrichir ses programmes pédagogiques et de développer des partenariats académiques et industriels de haut niveau.

Aujourd'hui, l'EMSI dispose de **quatre campus** répartis sur le territoire marocain :
- **Casablanca** (campus principal)
- **Rabat**
- **Marrakech**
- **Fès**

Ces implantations stratégiques permettent à l'école d'accueillir des étudiants de toutes les régions du Maroc et de contribuer au développement économique et technologique du pays.

### 2. Secteur d'activité

L'EMSI opère dans le secteur de l'**enseignement supérieur privé**, avec une spécialisation marquée dans les domaines suivants :

**Ingénierie informatique et réseaux** : Formation d'ingénieurs spécialisés en développement logiciel, cybersécurité, réseaux et télécommunications, intelligence artificielle et data science.

**Ingénierie industrielle** : Programmes axés sur la gestion de production, la logistique, la qualité et l'optimisation des processus industriels.

**Management et entrepreneuriat** : Formations en gestion d'entreprise, marketing digital, finance et création de startups, favorisant l'esprit entrepreneurial chez les étudiants.

**Recherche et innovation** : L'EMSI encourage la recherche appliquée à travers des laboratoires de recherche, des projets de fin d'études en partenariat avec des entreprises, et la participation à des conférences scientifiques nationales et internationales.

**Insertion professionnelle** : L'école entretient des relations étroites avec le tissu économique marocain et international, facilitant les stages, les projets industriels et le placement des diplômés dans des entreprises de renom.

### 3. Organigramme

L'organisation de l'EMSI repose sur une structure hiérarchique claire, garantissant une gestion efficace et une coordination optimale entre les différents services. Voici une description textuelle de l'organigramme :

**Direction Générale** : Assure la vision stratégique de l'école, la définition des orientations pédagogiques et le développement des partenariats institutionnels et industriels.

**Direction Pédagogique** : Supervise l'ensemble des programmes de formation, coordonne les départements académiques (Informatique, Génie Industriel, Management), et veille à la qualité de l'enseignement dispensé.

**Direction Administrative et Financière** : Gère les ressources humaines, les finances, les infrastructures et les services administratifs de l'école.

**Direction de la Recherche et de l'Innovation** : Pilote les activités de recherche, encadre les projets de fin d'études, et favorise l'innovation technologique et entrepreneuriale.

**Direction des Relations Entreprises** : Développe les partenariats avec les entreprises, organise les stages et les forums de recrutement, et accompagne les étudiants dans leur insertion professionnelle.

**Directions locales par campus** : Chaque campus (Casablanca, Rabat, Marrakech, Fès) dispose d'une direction locale assurant la gestion opérationnelle, la coordination avec la direction générale et l'animation de la vie étudiante.

### 4. Missions de l'EMSI

L'EMSI poursuit cinq missions principales :

**1. Formation d'excellence** : Offrir des programmes de formation de haut niveau, alignés sur les standards internationaux et les besoins du marché du travail, dans les domaines de l'ingénierie, de l'informatique et du management.

**2. Recherche appliquée** : Encourager la recherche scientifique et technologique en lien avec les problématiques industrielles et sociétales, à travers des laboratoires de recherche, des publications scientifiques et des projets innovants.

**3. Innovation et entrepreneuriat** : Stimuler l'esprit entrepreneurial chez les étudiants en proposant des incubateurs, des ateliers de création d'entreprise et un accompagnement personnalisé pour les porteurs de projets.

**4. Insertion professionnelle** : Faciliter l'intégration des diplômés dans le monde professionnel grâce à des stages en entreprise, des projets industriels, des forums de recrutement et un réseau d'anciens élèves actif.

**5. Rayonnement international** : Développer des partenariats académiques avec des universités étrangères, favoriser la mobilité étudiante et enseignante, et participer à des projets de coopération internationale dans le cadre du réseau Honoris United Universities.

Ces missions font de l'EMSI un acteur majeur de l'enseignement supérieur au Maroc, contribuant à la formation de cadres compétents et à l'innovation technologique au service du développement économique du pays.

---

