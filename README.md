# TellServ Tech Blog

Blog technique pour documenter mes recherches et réflexions sur des défis techniques.

## Installation

```bash
npm install
```

## Développement local

```bash
npm start
```

Cette commande démarre un serveur de développement local et ouvre une fenêtre de navigateur. La plupart des modifications sont reflétées en direct sans avoir à redémarrer le serveur.

## Build

```bash
npm run build
```

Cette commande génère le contenu statique dans le répertoire `build` et peut être servie avec n'importe quel hébergeur de contenu statique.

## Déploiement

GitHub (miroir du dépôt Forgejo) construit le site, le teste (`npm test`, à lancer après `npm run build`) puis le publie sur Cloudflare Pages :

- `staging` : aperçu, [staging.blog-tech-d2f.pages.dev](https://staging.blog-tech-d2f.pages.dev)
- `main` : production

**Écrire un article** : pousser sur `staging`, relire l'aperçu, puis fusionner `staging` dans `main` depuis Forgejo.

**Mises à jour** : Renovate les propose sur `staging` 3 jours après leur sortie et fusionne seul les mineures et correctifs. Si l'aperçu est vert et que `staging` ne contient que des commits de Renovate, elles passent seules en production ; sinon elles attendent la fusion manuelle. Les majeures sont toujours à fusionner à la main.

## Liens

- Site web : [https://docs.tellserv.fr](https://docs.tellserv.fr)
- Forgejo : [https://forgejo.tellserv.fr](https://forgejo.tellserv.fr)
- GitHub : [https://github.com/Tellsanguis/blog_tech](https://github.com/Tellsanguis/blog_tech)
