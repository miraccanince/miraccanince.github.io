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

With many devices in use, every new version of the platform can break something that worked before. Checking all of it by hand before each release is slow and easy to get wrong.

## How

![Two kinds of automated tests: scripts that use the platform the way a person would, and checks that the data sent by the devices arrives complete and correct](/diagrams/ekin-how.svg)

I built two kinds of automated tests.

**1. The platform, as people use it.** Python test scripts that click through the platform the way a person would: log in, open a page, check that the right data appears. They cover new features and everything that already worked and must keep working.

**2. The data from the devices.** Checks that the data sent by the devices arrives in the platform complete and correct.

## What

![The release gate: every new version runs the same automated tests; if they pass it can be released, if not it goes back to the developers with the failing step](/diagrams/ekin-what.svg)

Repeated manual checks became automated tests that run the same way on every new version. When a test fails, it shows the exact step that broke, so developers know where to look.

This is where I learned to treat tests as part of the product. I now do the same for AI agents: fixed test cases, run on every change, so a new version is only trusted once it has been measured.
