---
title: "Brand compliance checker"
summary: "Turns a brand guidelines PDF into clear rules and checks every ad against them, with the same result every time."
context: "Personal project, 2026"
stack: ["Python", "LangGraph", "Ollama", "FastAPI", "Streamlit"]
order: 4
cover: "/diagrams/brand-how.svg"
links:
  - label: "Code on GitHub"
    url: "https://github.com/miraccanince/brand-compliance-agent"
---

## Why

Brand guidelines arrive as long PDFs. Checking every ad against them by hand is slow, and two reviewers often reach different answers. The obvious idea is to let an AI judge each ad.

I tested that first, and it did not work: the AI flagged the same problems in every ad, including ads that broke no rules. A checker that raises false alarms on every ad is one that people quickly stop trusting.

## How

![The AI reads the guidelines and proposes rules, a person reviews them, code checks the ad and the AI suggests better wording](/diagrams/brand-how.svg)

So the work is split. The AI reads the guidelines and turns them into a list of rules, such as words to avoid or a tagline that must appear. A person reviews that list and can fix or add rules. Then plain code checks the ad against each rule. Only when something fails does the AI step in again, to suggest better wording.

The pass or fail decision never comes from the AI. The same ad always gets the same result, and every failure points to the exact rule and the exact words.

- Built in Python with a local AI model, with a simple dashboard for reviewing rules and results.

## What

![On 12 test ads, the checker found every problem it had a rule for, with one false alarm](/diagrams/brand-what.svg)

I tested it on 12 ads containing 12 known problems. Once the rules were reviewed by a person, the checker found all 10 problems it had a rule for, with a single false alarm.

<div class="stats">
  <div class="stat"><span class="stat-value">10 of 10</span><span class="stat-label">problems found that had a rule</span></div>
  <div class="stat"><span class="stat-value">1</span><span class="stat-label">false alarm in 12 ads</span></div>
  <div class="stat"><span class="stat-value">2</span><span class="stat-label">problems left to a person, such as tone</span></div>
</div>

The two it could not catch, tone and a disclaimer that applies only in some cases, are reported as "not checked" instead of guessed. A small test, but it shows the approach: let the AI read, and let clear rules decide.
