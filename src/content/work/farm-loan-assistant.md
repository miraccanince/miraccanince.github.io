---
title: "Farm loan review assistant"
summary: "Compares a farm's loan documents with each other and with the bank's records, and shows every mismatch with its source. The decision stays with the account manager."
context: "In progress · independent project, 2026"
stack: ["Python", "LangGraph", "MCP", "A2A", "SQLite"]
order: 7
tags: ["Agentic AI"]
inProgress: true
cover: "/diagrams/agri-how.svg"
---

## Why

When a farm applies for a loan, the account manager checks about eight documents against each other and against the bank's own records: the application form, the parcel list, the animal register, the machinery list, the balance sheet, the permit and the barn plan. All by hand.

A mismatch such as 120 hectares on the form and 104 in the parcel list is easy to miss, and finding it late means going back to the client. This is my working assumption, not yet a confirmed pain. The first step is to sit with an account manager and check it against their day.

## How

![Documents are read once into tables that keep their source; the assistant decides what to check, code does the checking, a separate KYC agent handles compliance, and the account manager decides](/diagrams/agri-how.svg)

Every document is read once into tables, and every value keeps its source: document, page and row. The account manager then talks to an assistant: "review this application", followed by questions such as "which parcels make up the difference?".

The AI decides what to look at next, but code does the checking: it validates every step, runs the queries, does the sums and attaches the sources. The identity and sanctions check (KYC) is a separate agent owned by compliance, so the assistant never sees the sanctions list. The assistant reports findings; it never recommends or decides.

- Planned with LangGraph, MCP for the bank records and A2A for the KYC agent.

## What

Not built yet. The test is already defined, so the result will be measured, not claimed:

- 20 generated application packs: 5 clean, the rest with one to four planted mismatches, plus near-misses that should not raise an alarm.
- How many mismatches of each type it finds, how many false alarms it raises, and whether every finding points to the right source.
- A fixed rule script as the baseline, to show honestly where the AI adds something and where simple rules are enough.
