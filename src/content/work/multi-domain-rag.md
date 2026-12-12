---
title: "Local knowledge base for company documents"
summary: "One place to ask questions across manuals, guidelines and product lists, with the page or row behind every answer, and no data leaving the machine."
context: "Independent project, 2026"
stack: ["Python", "ChromaDB", "Ollama", "FastAPI", "Streamlit", "Docker"]
order: 5
tags: ["Generative AI"]
cover: "/diagrams/rag-how.svg"
links:
  - label: "Code on GitHub"
    url: "https://github.com/miraccanince/multi-domain-rag"
---

## Why

A company's knowledge is spread over many kinds of documents: technical manuals such as vehicle diagnostics guides, internal guidelines such as security procedures, and product lists kept in spreadsheets. Finding one answer means knowing which file to open and scrolling through it. A public chatbot cannot help: it has never seen these documents, and they often should not leave the company.

Managed services such as Microsoft Foundry IQ address this with a knowledge base: several knowledge sources behind one place to ask, combined search, and a source for every answer. I built the same idea from scratch, running fully on one machine, to understand how each part works and what it costs.

## How

![Several knowledge sources in one local knowledge base; a question is answered from the most relevant passages, with their sources](/diagrams/rag-how.svg)

Each group of documents is a knowledge source, such as technical manuals, security guidelines or a product catalogue. PDFs keep their file and page, and every spreadsheet row becomes searchable on its own. A question can go to one source or to all of them.

The assistant searches in two ways at once, by meaning and by exact words, combines both, and lets a local AI model re-rank the results. The model then writes the answer from those passages only, with the file and page or row next to it. When the documents do not contain the answer, the model is told to say so. Questions asked before are answered from memory.

Unlike Foundry IQ, it does not yet split a question into smaller questions or choose the sources on its own; the user picks the source. Everything runs locally, so no document leaves the machine.

- Built in Python with a local AI model, a web interface and an automated test suite.

## What

![Two search methods compared: combined search worked best on documents, exact-word search on product lists](/diagrams/rag-what.svg)

I did not assume which search works best; I measured it. On 21 test questions about four public security guidelines (253 pages) and a list of 2,607 cars, I checked how often the right evidence came up in the top three results.

<div class="stats">
  <div class="stat"><span class="stat-value">55%</span><span class="stat-label">of the needed evidence found in documents with combined search, vs 28% by meaning alone</span></div>
  <div class="stat"><span class="stat-value">78%</span><span class="stat-label">of top results were the right records in the car list, with exact-word search</span></div>
  <div class="stat"><span class="stat-value">~1 s</span><span class="stat-label">extra per question for AI re-ranking, without a gain on documents</span></div>
</div>

No single method won everywhere. Combined search was best for documents, exact-word search for structured lists, and an extra AI re-ranking step cost time without helping on documents. The test was small, so the differences are a direction, not a final verdict.
