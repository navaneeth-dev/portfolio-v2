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

I spent the Fall 2026 term as an LFX mentee with Flatcar Container Linux. [elmiko](https://github.com/elmiko) and [tormath1](https://github.com/tormath1) mentored me. I worked on a cloud-init to Butane transpiler for Cluster API.

## Discovering LFX and getting selected

I applied to the LFX mentorship program for several years. I got in on my fourth attempt.

Before I applied this time, I contributed to the project.

I use [declarative infrastructure](/blog/ubuntu-is-dead-long-live-immutable-infrastructure), including Talos Linux. I also ran Flatcar on a single node as a Docker Compose alternative when I did not want Kubernetes overhead.

Out of all the LFX projects, including the other Flatcar project, I picked the cloud-init to Butane project because I wanted to work on Cluster API.

## What I made

Cloud providers integrate this transpiler into their Cluster API implementations.

Node bootstrapping is the final step in Cluster API when a new machine boots. The transpiler runs during that step. It takes a cloud-init configuration and converts it into a Butane configuration.

This transpiler replaces the older cloud-init to Butane code in the Cluster API kubeadm bootstrap provider.

<!-- Add a diagram of the node bootstrap flow and a link to the repository. -->

## My workflow

I used AI tools to draft code during the mentorship. I reviewed every change they produced. I made sure I understood the code before I opened a pull request.

<!-- Add details about local testing and syncs with elmiko and tormath1. -->

## Challenges

<!-- List technical issues you hit during the mentorship and how you fixed them. -->

## Tips for future LFX applicants

- Don't try to "build relationships" with mentors.
- Don't send 100-line AI slop.
- Care about the problem the project solves and use it yourself. Only think of contributing if you use it.

## Acknowledgments

Thank you to my mentors [elmiko](https://github.com/elmiko) and [tormath1](https://github.com/tormath1) for their reviews and guidance during the mentorship.

<!-- Add links to the repository and pull requests before publishing. -->
