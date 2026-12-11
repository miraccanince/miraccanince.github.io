---
title: "Multi-domain document assistant"
summary: "Ask a question about your own manuals and product lists, and get an answer with the page or row it came from, without any data leaving the machine."
context: "Personal project, 2026"
stack: ["Python", "ChromaDB", "Ollama", "FastAPI", "Streamlit", "Docker"]
order: 5
cover: "/diagrams/rag-how.svg"
links:
  - label: "Code on GitHub"
    url: "https://github.com/miraccanince/multi-domain-rag"
---

## Why

Much of what a company knows sits in manuals, guidelines and product lists. Finding one answer means opening the right file and scrolling through it. A public chatbot cannot help: it has never seen these documents, and they often should not leave the company.

## How

![Documents are organised by topic; a question is answered from the most relevant passages, with their sources](/diagrams/rag-how.svg)

Documents are grouped by topic, such as technical manuals or a product catalogue. When someone asks a question, the assistant searches in two ways at once: by meaning, and by exact words. It combines both, picks the most relevant passages and lets a local AI model write the answer from those passages only, with the file and page or row next to it. When the documents do not contain the answer, the model is told to say so.

Everything runs locally, so no document leaves the machine.

- Built in Python with a local AI model, a web interface and an automated test suite.

## What

![Two search methods compared: combined search worked best on documents, exact-word search on product lists](/diagrams/rag-what.svg)

I did not assume which search works best; I measured it. On 21 test questions about public security guidelines and a list of 2,607 cars, I checked how often the right evidence came up in the top three results.

<div class="stats">
  <div class="stat"><span class="stat-value">55%</span><span class="stat-label">of the needed evidence found in documents with combined search, vs 28% by meaning alone</span></div>
  <div class="stat"><span class="stat-value">78%</span><span class="stat-label">of top results were the right records in the car list, with exact-word search</span></div>
  <div class="stat"><span class="stat-value">~1 s</span><span class="stat-label">extra per question for AI re-ranking, without a gain on documents</span></div>
</div>

No single method won everywhere. Combined search was best for documents, exact-word search for structured lists, and an extra AI re-ranking step cost time without helping on documents. The test was small, so the differences are a direction, not a final verdict.
