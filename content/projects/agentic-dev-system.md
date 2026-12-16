---
title: "Agentic Development System"
description: "How a custom TDD and agent-contract workflow evolved from heavy wrapper scripts into a thin repository setup for modern coding apps."
status: "Active"
tags: ["AI/ML", "Agentic", "JavaScript", "TDD"]
order: 2
featured: true
---

## Overview

A lightweight repository setup that keeps AI coding apps reliable across JavaScript, TypeScript, and Astro codebases. Originally built in 2025 as an outer-loop wrapper system (`.task/` working-memory folders, prompt-file-per-task templates, model-budget rules, and custom review runners across 3 client apps and 1 Cloud Functions backend), roughly 80% of that scaffolding moved straight into modern clients led by Antigravity alongside Codex and occasionally Claude Code.

## What Coding Apps Absorbed

Modern coding apps now handle multi-step planning, context compaction, isolated worker workspaces, and sandboxed terminal or browser checks directly out of the box. Maintaining duplicate shell wrappers, custom `.task/` state directories, and manual token-threshold files added friction without improving patch quality once built-in planning and session tracking matured.

## What Still Lives in Every Repository

The thin 20% that stays useful across tools is explicit, portable repository structure:

**Portable ground rules (`AGENTS.md`):** A short root file lists exact dev, build, and test commands alongside stack rules and privacy boundaries. Antigravity, Codex, and Claude Code all read it directly without custom translation scripts.

**Optional workflow guides (`SKILL.md`):** Task-specific playbooks for diagramming, voice checking, and batch review load only when a job needs them. That separation keeps routine bug fixes free of irrelevant prompt weight.

**Test-first specs and CI linters:** Fast, zero-dependency test suites (`tests/site.test.js`, `tests/links.test.js`, and Firebase emulator checks) pair with strict content linters (`scripts/lint-content.mjs`) written before implementation edits. Mistakes fail cleanly in seconds at commit time.

## Status

Actively used as a lean repo-contract and test-first pattern across `courtmix.net`, `joearmani.com`, and client Firebase/GCP services. The heavy custom wrapper scripts from 2025 are retired.
