---
title: "Predictive maintenance with alerts people can trust"
summary: "Predicts machine failures from sensor and software data, and explains every alert so operators know why it fired."
context: "Independent project, 2026"
stack: ["Python", "XGBoost", "SHAP", "FastAPI", "PostgreSQL", "Ollama", "Docker"]
order: 6
tags: ["Machine Learning"]
cover: "/diagrams/pm-how.svg"
links:
  - label: "Code on GitHub"
    url: "https://github.com/miraccanince/predictive-maintenance-ml"
---

## Why

Factories monitor their machines to catch failures before they happen. The problem is that most monitoring systems raise too many false alarms. After a while operators stop looking at them, and then a real failure gets missed, not because the system missed it, but because nobody trusted the alert.

Failures are also rare. In this data there is about one failure for every eighteen normal readings, so a model can look accurate just by always saying "no failure". The goal was a model that catches most failures, keeps false alarms low, and tells the operator why each alert fired.

## How

![Sensor and software data are checked, turned into features, scored by the model, and every alert is explained](/diagrams/pm-how.svg)

A machine sends two kinds of data: physical readings such as temperature, torque, vibration and tool wear, and software signals such as error rates and response times. Code first checks every reading against physical limits, so a broken sensor is flagged instead of being taken for a failure. It then combines both kinds of data, for example errors that only appear when the machine is under heavy load.

The model is tested the way it would be used: trained on the past and evaluated once on later data it never saw. Every alert comes with the readings that pushed the prediction up, and a local AI model turns those into a short explanation. If the AI model is not available, a rule-based explanation is used instead.

- Python with XGBoost and SHAP, served through a REST API with PostgreSQL and a dashboard, all in Docker.

## What

![An alert with the failure risk, the readings that caused it and a plain-language explanation, plus a dashboard that tracks false alarms](/diagrams/pm-what.svg)

Each prediction is stored with its explanation. Operators can mark an alert as acknowledged or as a false alarm, and the dashboard tracks how many alerts turn out to be false over time, so the false-alarm problem is measured instead of guessed.

<div class="stats">
  <div class="stat"><span class="stat-value">87.2%</span><span class="stat-label">of failures caught on unseen later data</span></div>
  <div class="stat"><span class="stat-value">70.5%</span><span class="stat-label">of alerts were real failures</span></div>
  <div class="stat"><span class="stat-value">0.86</span><span class="stat-label">PR-AUC</span></div>
</div>

These results come from generated data for five simulated machines, not from a real factory. They show that the approach works end to end; real sensor data would be needed to say how well it predicts real failures.
