---
title: "AI Engineer at Damen Shipyards"
summary: "Building AI agents on enterprise systems such as SAP and IBM Maximo, together with the people who use them every day."
context: "Aug 2026 - present · internship and MSc thesis"
stack: ["LangGraph", "Microsoft Foundry", "MCP", "A2A", "Azure", "Microsoft Entra ID"]
order: 1
kind: "experience"
cover: "/diagrams/damen-how.svg"
---

## Why

Damen builds ships, and the information people need to answer a customer or check an export sits in large enterprise systems such as SAP and IBM Maximo. Every system has its own screens, owners and access rules, so a simple question often means searching several of them by hand.

My role in Damen's Data & AI team: find where AI agents can take that searching off people's hands, and build them so they work inside the existing systems and rules, not around them.

## How

![How I worked: sit with the users, build a first version, test it with them, change it based on their feedback, and demonstrate it to stakeholders](/diagrams/damen-how.svg)

I start with the people who do the work, not with the technology. I sit with them, watch how they search, and build a first version as soon as possible. They test it, I change it based on what they tell me, and once it works for them I demonstrate it to the business and technical stakeholders.

The agents run on Microsoft Foundry and LangGraph. Each one reaches its system through its own MCP server on Azure, with Entra ID sign-in, managed identities, access control and a trace of every step.

## What

![What I delivered: an orchestrator across SAP and IBM Maximo, a customs code validation agent, and an MSc thesis comparing two ways to orchestrate agents](/diagrams/damen-what.svg)

- [AI agent orchestration on enterprise systems](/work/damen-agent-orchestration/): one question, one answer across SAP and IBM Maximo, with a source for every fact.
- [Customs code validation agent](/work/cn-code-validation/): checks every product's customs code against the official EU list and leaves every change to a person.
- My MSc thesis, written at Damen, compares rule-based and learned orchestration of these agents.

The agents are connected to Damen's live enterprise systems.
