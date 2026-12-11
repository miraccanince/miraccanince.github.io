---
title: "Multi-domain document assistant"
summary: "Answers questions over PDFs and spreadsheets from several domains, fully local, with the source page or row behind every answer."
context: "Personal project, 2026"
stack: ["Python", "ChromaDB", "BM25", "Ollama", "FastAPI", "Streamlit", "Docker"]
order: 5
cover: "/diagrams/rag-how.svg"
links:
  - label: "Code on GitHub"
    url: "https://github.com/miraccanince/multi-domain-rag"
---

## Why

Technical manuals and product catalogs live in PDFs and spreadsheets that a general chat model cannot see, and often should not leave the company. People still need quick answers from them, and they need to know which page or row an answer came from.

## How

![Documents are indexed per domain; a question goes through a cache, hybrid search and an optional rerank before a local model answers with sources](/diagrams/rag-how.svg)

Each folder of documents is a domain. PDFs are split into chunks that keep their file and page, and every spreadsheet row becomes its own record. A question can be asked in one domain or across all of them.

Search combines meaning-based vector search with keyword search (BM25), and merges both lists. A local model can rerank the results, then answers only from the retrieved text and lists its sources. The model is told to say so when the answer is not in the documents. Embeddings, search and the model all run locally, so no document text is sent to an external service.

- Python, ChromaDB, sentence-transformers, BM25, a local model through Ollama, FastAPI and Streamlit.
- Docker image published by CI, 230 tests, user accounts and a cache for repeated questions.

## What

![Recall at 3 on technical documents: hybrid 0.55, BM25 0.45, vector 0.28](/diagrams/rag-what.svg)

I measured retrieval on 25 questions with hand-written evidence: 15 about four public NIST security documents (253 pages) and 6 about 2,607 EPA vehicle records. Each search setup was compared on the same questions.

<div class="stats">
  <div class="stat"><span class="stat-value">0.55</span><span class="stat-label">hybrid recall@3 on documents, vs 0.45 keyword and 0.28 vector</span></div>
  <div class="stat"><span class="stat-value">0.78</span><span class="stat-label">keyword precision@3 on vehicle rows, the best setup there</span></div>
  <div class="stat"><span class="stat-value">~1 s</span><span class="stat-label">added by reranking, without better recall on documents</span></div>
</div>

The measurement changed the conclusion: no single setup wins everywhere. Hybrid search found the most evidence in documents, keyword search was clearly best on short structured records, and reranking with a small model added a second per question without helping on documents. This is one run on a small question set, so most gaps are within noise.
