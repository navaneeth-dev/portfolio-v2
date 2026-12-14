---
title: "My LFX mentorship experience with Flatcar Container Linux"
tags:
  - lfx-mentorship
  - flatcar
  - cncf
  - cluster-api
  - kubernetes
  - open-source
  - linux
pubDate: "Dec 13 2026"
image: /lfx-mentorship.png
description: How I got into the Flatcar Container Linux LFX mentorship on my fourth attempt and built a cloud-init to Butane transpiler for Cluster API.
author: Navaneeth
isDraft: false
---

I spent the Fall 2026 term as an LFX mentee with Flatcar Container Linux. [elmiko](https://github.com/elmiko) and [tormath1](https://github.com/tormath1) mentored me. I worked on [butane-init](https://github.com/flatcar/butane-init), an open-source cloud-init to Butane transpiler for Cluster API.

![Flatcar Container Linux](../../images/logos/flatcar-horizontal-color.svg)

## Discovering LFX and getting selected

I applied to the LFX mentorship program for several years, once even completing 80% of the problem statement but didn't get selected.
I got in on my fourth attempt.

Around April, I wanted to use Flatcar easily with Oracle Cloud but didn't find official support like Fedora CoreOS so I contributed to the project to add official [CI testing](https://github.com/flatcar/mantle/pull/871) and [builds](https://github.com/flatcar/scripts/pull/3846).

Flatcar has never been in LFX before, I convinced mentors to apply so the project could get more contributors and visibility.

Out of all the LFX projects, including the other Flatcar project, I picked the cloud-init to Butane project because I wanted to work on Cluster API.

## Problem statement

In Cluster API, the kubeadm bootstrap provider mixes Kubernetes bootstrapping with OS provisioning such as users, disks, filesystems, and NTP. Because Cluster API has no OS provisioning abstraction, other bootstrap providers like MicroK8s cannot reuse that provisioning code.

The existing Ignition implementation in [bootstrap/kubeadm/pkg/ignition](https://github.com/kubernetes-sigs/cluster-api/tree/main/bootstrap/kubeadm/pkg/ignition) embeds the cloud-init input structs. It renders a Go template into the deprecated Container Linux Config format and outputs Ignition v2.3 instead of Butane.

That Ignition code lives inside `kubernetes-sigs/cluster-api` and depends on internal cloud-init types. Flatcar maintainers cannot upgrade it without changing core Cluster API code and risking regressions for cloud-init users.

## What I made

Node bootstrapping is the final step in Cluster API when a new machine boots. [butane-init](https://github.com/flatcar/butane-init) runs during that step. It takes a cloud-init configuration and converts it into a Butane configuration.

This transpiler replaces the legacy Container Linux Config code in the Cluster API kubeadm bootstrap provider and [coreos-cloudinit](https://github.com/flatcar/coreos-cloudinit).

We built the full Cluster API cloud-config subset in the open, one pull request at a time. That covers all eight stanzas: `users`, `write_files`, `ntp`, `bootcmd`, `runcmd`, `disk_setup`, `fs_setup`, and `mounts`.

## Tips for future LFX applicants

- Don't try to "build relationships" with mentors.
- Don't send 100-line AI slop PRs.
- Care about the problem the project solves and use it yourself. Only think of contributing if you use it.
- Watch: [Don't Contribute to Open Source](https://youtu.be/5nY_cy8zcO4)

## Acknowledgments

Thank you to my mentors [elmiko](https://github.com/elmiko) and [tormath1](https://github.com/tormath1) for their reviews and guidance during the mentorship.
