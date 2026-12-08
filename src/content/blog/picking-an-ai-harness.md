---
title: Picking an AI Harness
tags:
  - ai
  - developer-tools
pubDate: Dec 8 2026
image: /picking-an-ai-harness.webp
description: My AI harness checklist. Onboard fast, ship a real Android app, give me Code Mode, and don't butcher dictation.
author: Navaneeth
isDraft: false
---

I dictated the first draft of this post. That's a better test for my workflow than another model leaderboard. The model can be brilliant and the harness can still suck.

What I'm actually looking for is an **agentic development environment (ADE)**. Pi or OMP can run the agent. I still need somewhere to see which tasks are running, review the diff, and open the app in a browser without juggling three windows.

## Onboarding comes first

I want to install it, connect my model, open a repo, and get to work. If I need a setup call before I can run my first task, I'm out.

Same for the relay. Pair my phone, show me which machine I'm connecting to, and open the session. If the connection drops, tell me how to reconnect. I'm here to use the agent, not learn how the relay works.

## Ship a real Android app

I want to start a task at my desk, pick up the same session on Android, and send a correction. If the app makes me start a new chat and explain the task again, it doesn't count as cross-platform.

And spare me the half-assed React Native port. Back should go where I expect, the keyboard shouldn't cover the prompt, and switching apps shouldn't eat my draft. Use whatever framework you want. Ship an app that feels like it was built for Android.

## Make the sidebar tell me what needs me

Give me **Working** for tasks still running, **Needs me** for blocked tasks, **Done** for results I haven't reviewed, and **Settled** for work I'm finished with. An agent finishing its turn is not the same as me being done with the task. Keep settled threads searchable. I shouldn't have to open six chats to work out which one needs an answer.

[T3 Code's sidebar](https://t3.codes/docs/thread-sidebar) gets the split between Working, Active, and Settled right. The rest of the app didn't feel polished when I tried it. It's packed with features, but I didn't enjoy using it. The free [T3 Connect relay](https://t3.codes/docs/remote-access#more-machines-with-t3-chat) also caps you at three hosts, not three devices. And if the plan is to fix what I don't like upstream, read the [contribution rules](https://github.com/pingdotgg/t3code/blob/main/CONTRIBUTING.md) first: outside PRs are mostly for bug fixes, not new features or UI overhauls.

## Search the damn transcript

Searching thread titles isn't full-text search. I remember the error string, the filename, or the reason we ruled out a fix. I don't remember the title the agent generated three weeks ago.

Search my prompts and the agent's replies across projects, including settled threads. Let me match an exact phrase, narrow by project or host, and jump straight to the matching message. If the only hit is in a test log or tool result, let me find that too. I shouldn't have to reopen six threads or debug the same thing twice.

## Bots should save me from babysitting threads

The part I like about [Grok Bot's team setup](https://grok.com/guides/bot/how-i-run-multiple-teams-of-grok-bots) is the coordinator. When I have several features or apps in flight, I want one lead thread per app that can check on workers, send follow-ups, and tell me what's blocked or ready for review. I want that inside the ADE. I'm not setting up Discord or Slack to get my own agents to talk to each other.

For one big feature where the schema, API, and UI keep changing together, give me one OMP thread. Size alone isn't a reason to split the work. I'll use a subagent to investigate a bounded question, review a diff with fresh eyes, or implement something independent. Separate chats don't isolate files: if two agents are editing in parallel, give them separate worktrees. Keep integration in the lead thread.

[Paseo can already do the delegation](https://paseo.sh/docs/orchestration-workflows). A lead can spin up workers or send a prompt to an existing thread by agent ID. What I'm missing is a good view of that work. If I have to open every thread to find out which one needs me, the bots haven't saved me much.

## Remote development should feel local

If the repo lives on a remote machine, run the agent there. Open the repo, edit files, run tests, and start the dev server in the same environment. I don't want to sync a second checkout or copy commands into another terminal just to run them over SSH.

When my laptop sleeps or my Wi-Fi drops, the remote task should keep running. Let me reconnect to the same session and open the dev server through a forwarded port without setting up a tunnel by hand every time.

## Give the agent a browser

If I ask for a UI fix, open the page, reproduce the bug, and check the fix in a real browser. A green build doesn't tell me whether the button is still hidden behind the keyboard. Click it, resize the viewport, and show me what actually happened.

Let me hand the agent the tab I'm already looking at when it needs my signed-in session. Otherwise, use a separate browser session. Don't make me copy console errors and screenshots back into chat because the harness can't see the page.

## Code Mode is damn good

[Pi's Code Mode](https://pi.dev/docs/latest/codemode) and OMP's `eval` get this right. The agent can write a short script that calls tools, uses one result to decide what to do next, and prints only what matters. If I ask it to trace where a setting gets written, it can search, read the matching files, and return the write paths without dumping every search hit and file into the chat.

I'd rather have that than watch the agent make a dozen separate tool calls and drag every intermediate result into the conversation.

[Cloudflare's MCP server already does Code Mode](https://blog.cloudflare.com/code-mode-mcp/) for Cloudflare's API, even if I'm using Claude Code. The harness-level version is useful when a task crosses tools: pull the live DNS records, compare them with the repo, cross-reference the tickets, and return only the mismatches.

It isn't faster at everything. One [Pi 1.0 benchmark](https://codegraff.com/blog/graff-rlm-vs-pi-codemode) saw about 13% lower average task time on GPT-6 Astra with Codemode available by default. On MiMo's MCP tasks, direct calls were faster even though Codemode used fewer input tokens on the reports. I'm keeping it available, not forcing it for a one-file read.

## Let me pick worker models without changing the lead

I'd run [OMP in Paseo](https://paseo.sh/docs/supported-providers/omp) and pin the lead to one model. Use profiles to put a cheaper model on a quick investigation or a stronger one on a tricky review. I don't want the main thread switching models under me just because my latest message was short.

Jev is a judge, not a coder. In OMP it can judge difficulty for automatic thinking effort. Picking a different coding model is a separate step: the community [Jev router for OMP](https://github.com/devjtv/jev-router) can do that, but I'd try it in shadow mode before letting it override a worker's model. Jev can make the routing decision through TypeSafe while OMP still calls the coding provider directly.

## Voice is a bonus. Dictation isn't.

Live voice is for talking through an idea. Give me an obvious way to interrupt it or end the call. Dictation is for writing a prompt. Put the text in the editor and let me fix the mangled filenames before I send it. Don't auto-submit what you guessed I said.

For spoken tasks, I'll take ChatGPT over Claude. I can talk through an idea in voice mode, and [ChatGPT Translate](https://chatgpt.com/translate/) lets me speak what I want translated instead of typing it out. That's why I reach for it. It doesn't have to write better code to win that job.

## What I've tried

I'm trialing Paseo now. It's better than T3 Code for me, but I still miss the at-a-glance sidebar in T3 Code or Herdr. The Git diff view feels rough, too. Reviewing what the agent changed is half the job. I shouldn't want to leave the app every time I open a diff.

Orca feels bloated as fuck. Herdr, Rex, and OMP are great, but they don't give me the whole setup I want. The gap is an integrated workspace: I want the browser next to the agent and the diff, not another tool I have to wire up myself.

[Amp](https://ampcode.com/) is polished as fuck. It [lets me bring my own API keys](https://ampcode.com/docs/customize/model-routing), but the requests still go out from Amp's servers. My key, my bill, their server. I want the agent on my machine or VPS to call the provider directly.

[Google Antigravity](https://antigravity.google/) has a different dealbreaker: the app is closed source, so I can't fork it and change it myself. If a core part of the workflow annoys me, I want to be able to patch it, not wait for Google to fix it.
