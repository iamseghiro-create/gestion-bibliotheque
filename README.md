# TP Noté — Gestion de bibliothèque

**Étudiant :** SEGHIRO MOHAMED  
**Établissement :** Suptechnology  
**Module :** Intégration Spring Boot & Angular — 4ème Année MIAGE  
**Enseignant :** Tarik Haddane  

Application full-stack de gestion de bibliothèque : API REST Spring Boot + interface Angular Material.

## Structure du projet

```
gestion-bibliotheque/
├── backend/          # Spring Boot (API REST + JPA + MySQL)
├── frontend/         # Angular 19 + Angular Material
├── database/         # Export SQL de la base
└── README.md
```

## Prérequis

- Java 21+ (testé avec JDK 25)
- Node.js 18+ / npm
- MySQL 8+ (ou 9)

## 1. Base de données MySQL

Créer la base :

```sql
CREATE DATABASE bibliotheque CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Par défaut, le backend se connecte à :

- URL : `jdbc:mysql://127.0.0.1:3307/bibliotheque`
- Utilisateur : `root`
- Mot de passe : *(vide)*

> Si votre MySQL tourne sur le port **3306**, modifiez `backend/src/main/resources/application.properties`.

Script utilitaire pour démarrer une instance MySQL locale (port 3307) :

```bash
./scripts/start-mysql.sh
```

## 2. Lancer le backend (Spring Boot)

```bash
cd backend
./mvnw spring-boot:run
```

API disponible sur : [http://localhost:8080](http://localhost:8080)

### Endpoints principaux

| Méthode | URL | Description |
|--------|-----|-------------|
| GET | `/api/books` | Liste des livres |
| GET | `/api/books/available` | Livres disponibles |
| GET | `/api/books/{id}` | Détail d'un livre |
| POST | `/api/books` | Ajouter un livre |
| PUT | `/api/books/{id}` | Modifier un livre |
| DELETE | `/api/books/{id}` | Supprimer un livre |
| GET | `/api/books/search?author=X` | Recherche par auteur |

Bonus : `/api/categories`, `/api/loans`

## 3. Lancer le frontend (Angular)

```bash
cd frontend
npm install
npm start
```

Interface : [http://localhost:4200](http://localhost:4200)

## 4. Tests

```bash
cd backend
./mvnw test
```

## Export de la base

Un export est fourni dans `database/bibliotheque.sql`.  
Pour réimporter :

```bash
mysql -uroot bibliotheque < database/bibliotheque.sql
```

## Fonctionnalités réalisées

### Partie 1 — Backend
- Projet Spring Boot avec Web, Data JPA, Lombok, MySQL Driver
- Entité `Book` conforme au sujet
- `BookRepository` avec `findByAvailable` et `findByAuthorContainingIgnoreCase`
- Contrôleur REST complet
- CORS configuré pour Angular (`localhost:4200`)
- Gestion centralisée des erreurs

### Partie 2 — Frontend
- Application Angular + Angular Material
- `HttpClient` + `BookService` (toutes les méthodes demandées)
- Composants : liste (pagination), formulaire add/edit, détail
- Routing + états de chargement / erreurs

### Bonus
- Catégories de livres
- Système d'emprunt / retour
- Tests unitaires / intégration
- UI animée (transitions, listes, navigation)

## Difficultés rencontrées

1. **CORS** — sans configuration côté Spring Boot, Angular était bloqué par le navigateur. Résolu via `CorsConfig`.
2. **Ordre des routes** — `/api/books/search` devait être déclaré avant `/api/books/{id}` pour éviter que `search` soit pris pour un id.
3. **MySQL local** — permissions sur le datadir Homebrew : utilisation d'une instance dédiée sur le port 3307 pour le développement.
4. **Lombok + JDK récent** — activation explicite de l'annotation processor dans le `pom.xml`.

## Auteur

**SEGHIRO MOHAMED** — 4ème Année MIAGE · Suptechnology
