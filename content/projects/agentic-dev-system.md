---
title: "Agentic Development System"
description: "How a custom TDD and agent-contract workflow evolved from heavy outer-loop plumbing into a thin repository layer for modern coding harnesses."
status: "Active"
tags: ["AI/ML", "Agentic", "JavaScript", "TDD"]
order: 2
featured: true
---

## Overview

A lightweight repository architecture that keeps AI coding harnesses reliable in production JavaScript, TypeScript, and Astro codebases. Originally built in 2025 as an outer-loop harness (`.task/` working-memory folders, prompt-file-per-task scaffolding, model-budget rules, and a standalone review engine across 3 client apps and 1 Cloud Functions backend), roughly 80% of that custom orchestration moved natively into modern clients led by Antigravity alongside Claude Code and Codex.

## What Modern Harnesses Absorbed

Modern agent harnesses now handle multi-step planning, execution splitting, isolated subagent workspaces, context compaction, and sandboxed browser or terminal checks directly out of the box. Maintaining duplicate shell wrappers, custom `.task/` state directories, and manual token-threshold files added friction without improving patch quality once native Plan/Execute loops matured.

## What Still Lives in Every Repository

The thin 20% that stays valuable across tools is explicit, portable repository structure:

**Portable agent contracts (`AGENTS.md`):** A concise single-file contract per repo lists exact dev, build, and test commands alongside stack invariants and privacy rules. Antigravity, Claude Code, and Codex all honor it directly without custom translation layers.

**On-demand domain skills (`SKILL.md`):** Task-specific playbooks for diagramming, voice checking, and batch review load only when a job needs them. That separation keeps routine coding sessions free of irrelevant prompt weight.

**Executable test specs and CI linters:** Fast, zero-dependency test suites (`tests/site.test.js`, `tests/links.test.js`, and Firebase emulator checks) pair with strict content linters (`scripts/lint-content.mjs`) written before implementation edits. Drift fails deterministically at commit time.

## Status

Actively used as a lean repo-contract and verification pattern across `courtmix.net`, `joearmani.com`, and client Firebase/GCP services. The heavy custom outer-loop wrappers from 2025 are retired.
