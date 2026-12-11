---
title: "Test Engineer for the Volkswagen ID.4"
summary: "Testing how the ID.4's software works together across control units, and presenting the results directly to Volkswagen as function owner."
context: "Jservice GmbH · Sep 2022 - Aug 2024"
stack: ["Python", "API test automation", "Vector CANoe", "HIL testing", "CAN bus", "Automotive Ethernet"]
order: 3
kind: "experience"
cover: "/diagrams/vw-how.svg"
---

## Why

An electric car like the Volkswagen ID.4 is a network of control units (ECUs), built by different suppliers, that talk to each other over CAN bus and Ethernet. Each unit can work on its own and still fail as part of the car: a message arrives late, a screen shows the wrong state, a function does not start.

Every software release has to work as one system. The later a fault is found in a release cycle, the harder it is to fix, because more suppliers and more parts of the car are involved.

![A car is a network of control units from different suppliers, connected over CAN bus and Ethernet; one release has to work as one system](/diagrams/vw-why.svg)

## How

![Test setup: Python tests call the infotainment API directly and drive Vector CANoe, which talks to the real control unit over CAN bus and Ethernet while the rest of the car is simulated; results flow into a test report](/diagrams/vw-how.svg)

Integration testing happens on a hardware-in-the-loop (HIL) bench: the real control unit sits on the bench, and the rest of the car is simulated around it. With Vector CANoe I sent and checked the messages on CAN bus and Ethernet, and verified that the units worked together as the car expects.

I also built Python test automation for the infotainment system's API: the tests call the API directly, check every response, and run the same way on every ID.4 release instead of being repeated by hand.

## What

![The release loop: a new release is tested, the report goes to Volkswagen, other service providers fix the issues, and the next release is tested again](/diagrams/vw-what.svg)

As function owner I presented the test reports directly to Volkswagen and coordinated with the other service providers until issues were resolved, release after release.

Two habits from these two years shape how I build AI today. Explain technical results to the people who decide on them. And never trust a system you have not measured, which is why I test my agents against fixed cases and let code, not the model, decide anything that has to be exactly right.
