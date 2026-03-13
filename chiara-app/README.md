# 🎒 Contrat Scolaire de Chiara

Application PWA pour suivre les notes et gains scolaires de Chiara.

---

## 🚀 Déploiement sur Vercel (5 minutes)

### Étape 1 — Créer un compte GitHub (gratuit)
1. Va sur [github.com](https://github.com) → **Sign up**
2. Crée ton compte

### Étape 2 — Mettre le projet sur GitHub
1. Sur GitHub, clique **New repository** (bouton vert en haut à droite)
2. Nomme-le `chiara-contrat` → **Create repository**
3. Sur ta page du repo, clique **uploading an existing file**
4. Glisse-dépose **tous les fichiers** de ce dossier (en respectant l'arborescence)
5. Clique **Commit changes**

### Étape 3 — Déployer sur Vercel (gratuit)
1. Va sur [vercel.com](https://vercel.com) → **Sign up with GitHub**
2. Clique **Add New Project**
3. Importe ton repo `chiara-contrat`
4. Vercel détecte automatiquement Vite → clique **Deploy**
5. En 2 minutes, ton app est en ligne ! Tu reçois une URL du type :
   `https://chiara-contrat.vercel.app`

---

## 📱 Installer sur iPhone

1. Ouvre **Safari** sur l'iPhone (obligatoire, pas Chrome)
2. Va sur l'URL de ton app Vercel
3. Appuie sur l'icône **Partager** (carré avec flèche vers le haut)
4. Fais défiler et appuie sur **« Sur l'écran d'accueil »**
5. Appuie sur **Ajouter**

L'app apparaît sur l'écran d'accueil comme une vraie application, en plein écran, sans barre Safari. Les données sont sauvegardées automatiquement sur le téléphone.

---

## 💻 Tester en local (optionnel)

Si tu as Node.js installé :
```bash
npm install
npm run dev
```
Puis ouvre `http://localhost:5173`

---

## 📁 Structure du projet

```
chiara-app/
├── public/
│   ├── icon-192.png      # Icône app
│   └── icon-512.png      # Icône app (grande)
├── src/
│   ├── App.jsx           # L'application
│   └── main.jsx          # Point d'entrée
├── index.html
├── vite.config.js        # Config PWA
└── package.json
```
