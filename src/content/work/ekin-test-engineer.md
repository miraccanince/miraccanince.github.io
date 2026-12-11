---
title: "Test Engineer for smart city IoT platforms"
summary: "Automated testing for platforms that connect devices across a city, so every release keeps working from the device to the screen."
context: "Ekin Smart City Solutions · Sep 2024 - Sep 2025"
stack: ["Python", "Playwright", "Selenium", "CAN", "Ethernet"]
order: 2
kind: "experience"
cover: "/diagrams/ekin-how.svg"
---

## Why

![Ekin devices such as Ekin Spotter, Box Spotter and X Spotter send data over the network into a platform and onto the dashboards police and cities use](/diagrams/ekin-why.svg)

Ekin builds AI traffic enforcement and smart city devices, such as Ekin Spotter, Box Spotter and X Spotter: units in the street that read licence plates, detect speed and violations, and collect traffic data for police and cities. That data travels from the device, over the network, into a platform and onto a screen, and it has to arrive correctly at every step.

With large deployments, every new release of the platform can break something that worked before, somewhere in that chain. Checking all of it by hand before each release is slow and easy to get wrong.

## How

![Two kinds of automated tests: Python suites with Playwright and Selenium test the platform the way a user would, and data-flow checks verify messages from devices over CAN and Ethernet](/diagrams/ekin-how.svg)

I built Python test automation suites with Playwright and Selenium that use the platforms the way a person would: log in, open a view, check that the right data appears. They cover both new functions and regression, the things that already worked and must keep working.

Below the screen, I validated the data flows themselves: that messages from the devices over CAN and Ethernet arrive complete and correct in the platform.

## What

![The release gate: a new build runs the automated regression suite; if it passes it can be released, if not it goes back to the developers with the failing test](/diagrams/ekin-what.svg)

Regression testing moved from repeated manual checks to automated suites that run the same way every time, across large-scale IoT deployments. A failing test points to the exact step that broke, so developers know where to look.

This is where I learned to treat a test suite as part of the product. I now do the same for AI agents: fixed test cases, run on every change, so a new version is only trusted once it has been measured.
