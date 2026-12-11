---
title: "Test Engineer for the Volkswagen ID.4"
summary: "API test automation for the infotainment web interface and CAN communication tests in Vector CANoe, with results presented directly to Volkswagen as function owner."
context: "Jservice GmbH · Sep 2022 - Aug 2024"
stack: ["Python", "API test automation", "Vector CANoe", "CAN", "HIL testing"]
order: 3
kind: "experience"
cover: "/diagrams/vw-how.svg"
---

## Why

An electric car like the Volkswagen ID.4 is a network of control units (ECUs), built by different suppliers, that talk to each other over CAN bus and Ethernet. Each unit can work on its own and still fail as part of the car: a message arrives late, a screen shows the wrong state, a function does not start.

Every software release has to work as one system. The later a fault is found in a release cycle, the harder it is to fix, because more suppliers and more parts of the car are involved.

![A car is a network of control units from different suppliers, connected over CAN bus and Ethernet; one release has to work as one system](/diagrams/vw-why.svg)

## How

![Two test projects: Python automation for the API of the infotainment web interface, and CAN communication tests in Vector CANoe with a simulation of the rest of the car on a hardware-in-the-loop bench](/diagrams/vw-how.svg)

I worked on two test projects for the ID.4 infotainment system.

**1. API test automation.** I built a Python test suite for the API of the Volkswagen infotainment web interface. It calls the API directly, checks every response, and runs the same way on every release, instead of the checks being repeated by hand.

**2. CAN communication.** The infotainment unit talks to the rest of the car over CAN. On a hardware-in-the-loop (HIL) bench, the real infotainment unit sat on the bench, and we built a simulation of the other control units in Vector CANoe. CANoe then sent and checked the CAN messages between them, so we could verify the communication without a complete car.

## What

![The release loop: a new release is tested, the report goes to Volkswagen, other service providers fix the issues, and the next release is tested again](/diagrams/vw-what.svg)

As function owner I presented the test reports directly to Volkswagen and coordinated with the other service providers until issues were resolved, release after release.

Two habits from these two years shape how I build AI today. Explain technical results to the people who decide on them. And never trust a system you have not measured, which is why I test my agents against fixed cases and let code, not the model, decide anything that has to be exactly right.
