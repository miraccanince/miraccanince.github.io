---
title: "FinTrace: balance investigation agent"
summary: "When two financial systems show different balances for the same loan, it finds out why and shows the records behind every claim."
context: "Independent project, 2026"
stack: ["Python", "Ollama", "MCP", "SQLite", "FastAPI", "Docker"]
order: 3
tags: ["Agentic AI"]
cover: "/diagrams/fintrace-how.svg"
links:
  - label: "Code on GitHub"
    url: "https://github.com/miraccanince/fintrace-agent"
---

## Why

In a bank, the same loan lives in several systems. When the loan system and the risk system show different balances, an analyst has to find out why: go through balances, payments and overnight processing runs in each system, and line them up day by day. The cause is usually one of a few familiar patterns, such as a payment booked in only one system or a processing run that failed, but finding it by hand takes time.

An AI agent can do that searching. But in finance, a confident wrong explanation is worse than no explanation. So the goal was an agent that does the legwork while every number and every claim stays checkable.

## How

![The agent looks up records step by step, code checks every step and calculates every number, and a person reviews the report](/diagrams/fintrace-how.svg)

The agent works like an analyst would: it looks up the loan, its balances, its payments and the processing runs, one step at a time, and decides what to look at next. It can only read; it cannot change anything.

The AI decides where to look, but code keeps control. Code checks every step, limits how far the agent can go, and calculates every amount, so no number comes from the AI. The agent may only conclude "possible explanation" or "not enough evidence"; it can never mark a case as confirmed. Every record it cites must be one it actually retrieved, and a person reviews every report.

- Built in Python with a local AI model, so data stays on the machine; tested on a generated database of 1,000 loans with four known problem cases.

## What

![The report: the conclusion, the difference calculated by code, the cited records, every step the agent took, and a review notice](/diagrams/fintrace-what.svg)

The analyst gets one report per loan: the conclusion, the difference between the systems, the records behind each claim, and every step the agent took. Nothing is hidden, so a person can check the agent's work instead of redoing it.

<div class="stats">
  <div class="stat"><span class="stat-value">1,000</span><span class="stat-label">loans in the test database</span></div>
  <div class="stat"><span class="stat-value">5</span><span class="stat-label">lookups to explain a partly booked payment</span></div>
  <div class="stat"><span class="stat-value">0</span><span class="stat-label">amounts written by the AI</span></div>
</div>

A proof of concept on generated data. On the harder cases the results were mixed, which is exactly why the agent's explanation is a lead for a person to check, never a final answer.
