---
title: "Brand compliance agent"
summary: "Turns a brand guidelines PDF into clear rules and checks every ad against them, with the same result every time."
context: "Independent project, 2026"
stack: ["Python", "LangGraph", "Ollama", "FastAPI", "Streamlit"]
order: 4
tags: ["Agentic AI", "Generative AI"]
cover: "/diagrams/brand-how.svg"
links:
  - label: "Code on GitHub"
    url: "https://github.com/miraccanince/brand-compliance-agent"
---

## Why

Every ad a company publishes speaks for its brand. The guidelines say what an ad may and may not say: words to avoid, a tagline that must appear, and claims such as "free" or "guaranteed" that can mislead customers and lead to complaints or legal action.

But those rules sit in a long PDF, while ads are written by many people across teams, agencies and channels. Every ad waits for a reviewer, and two reviewers reading the same PDF often reach different answers. Campaigns go out later, and a mistake that slips through is seen by every customer.

An AI that judges each ad sounds like the fix. I tested that first, and it failed: it flagged the same problems in every ad, including ads that broke no rules. A checker that raises an alarm on every ad is one that people quickly learn to ignore.

## How

![The AI reads the guidelines and proposes rules, a person reviews them, code checks the ad and the AI suggests better wording](/diagrams/brand-how.svg)

So the work is split. The AI reads the guidelines and turns them into a list of rules, such as words to avoid or a tagline that must appear. A person reviews that list and can fix or add rules. Then plain code checks the ad against each rule. Only when something fails does the AI step in again, to suggest better wording.

The pass or fail decision never comes from the AI. The same ad always gets the same result, and every failure points to the exact rule and the exact words.

- Built in Python with a local AI model, with a simple dashboard for reviewing rules and results.

## What

![On 12 test ads, the agent found every problem it had a rule for, with one false alarm](/diagrams/brand-what.svg)

I tested it on 12 ads containing 12 known problems. Once the rules were reviewed by a person, the agent found all 10 problems it had a rule for, with a single false alarm.

<div class="stats">
  <div class="stat"><span class="stat-value">10 of 10</span><span class="stat-label">problems found that had a rule</span></div>
  <div class="stat"><span class="stat-value">1</span><span class="stat-label">false alarm in 12 ads</span></div>
  <div class="stat"><span class="stat-value">2</span><span class="stat-label">problems left to a person, such as tone</span></div>
</div>

The two it could not catch, tone and a disclaimer that applies only in some cases, are reported as "not checked" instead of guessed. A small test, but it shows the approach: let the AI read, and let clear rules decide.
