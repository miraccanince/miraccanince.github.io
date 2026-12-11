---
title: "FinTrace: balance investigation agent"
summary: "Finds out why a loan's balance differs between two financial systems, with a cited record behind every claim and a person reviewing every report."
context: "Personal project, 2026"
stack: ["Python", "Ollama", "MCP", "SQLite", "FastAPI", "Docker"]
order: 3
cover: "/diagrams/fintrace-how.svg"
links:
  - label: "Code on GitHub"
    url: "https://github.com/miraccanince/fintrace-agent"
---

## Why

When a loan shows one balance in the loan system and another in the risk system, someone has to find out why. That means reading balance snapshots, transactions and batch runs from each system and lining them up by date. The cause is usually one of a few patterns, such as a payment posted in only one system, a failed batch or a reversal applied on one side, but finding it by hand is slow.

An AI model can do the searching, but in finance a confident wrong explanation is worse than none. The goal was an agent that investigates on its own, while every number and every claim stays checkable.

## How

![The model picks read-only tools, Python validates each call and computes every number, and the report goes to a person for review](/diagrams/fintrace-how.svg)

A local model chooses among six read-only tools: loan record, balance snapshots, transactions, batch runs, a comparison of the latest snapshots and a summary of payment references. The tools run in-process or through an MCP server.

The model plans, but Python decides. Python validates the arguments of every call, limits how many calls a run may make and computes every number, with exact decimal arithmetic for money. The final answer can only be "possible explanation" or "insufficient evidence"; the agent cannot call a finding confirmed, and every cited record must have been retrieved in the same run.

- Python, a local model through Ollama, MCP, SQLite, a FastAPI web UI and Docker.
- A synthetic database of 1,000 loans across a loan system, a risk system and a payment gateway, with four loans that carry known discrepancies.

## What

![The report: stop reason, finding, cited records and the tool-call trace, with a human review notice](/diagrams/fintrace-what.svg)

Each investigation ends in a report with the stop reason, the finding, the cited records, the full tool-call trace and a deterministic comparison of the two systems. For the partial-posting scenario, the agent made five tool calls and returned a possible explanation whose citations match the expected evidence.

<div class="stats">
  <div class="stat"><span class="stat-value">1,000</span><span class="stat-label">synthetic loans in the test database</span></div>
  <div class="stat"><span class="stat-value">6</span><span class="stat-label">read-only tools</span></div>
  <div class="stat"><span class="stat-value">5</span><span class="stat-label">tool calls in the partial-posting run</span></div>
</div>

A proof of concept on synthetic data: it has been run live on a few scenarios, with mixed results on the harder ones. That is why the explanation is treated as a lead for a person to check, never as a conclusion.
