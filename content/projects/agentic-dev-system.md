---
title: "Agentic Development System"
description: "A spec-driven, multi-agent workflow for test-driven development across production JavaScript codebases, built to work with Antigravity, Cursor, Claude Code, Gemini CLI, and Codex."
status: "Active"
tags: ["AI/ML", "Agentic", "JavaScript", "TDD"]
order: 2
featured: true
---

## Overview

A structured development workflow that helps AI coding tools (Antigravity, Cursor, Claude Code, Gemini CLI, and Codex) work reliably in production codebases without context rot or regression. Built around an agent contract pattern: a single `AGENTS.md` file per repository that any coding client can read and follow.

## The Problem

AI coding tools lose context across long sessions, introduce subtle regressions, and drift from repository conventions as codebases grow.

## The Approach

The workflow uses three core patterns:

**Agent contracts (`AGENTS.md`):** A single markdown file per repo that specifies exact commands, constraints, and step-by-step workflows, keeping the setup portable across editors and CLI clients.

**Test-driven development workflow:** Every task starts with a planning phase that produces test specifications before any implementation code. The agent writes failing tests first, then implements until they pass. Writing tests against the spec first catches misunderstood requirements before implementation drifts.

**Structured review engine:** A local code review system that produces structured JSON + markdown findings, enabling consistent quality checks both pre-PR (self-review) and post-PR (automated review).

## Technical Details

- Covers 3 client-side JavaScript apps and 1 server-side app (Cloud Functions)
- Firebase/Firestore + GCP stack
- Two-tier verification: fast CI checks + local Firebase emulator testing
- Prompt-file-per-task pattern for reproducible agent behavior
- Task working memory (.task/ directory) for context continuity

## Status

Actively in use across production codebases. Iterating on the review engine and multi-repo consistency.
