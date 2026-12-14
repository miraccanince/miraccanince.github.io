---
title: "Customs code validation agent"
summary: "Checks every product's customs code against the official EU list, suggests verified alternatives and leaves every change to a person."
context: "Damen Shipyards, 2026"
stack: ["Python", "Microsoft Foundry", "Azure SQL Database", "Function tools"]
order: 2
tags: ["Agentic AI"]
org: "Damen Shipyards"
cover: "/diagrams/cn-cover.svg"
---

## Why

![One wrong digit in an 8-digit CN code can lead to fines, put export licences at risk and hold goods at customs](/diagrams/cn-why.svg)

Every item that leaves the EU is declared with a CN code, the EU's 8-digit customs classification (Combined Nomenclature). The code decides how much duty is paid, whether an export needs a licence and how the goods are checked at the border.

One wrong digit is enough to cause damage. Customs can claim back the difference with a fine, an export that needed a licence can go out without one, and goods can be held at the border. For a shipbuilder with a very large number of parts, checking every code by hand is slow and easy to get wrong.

## How

![How the check works: product lookup, model comparison, score in code, and when the code does not fit, search, rank and re-check candidates before a person approves](/diagrams/cn-how.svg)

A user types a product ID, or a list of IDs, in a chat. The agent reads the product's descriptions and its assigned code, and compares them with the text of that code in the official EU CN list.

The model compares and ranks, but code decides. The model never writes a code on its own: it can only pick from candidates the CN list provides, any reply outside that list is rejected, and the score is calculated in code. When the current code does not fit, the agent searches the CN list, the model ranks the candidates, and every candidate goes through the same check as the original. Only codes that pass are shown.

A person approves every change with their name. The change goes into a log and an import file; the agent never writes into the product system itself.

- A prompt agent in Microsoft Foundry with Python function tools (check product, check list, suggest, approve), with the product data and the CN reference in Azure SQL Database.
- Plain Python without an agent framework, a lightweight web UI, and lists returned as Excel files.

## What

![The result card: verdict, reason, product record next to the CN entry, missing information and checked alternatives with an approve button](/diagrams/cn-what.svg)

A proof of concept, demoed live to stakeholders and handed over to a new owner. For every product the user gets one card: a verdict, a one-sentence reason, the product record next to the CN text, what information is missing, and up to three checked alternatives to approve.

<div class="stats">
  <div class="stat"><span class="stat-value">99.8%</span><span class="stat-label">of assigned codes exist in the current CN list</span></div>
  <div class="stat"><span class="stat-value">7-19 s</span><span class="stat-label">per check when the code fits</span></div>
  <div class="stat"><span class="stat-value">32-45 s</span><span class="stat-label">median with alternatives</span></div>
  <div class="stat"><span class="stat-value">~$0.0003</span><span class="stat-label">model cost per check, at list price</span></div>
</div>
