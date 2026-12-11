---
title: "Brand compliance checker"
summary: "Reads a brand guidelines PDF, turns it into rules a person can review, and checks ad copy with plain code instead of letting the model judge."
context: "Personal project, 2026"
stack: ["Python", "LangGraph", "Ollama", "FastAPI", "Streamlit"]
order: 4
cover: "/diagrams/brand-how.svg"
links:
  - label: "Code on GitHub"
    url: "https://github.com/miraccanince/brand-compliance-agent"
---

## Why

Brand guidelines arrive as PDFs, and checking ad copy against them by hand is slow and inconsistent. The obvious idea is to let an AI model judge each ad. I tested that first, and it was not reliable: a model verdict for each rule flagged four of the seven model-judged rules in every one of the 12 test ads, including the compliant ones.

So the model should read the document, but not decide.

## How

![The model extracts rules from the PDF, a person reviews them, Python checks the ad and the model suggests rewrites](/diagrams/brand-how.svg)

A LangGraph workflow with three steps. The model reads the PDF and proposes rules, each with an optional exact check. A check is kept only if its words appear in the PDF. A person reviews the rules in an editable table and can fix or add checks. Then plain Python checks the ad: forbidden words, required text such as a tagline, and lines written in all capitals. Only when something fails does the model suggest a rewrite.

The pass or fail decision never comes from the model, so the result is repeatable and every failure names the rule and the matching text.

- Python, LangGraph, a local model through Ollama, a FastAPI service and a Streamlit dashboard.
- 78 offline tests that run without a model.

## What

![On 12 test ads, the checks found every violation they cover, with one false positive](/diagrams/brand-what.svg)

On 12 ads written for this project, with 12 expected violations, the checks found every violation they cover. With the rules as extracted, that was 5 of 5 with no false positives. After adding tagline checks in the review table, it was 10 of 10 with one false positive.

<div class="stats">
  <div class="stat"><span class="stat-value">10 of 10</span><span class="stat-label">covered violations found, after review</span></div>
  <div class="stat"><span class="stat-value">1</span><span class="stat-label">false positive in 12 ads</span></div>
  <div class="stat"><span class="stat-value">2 of 12</span><span class="stat-label">violations not checkable as text rules</span></div>
</div>

The two violations it cannot catch are about tone and a conditional disclaimer. They are listed as not evaluated rather than guessed. A small, single-run test set: it shows the checks work as designed, not accuracy on other guidelines.
