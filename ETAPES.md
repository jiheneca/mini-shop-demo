# 📋 GUIDE COMPLET - ÉTAPES DE DÉPLOIEMENT

Guide détaillé pour déployer le projet Mini Shop Demo

---

## ✅ ÉTAPE 1 : CLONER LE PROJET

```bash
# Télécharge le projet
git clone https://github.com/TON-USERNAME/mini-shop-demo.git

# Entre dans le dossier
cd mini-shop-demo
```

**📸 CAPTURE :** Terminal avec ces commandes

---

## ✅ ÉTAPE 2 : INSTALLER LES DÉPENDANCES

```bash
npm install
```

**Résultat attendu :**
```
added 234 packages, and audited 235 packages in 15s
```

**📸 CAPTURE :** Terminal montrant l'installation

---

## ✅ ÉTAPE 3 : CRÉER UNE BASE DE DONNÉES SUR NEON

### 3.1 - Aller sur Neon

1. Ouvre ton navigateur
2. Va sur **https://neon.tech**
3. Clique sur **"Sign up"**
4. Choisis **"Continue with GitHub"**
5. Autorise Neon

**📸 CAPTURE :** Page d'accueil Neon

### 3.2 - Créer un projet

1. Clique sur **"Create a project"**
2. Remplis :
   - **Project name :** `mini-shop-demo`
   - **PostgreSQL version :** `16`
   - **Region :** Europe (Frankfurt) ou proche de toi
3. Clique sur **"Create project"**
4. ⏱️ Attendre 30 secondes...

**📸 CAPTURE :** Dashboard Neon avec le projet créé

### 3.3 - Copier la Connection String

1. Sur la page du projet, tu vois "Connection Details"
2. Copie la **"Connection string"**

Elle ressemble à :
```
postgresql://username:password@ep-cool-name-123.us-east-1.aws.neon.tech/neondb?sslmode=require
```

**⚠️ IMPORTANT : Ne la partage JAMAIS publiquement !**

**📸 CAPTURE :** Connection string visible (tu peux flouter le mot de passe)

---

## ✅ ÉTAPE 4 : CONFIGURER .ENV

```bash
# Copier l'exemple
cp .env.example .env

# Ouvrir avec ton éditeur
code .env
# ou
nano .env
```

**Contenu du .env :**
```bash
DATABASE_URL="postgresql://username:password@ep-xxx.us-east-1.aws.neon.tech/neondb?sslmode=require"
```

**🔴 Remplace par TA vraie connection string de Neon !**

**📸 CAPTURE :** Fichier .env dans VS Code (flou le mot de passe)

---

## ✅ ÉTAPE 5 : CRÉER LA BASE DE DONNÉES

```bash
# Générer le client Prisma
npx prisma generate

# Appliquer la migration (créer la table Product)
npx prisma migrate dev --name init
```

**Résultat attendu :**
```
✔ Generated Prisma Client
Your database is now in sync with your schema.
✔ Generated Prisma Client
```

**📸 CAPTURE :** Terminal avec la migration réussie

---

## ✅ ÉTAPE 6 : INSÉRER DES DONNÉES DE TEST

```bash
npx prisma db seed
```

**Résultat attendu :**
```
✅ Seed terminé : 5 produits créés
```

**📸 CAPTURE :** Terminal avec le seed réussi

### Vérifier avec Prisma Studio

```bash
npx prisma studio
```

Ouvre automatiquement **http://localhost:5555**

**Tu dois voir :**
- Table "Product" avec 5 lignes
- Laptop Dell, Souris Logitech, etc.

**📸 CAPTURE :** Prisma Studio avec les 5 produits

---

## ✅ ÉTAPE 7 : LANCER EN LOCAL

```bash
npm run dev
```

**Résultat attendu :**
```
▲ Next.js 14.2.0
- Local:        http://localhost:3000
✓ Ready in 2.3s
```

**Ouvre ton navigateur :** http://localhost:3000

**Tu dois voir :**
- Header violet avec "Mini Shop Demo"
- Info box bleue avec les technologies
- 5 produits affichés en grille
- Prix, description, statut en stock

**📸 CAPTURES :**
1. Terminal montrant "Ready"
2. Navigateur avec le site local

---

## ✅ ÉTAPE 8 : TESTER L'API

### Dans un nouveau terminal

```bash
# Tester GET /api/products
curl http://localhost:3000/api/products
```

**Résultat attendu (JSON) :**
```json
{
  "success": true,
  "count": 5,
  "products": [
    {
      "id": "clx...",
      "name": "Laptop Dell XPS 15",
      "price": 2499.99,
      ...
    }
  ]
}
```

**📸 CAPTURE :** Terminal avec la réponse JSON

### Tester dans le navigateur

Ouvre : **http://localhost:3000/api/products**

**📸 CAPTURE :** Navigateur montrant le JSON

---

## ✅ ÉTAPE 9 : CRÉER UN REPO GITHUB

### 9.1 - Sur GitHub

1. Va sur **github.com**
2. Clique sur **"+"** → **"New repository"**
3. Remplis :
   - **Repository name :** `mini-shop-demo`
   - **Description :** "Demo Séance 5 - Serverless + CI/CD"
   - **Visibility :** Public ou Private
   - **⚠️ NE PAS cocher** "Initialize with README"
4. Clique sur **"Create repository"**

**📸 CAPTURE :** Page du repo vide avec les commandes

### 9.2 - Connecter Git local

```bash
# Initialiser Git
git init

# Ajouter tous les fichiers
git add .

# Premier commit
git commit -m "Initial commit - Mini Shop Demo"

# Ajouter l'origine (remplace TON-USERNAME)
git remote add origin https://github.com/TON-USERNAME/mini-shop-demo.git

# Pousser sur GitHub
git branch -M main
git push -u origin main
```

**📸 CAPTURES :**
1. Terminal avec `git push`
2. GitHub repo avec tous les fichiers

---

## ✅ ÉTAPE 10 : VÉRIFIER GITHUB ACTIONS

1. Sur GitHub, va dans ton repo
2. Clique sur l'onglet **"Actions"**
3. Tu dois voir un workflow en cours ou terminé

**Si ça échoue (normal pour l'instant) :**
- C'est normal ! Il n'a pas encore DATABASE_URL
- On va le configurer sur Vercel

**📸 CAPTURE :** GitHub Actions (peut être rouge, c'est OK)

---

## ✅ ÉTAPE 11 : DÉPLOYER SUR VERCEL

### 11.1 - Créer un compte Vercel

1. Va sur **https://vercel.com**
2. Clique sur **"Sign Up"**
3. Choisis **"Continue with GitHub"**
4. Autorise Vercel

**📸 CAPTURE :** Dashboard Vercel

### 11.2 - Importer le projet

1. Clique sur **"Add New"** → **"Project"**
2. Dans la liste, trouve **"mini-shop-demo"**
3. Clique sur **"Import"**

**📸 CAPTURE :** Liste des repos avec mini-shop-demo

### 11.3 - Configurer les variables

**⚠️ AVANT de cliquer "Deploy" :**

1. Clique sur **"Environment Variables"**
2. Ajoute :
   - **Key :** `DATABASE_URL`
   - **Value :** Ta connection string Neon (copie depuis .env)
   - **Environments :** ✓ Production, ✓ Preview, ✓ Development
3. Clique sur **"Add"**

**📸 CAPTURE :** Variables d'environnement ajoutées

### 11.4 - Déployer

1. Clique sur **"Deploy"**
2. ⏱️ Attendre 2-3 minutes...

**Tu verras :**
- Building...
- Running Build Command...
- Deploying...
- ✅ Success!

**📸 CAPTURES :**
1. Build en cours
2. Build terminé avec succès
3. Bouton "Visit" visible

---

## ✅ ÉTAPE 12 : TESTER EN PRODUCTION

### 12.1 - Ouvrir le site

1. Clique sur **"Visit"** ou sur l'URL
2. URL ressemble à : `https://mini-shop-demo-abc123.vercel.app`

**Tu dois voir :**
- Le même site qu'en local
- Les 5 produits
- Tout fonctionne !

**📸 CAPTURES :**
1. Site en production (avec URL .vercel.app visible)
2. Page qui affiche les produits

### 12.2 - Tester l'API en production

```bash
# Remplace par ton URL Vercel
curl https://mini-shop-demo-abc123.vercel.app/api/products
```

**📸 CAPTURE :** Terminal avec la réponse JSON de la prod

### 12.3 - Tester dans le navigateur

Ouvre : `https://ton-url.vercel.app/api/products`

**📸 CAPTURE :** API en production qui répond

---

## ✅ ÉTAPE 13 : MODIFIER ET REDÉPLOYER

### 13.1 - Modifier le code

```bash
# Ouvre app/page.js
code app/page.js
```

Ligne 26, change :
```javascript
// AVANT
🛍️ Mini Shop Demo

// APRÈS
🛍️ Mini Shop Demo v2.0
```

### 13.2 - Commiter et pousser

```bash
git add app/page.js
git commit -m "Update: version 2.0"
git push
```

**📸 CAPTURE :** Terminal avec `git push`

### 13.3 - Voir le déploiement automatique

1. Va sur GitHub → Actions
2. Tu verras un nouveau workflow en cours
3. Va sur Vercel → Deployments
4. Tu verras un nouveau build en cours

**⏱️ Attendre 2-3 minutes...**

**📸 CAPTURES :**
1. GitHub Actions en cours
2. Vercel nouveau déploiement
3. Site mis à jour avec "v2.0"

---

## ✅ ÉTAPE 14 : VÉRIFIER TOUT FONCTIONNE

### Checklist Finale

- [ ] ✅ Site local fonctionne (localhost:3000)
- [ ] ✅ Base de données Neon créée
- [ ] ✅ 5 produits visibles
- [ ] ✅ API locale répond
- [ ] ✅ Code sur GitHub
- [ ] ✅ GitHub Actions s'exécute
- [ ] ✅ Site déployé sur Vercel
- [ ] ✅ API production répond
- [ ] ✅ Variables d'environnement configurées
- [ ] ✅ Redéploiement automatique fonctionne

---

## 📸 RÉCAPITULATIF DES CAPTURES

**Total : 20 captures minimum**

### Développement Local
1. Terminal : npm install
2. Neon Dashboard : Projet créé
3. Neon : Connection string
4. VS Code : Fichier .env
5. Terminal : Prisma migrate
6. Terminal : Prisma seed
7. Prisma Studio : 5 produits
8. Terminal : npm run dev
9. Navigateur : localhost:3000
10. Terminal : curl API locale

### Déploiement
11. Terminal : git push
12. GitHub : Code du repo
13. GitHub Actions : Build
14. Vercel : Variables d'environnement
15. Vercel : Build en cours
16. Vercel : Build terminé
17. Navigateur : Site production
18. Navigateur : API production

### Redéploiement
19. GitHub Actions : Nouveau build
20. Navigateur : Site v2.0

---

## 🎯 COMMANDES RÉSUMÉES

```bash
# Installation
npm install

# Base de données
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npx prisma studio

# Développement
npm run dev

# Git
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/TON-USERNAME/mini-shop-demo.git
git push -u origin main

# Test API
curl http://localhost:3000/api/products
curl https://ton-url.vercel.app/api/products
```

---

## 💡 POINTS CLÉS POUR LA PRÉSENTATION

### 1. Serverless
- Montre `app/api/products/route.js`
- Explique : "Cette route devient automatiquement une fonction serverless"
- Avantage : Scale automatiquement, pas de serveur à gérer

### 2. CI/CD
- Montre `.github/workflows/deploy.yml`
- Fais `git push` en direct
- Montre GitHub Actions qui démarre automatiquement

### 3. Database Production
- Montre Neon Dashboard
- Explique : "Base cloud, accessible partout, backups auto"
- Montre Prisma Studio avec les données

### 4. Variables .env
- Montre .env local (flou le mot de passe)
- Montre Vercel Dashboard avec les variables
- Explique : "Secrets protégés, jamais dans le code"

### 5. Déploiement Automatique
- `git push` → 2-3 minutes → Site en ligne
- Aucune intervention manuelle
- Preview par branche automatique

---

## ❓ QUESTIONS FRÉQUENTES

**Q : Le build échoue sur Vercel ?**
R : Vérifie que DATABASE_URL est bien ajoutée dans Environment Variables

**Q : Prisma Studio est vide ?**
R : Lance `npx prisma db seed`

**Q : L'API ne répond pas en local ?**
R : Vérifie que DATABASE_URL dans .env est correcte

**Q : GitHub Actions échoue ?**
R : Normal si DATABASE_URL n'est pas dans les secrets GitHub (pas grave)

**Q : Comment ajouter un produit ?**
R : POST sur /api/products ou ajoute dans seed.js

---

## 🎉 FÉLICITATIONS !

Tu as maintenant :
- ✅ Un projet Serverless fonctionnel
- ✅ Un pipeline CI/CD automatique
- ✅ Une base de données production
- ✅ Un déploiement automatisé

**Prêt pour la présentation ! 🚀**
