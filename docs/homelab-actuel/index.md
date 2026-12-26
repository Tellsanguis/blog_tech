---
sidebar_position: 1
tags: [homelab, proxmox, opentofu, ansible, gitops, sécurité]
last_update:
  date: 2026-12-26
---

# Mon homelab en 2026

Jusqu'en décembre 2026, presque tous mes services tournaient dans une seule VM, sur un réseau sans cloisonnement. Ils sont maintenant répartis dans des VMs séparées selon leur niveau de risque, et l'infrastructure est décrite dans Git.

## Vue d'ensemble

![Schéma : Internet arrive par Pangolin, passe par deux pare-feu OPNsense, puis atteint des VMs séparées ; les trois nœuds Proxmox sont sauvegardés sur un serveur séparé, puis hors site](/img/diagrams/homelab-2026.svg)

| Besoin | Solution |
|---|---|
| Virtualisation | 3 nœuds Proxmox VE en haute disponibilité |
| Stockage | LINSTOR DRBD pour les disques système, réplication ZFS de Proxmox pour les données volumineuses |
| Réseau | VLANs routés par deux OPNsense redondants, Wi-Fi sous OpenWrt |
| Création des VMs | OpenTofu |
| Configuration | Ansible |
| Conteneurs | Docker sans root et Podman |
| Secrets | SOPS et age pour construire l'infrastructure, OpenBao pour les applications |
| Identité | Pocket ID |
| Accès distant | Pangolin sur un VPS, bastion Warpgate pour l'administration |
| Supervision | VictoriaMetrics, VictoriaLogs et Grafana |
| Sauvegardes | Proxmox Backup Server à la maison, copie chiffrée hors site |

## Les principes

### Séparer selon le risque

Une application publiée sur Internet, le serveur d'identité et le coffre de secrets ne partagent ni la même VM ni le même réseau. Les pare-feu n'ouvrent que les flux nécessaires, et l'administration passe par mon poste ou par le bastion.

### Tout décrire dans Git

OpenTofu crée les VMs, Ansible les configure, et les services sont déployés depuis un dépôt. Les deux pare-feu ont été supprimés puis reconstruits de cette façon. La principale exception est la configuration des routeurs OpenWrt, faite en partie à la main.

### Vérifier avant de déployer

Un commit qui n'est pas signé n'est pas déployé. Avoir un accès en écriture à la forge Git ne suffit donc pas pour exécuter du code sur les serveurs.

### Automatiser les mises à jour, avec un retour arrière

Renovate propose les nouvelles versions des images. Elles sont déployées la nuit, avec un retour à la version précédente si un service ne redémarre pas correctement.

### Essayer les restaurations

Une sauvegarde jamais restaurée n'est qu'un espoir. Une VM a été restaurée depuis la copie hors site, et le VPS d'entrée a été reconstruit dans une VM jetable.

## Et Kubernetes ?

Un passage à K3s était prévu, et des conteneurs simples me suffisent aujourd'hui. Mais la vraie raison est ailleurs : Kubernetes s'appuie sur beaucoup de notions de réseau, de Linux, de cryptographie et de sécurité. Je voulais les comprendre avant d'ajouter une couche qui les masque.

Ce homelab est le résultat de cet apprentissage : cloisonner un réseau, gérer des certificats et des secrets, limiter les droits d'un conteneur, signer ce qu'on déploie, savoir restaurer. Des bases saines et robustes d'abord, la suite après.

## Pour aller plus loin

- [Proxmox Backup Server : instances locale et distante](./proxmox-backup-server.md)
- [OpenWrt](../openwrt/index.md)
- [Choisir son stockage distribué](/blog/stockage-distribue-proxmox-ha)
