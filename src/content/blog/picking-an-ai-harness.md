---
title: Picking an AI Harness
tags:
  - ai
  - developer-tools
pubDate: Dec 8 2026
image: /picking-an-ai-harness.webp
description: What I look for in an AI harness, from picking up a session on Android to dictating a prompt without sending it by accident.
author: Navaneeth
isDraft: false
---

I started this post by dictating what I wanted it to say. That's a better test of an AI harness for me than asking two models the same coding question. I care about how I get an idea into the tool, whether I can carry on away from my desk, and how much setup stands between me and the first useful result.

## Cross-platform means Android, too

I want to start a task on my computer, step away, and check in from my Android phone. When I come back to the desk, I shouldn't have to explain the task again. A mobile client that can start a new chat but can't reopen my working session doesn't solve that problem.

And I want a polished Android app, not a React Native port shipped just to tick the mobile box. I don't care what it's built with if it feels at home on Android: Back takes me where I expect, the keyboard doesn't cover the prompt, and switching apps doesn't wipe out my draft.

The Android test is simple: can I find the session, see what the agent did, and send a correction without fighting a desktop-sized UI? I don't need the phone to do everything my terminal does. I do need the handoff to work reliably.

## The relay shouldn't be the hard part

A relay can let me reach the agent from my phone while the work stays on the machine that has the repo and tools. I want setup to be short enough to explain to someone without a call: connect the device, confirm which machine it's paired with, and open the session. If the connection drops, tell me what disconnected and how to reconnect. I shouldn't need to understand the relay just to use it.

## Voice mode is a bonus. Good dictation is a requirement.

Voice mode is for thinking out loud and hearing a reply. Dictation is for getting a prompt into the editor. I use both, but I need different things from them. A voice conversation should be easy to interrupt or end. With dictation, I want to see what was transcribed, fix any mangled filenames or commands, and decide when to send. Getting the words right matters; not submitting them before I've checked them matters more.

This is why I prefer ChatGPT to Claude for spoken tasks. ChatGPT's voice mode makes it easy to talk through an idea, and [ChatGPT Translate](https://chatgpt.com/translate/) lets me speak what I want translated instead of typing it first. That's a preference about how I use the apps, not a verdict on which model writes better code.

My test for a new harness: start a real task at my desk, pick it up on Android, then dictate a correction and review it before sending. If those three steps feel natural, I'll keep using it long enough to care about everything else.
