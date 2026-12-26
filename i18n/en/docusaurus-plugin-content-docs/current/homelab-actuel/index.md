---
sidebar_position: 1
tags: [homelab, proxmox, opentofu, ansible, gitops, security]
last_update:
  date: 2026-12-26
---

# My Homelab in 2026

Until December 2026, almost all my services ran in a single VM, on a flat network. They are now spread across separate VMs according to their level of risk, and the infrastructure is described in Git.

## Overview

![Diagram: Internet traffic arrives through Pangolin, goes through two OPNsense firewalls, then reaches separate VMs; the three Proxmox nodes are backed up to a separate server, then offsite](/img/diagrams/homelab-2026-en.svg)

| Need | Solution |
|---|---|
| Virtualization | 3 Proxmox VE nodes in high availability |
| Storage | LINSTOR DRBD for system disks, Proxmox ZFS replication for large data |
| Network | VLANs routed by two redundant OPNsense firewalls, Wi-Fi on OpenWrt |
| VM creation | OpenTofu |
| Configuration | Ansible |
| Containers | Rootless Docker and Podman |
| Secrets | SOPS and age to build the infrastructure, OpenBao for applications |
| Identity | Pocket ID |
| Remote access | Pangolin on a VPS, Warpgate bastion for administration |
| Monitoring | VictoriaMetrics, VictoriaLogs and Grafana |
| Backups | Proxmox Backup Server at home, encrypted offsite copy |

## The Principles

### Separate by Risk

An application published on the Internet, the identity server and the secrets vault share neither the same VM nor the same network. Firewalls only open the flows that are needed, and administration goes through my workstation or the bastion.

### Describe Everything in Git

OpenTofu creates the VMs, Ansible configures them, and services are deployed from a repository. Both firewalls were deleted and rebuilt this way. The main exception is the OpenWrt router configuration, partly done by hand.

### Verify Before Deploying

An unsigned commit is not deployed. Write access to the Git forge is therefore not enough to run code on the servers.

### Automate Updates, with a Rollback

Renovate proposes new image versions. They are deployed at night, with a return to the previous version if a service does not come back properly.

### Test Restores

A backup that has never been restored is only a hope. One VM was restored from the offsite copy, and the entry VPS was rebuilt in a disposable VM.

## What About Kubernetes?

A move to K3s was planned, and simple containers are enough for me today. But the real reason lies elsewhere: Kubernetes builds on many networking, Linux, cryptography and security concepts. I wanted to understand them before adding a layer that hides them.

This homelab is the result of that learning: segmenting a network, managing certificates and secrets, limiting a container's privileges, signing what gets deployed, knowing how to restore. Sound and robust foundations first, the rest later.

## Going Further

- [Proxmox Backup Server: local and remote instances (in French)](/docs/homelab-actuel/proxmox-backup-server)
- [OpenWrt](../openwrt/index.md)
- [Choosing a distributed storage technology](/blog/stockage-distribue-proxmox-ha)
