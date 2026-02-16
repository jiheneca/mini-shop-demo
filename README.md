# 🛍️ Mini Shop Demo - Séance 5

Projet de démonstration pour la Séance 5 : Déploiement & Production

## 🎯 Objectif

Démontrer les concepts de :
- ✅ Architecture Serverless (API Routes Next.js)
- ✅ CI/CD avec GitHub Actions
- ✅ Base de données production (Neon)
- ✅ Variables d'environnement sécurisées
- ✅ Déploiement automatique sur Vercel

## 🚀 Technologies

- **Next.js 14** (App Router)
- **Prisma ORM**
- **PostgreSQL** (Neon)
- **GitHub Actions**
- **Vercel**

## 📦 Installation Locale

### Étape 1 : Cloner le projet

```bash
git clone https://github.com/TON-USERNAME/mini-shop-demo.git
cd mini-shop-demo
```

### Étape 2 : Installer les dépendances

```bash
npm install
```

### Étape 3 : Configurer la base de données

1. Va sur [neon.tech](https://neon.tech)
2. Crée un compte (gratuit)
3. Crée un nouveau projet "mini-shop-demo"
4. Copie la "Connection string"

### Étape 4 : Créer le fichier .env

```bash
cp .env.example .env
```

Édite `.env` et remplace par ta vraie connection string :

```
DATABASE_URL="postgresql://username:password@ep-xxx.us-east-1.aws.neon.tech/neondb?sslmode=require"
```

### Étape 5 : Créer la base de données

```bash
# Appliquer les migrations
npx prisma migrate dev --name init

# Insérer des données de test
npx prisma db seed
```

### Étape 6 : Lancer le serveur de dev

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000)

## 🔗 API Routes

### GET /api/products

Liste tous les produits

```bash
curl http://localhost:3000/api/products
```

### POST /api/products

Créer un nouveau produit

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Nouveau produit",
    "price": 99.99,
    "description": "Description",
    "inStock": true
  }'
```

## 🚀 Déploiement sur Vercel

### Méthode 1 : Via l'interface web

1. Va sur [vercel.com](https://vercel.com)
2. Import ton repo GitHub
3. Ajoute la variable `DATABASE_URL` dans Environment Variables
4. Deploy

### Méthode 2 : Via CLI

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel --prod
```

## 📊 Voir les données

Ouvre Prisma Studio pour voir les données :

```bash
npx prisma studio
```

## 🔄 Workflow CI/CD

À chaque `git push main` :
1. GitHub Actions démarre automatiquement
2. Installe les dépendances
3. Génère Prisma Client
4. Build l'application
5. Vercel déploie automatiquement

## 📸 Captures d'écran pour la présentation

1. Neon Dashboard avec la DB
2. VS Code avec le code
3. Terminal : `npm run dev`
4. localhost:3000 avec les produits
5. Terminal : `git push`
6. GitHub Actions en cours
7. Vercel Dashboard
8. Site en production

## 🎓 Concepts Démontrés

### 1. Serverless
- `app/api/products/route.js` est une fonction serverless
- S'exécute uniquement à la demande
- Scale automatiquement

### 2. CI/CD
- `.github/workflows/deploy.yml` définit le pipeline
- Tests et build automatiques
- Déploiement automatique

### 3. Database Production
- Neon = PostgreSQL serverless cloud
- Accessible partout
- Backups automatiques

### 4. Variables d'Environnement
- `.env` en local (gitignored)
- Variables sur Vercel Dashboard
- Sécurisées et chiffrées

### 5. Migrations
- `npx prisma migrate dev` en développement
- `npx prisma migrate deploy` en production (dans le build)

## 📝 Structure du Projet

```
mini-shop-demo/
├── .github/workflows/
│   └── deploy.yml          # CI/CD GitHub Actions
├── app/
│   ├── api/products/
│   │   └── route.js        # API Serverless
│   ├── layout.js           # Layout principal
│   └── page.js             # Page d'accueil
├── lib/
│   └── prisma.js           # Client Prisma singleton
├── prisma/
│   ├── schema.prisma       # Schéma DB
│   └── seed.js             # Données de test
├── .env.example            # Exemple variables
├── .gitignore              # Fichiers ignorés
├── next.config.js          # Config Next.js
├── package.json            # Dépendances
└── README.md               # Ce fichier
```

## ✅ Checklist Présentation

- [ ] Montrer le code source
- [ ] Expliquer l'architecture serverless
- [ ] Montrer Neon Dashboard
- [ ] Lancer en local
- [ ] Tester l'API
- [ ] Faire un `git push`
- [ ] Montrer GitHub Actions
- [ ] Montrer le déploiement Vercel
- [ ] Tester le site en production

## 🎯 Questions Fréquentes

**Q: Pourquoi Neon au lieu de PostgreSQL local ?**
A: Neon est serverless, scalable, avec backups auto. Parfait pour la production.

**Q: Comment fonctionne le CI/CD ?**
A: À chaque push, GitHub Actions teste et build. Si OK, Vercel déploie automatiquement.

**Q: Où sont stockées les variables sensibles ?**
A: En local dans `.env` (gitignored). En production dans Vercel Dashboard.

**Q: Comment appliquer une nouvelle migration ?**
A: `npx prisma migrate dev --name nom_migration` puis `git push`.

## 👨‍🏫 Auteur

Master 1 SWM - Framework Frontend II  
Séance 5 : Déploiement & Production  
Année 2025-2026 - ISITCOM

## 📚 Ressources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Neon Documentation](https://neon.tech/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
