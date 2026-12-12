---
title: "AI agent orchestration on enterprise systems"
summary: "One question, one answer across enterprise systems such as SAP and IBM Maximo, with a source for every fact."
context: "Damen Shipyards and MSc thesis, 2026"
stack: ["LangGraph", "Microsoft Foundry", "MCP", "A2A", "Azure Container Apps", "Microsoft Entra ID", "REINFORCE"]
order: 1
tags: ["Agentic AI", "Generative AI", "Machine Learning"]
org: "Damen Shipyards"
cover: "/diagrams/orchestration.svg"
---

## Why

![Before: a sales engineer logs into SAP and IBM Maximo separately and connects the results by hand, for every question](/diagrams/why-before.svg)

Every customer question started the same routine: log into SAP, log into IBM Maximo, search both, copy what you find and piece the answer together by hand. Sales engineers at Damen repeat that routine over and over, for question after question.

The cost is more than time. Every hour spent searching is an hour not spent with the customer, answers reach the customer later, and when records from two systems are joined by hand, a small mismatch can slip into what the customer is told.

Automating the search was the easy part. The hard part: each system has its own owners and access rules, and every answer has to show where each fact came from.

## How

![Orchestrator coordinating an IBM Maximo agent and an SAP agent over A2A, each agent using its own MCP server](/diagrams/orchestration.svg)

An orchestrator agent takes the question, plans the steps with an AI model and sends tasks to a Maximo agent and an SAP agent. The agents talk over A2A, and each one reaches its system only through its own MCP server.

The model plans, but code decides what runs: every input must come from the question or from an earlier result, limits are enforced, and when required information is missing the orchestrator stops instead of guessing.

- Built with LangGraph and Microsoft Foundry; MCP servers on Azure Container Apps with Microsoft Entra ID, Managed Identities, access control and execution tracing.
- Developed together with the end users, from the first prototype to testing, and demonstrated to business and technical stakeholders.

## What

![What the sales engineer sees: the steps taken, one answer with a source for every fact, and the three ways a run can end](/diagrams/what-after.svg)

A sales engineer asks one question and gets one answer drawn from both systems, with a source reference for every fact.

For my MSc thesis I compared two ways of choosing the next step: fixed rules based on task dependencies, and a policy trained with reinforcement learning (REINFORCE). Both ran on the same agents, checks and scenarios.

<div class="stats">
  <div class="stat"><span class="stat-value">100</span><span class="stat-label">scenarios</span></div>
  <div class="stat"><span class="stat-value">300</span><span class="stat-label">agent calls</span></div>
  <div class="stat"><span class="stat-value">14-15 s</span><span class="stat-label">latency</span></div>
  <div class="stat"><span class="stat-value">~9,000</span><span class="stat-label">tokens per call</span></div>
</div>

![Where failures came from: planner error 15, wrong task selection 2](/diagrams/failures.svg)

Both approaches gave similar results. So the recommendation is to start with the rule-based orchestrator, which is simpler to run and to explain, and to consider the learned policy once workflows grow more complex, with more systems and more choices at each step.
