---
title: "AI agent orchestration on enterprise systems"
summary: "One question, one answer across enterprise systems such as SAP and IBM Maximo, with a source for every fact."
context: "Damen Shipyards and MSc thesis, 2026"
stack: ["LangGraph", "Microsoft Foundry", "Microsoft Copilot Studio", "MCP", "A2A", "Azure Container Apps", "Microsoft Entra ID", "REINFORCE"]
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

![The orchestrator routes equipment questions to IBM Maximo, stock questions to SAP and sales opportunity questions to a Copilot Studio agent using sample Salesforce data.](/diagrams/orchestration.svg)

I built the orchestrator and two agents in Microsoft Foundry. If a sales engineer asks whether a spare part is in stock, the Maximo agent can identify the part from the equipment record. The SAP agent can then check stock for that part. Each answer shows where the information came from.

The planner reads a short description of what each agent can do. Before a task runs, the system checks that the agent has permission to do it and that the required details came from the question or an earlier result.

Could an agent built on another platform join the same team? I built a third agent in Microsoft Copilot Studio using sample Salesforce records. I connected it and described what it could do. The planner used its existing instructions.

## What

![A sales engineer can see which records the agents used and why a search stopped if information was missing.](/diagrams/what-after.svg)

In one pilot, I asked who the main contact was for a sales opportunity. The planner chose the Copilot Studio agent and returned the contact from the sample record. In a separate test, it chose SAP for a stock question.

<div class="stats">
  <div class="stat"><span class="stat-value">3</span><span class="stat-label">Specialist agents</span></div>
  <div class="stat"><span class="stat-value">2</span><span class="stat-label">Agent platforms</span></div>
</div>

### Which task should run next?

For my MSc thesis, I compared fixed rules with a policy that learned from previous runs. This earlier benchmark used the SAP and Maximo agents with sample data. I ran each scenario three times with each of three configurations.

<div class="stats">
  <div class="stat"><span class="stat-value">23</span><span class="stat-label">Scenarios</span></div>
  <div class="stat"><span class="stat-value">207</span><span class="stat-label">Benchmark runs</span></div>
</div>

![Of 13 unsuccessful runs, 11 had invalid plans and two had other causes.](/diagrams/failures.svg)

When I reviewed the results, 11 of the 13 unsuccessful runs had invalid plans. The approaches performed similarly, so I recommended starting with the simpler rules and focusing on how the planner interprets requests.
