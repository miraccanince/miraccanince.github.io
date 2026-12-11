---
title: "Test Engineer for the Volkswagen ID.4"
summary: "Two test projects on the ID.4 infotainment system, with results presented directly to Volkswagen as function owner."
context: "Jservice GmbH · Sep 2022 - Aug 2024"
stack: ["Python", "API test automation", "Vector CANoe", "CAN", "HIL testing"]
order: 3
kind: "experience"
cover: "/diagrams/vw-how.svg"
---

## Why

A modern car like the Volkswagen ID.4 runs on many small computers, each built by a different supplier and all talking to each other. One part can work perfectly on its own and still fail inside the car: a screen shows the wrong state, or a function does not start.

Every software update has to work as one car. The later a problem is found, the more expensive it is to fix, because more suppliers and more parts of the car are involved.

![A car is many small computers from different suppliers, connected by one internal network; every update has to work as one car](/diagrams/vw-why.svg)

## How

![Two test projects: automated checks of the infotainment web interface, and tests of how the infotainment unit talks to a simulated car on a test bench](/diagrams/vw-how.svg)

I worked on two test projects for the ID.4 infotainment system, the unit behind the car's screen, media and settings.

**1. Automated checks of the web interface.** I wrote Python test scripts that check the infotainment web interface automatically. The same checks run on every release, instead of someone repeating them by hand.

**2. Communication with the rest of the car.** We put the real infotainment unit on a test bench and simulated the rest of the car in software (Vector CANoe). Every message between the two was then checked automatically, so problems were found without needing a complete car.

## What

![The release loop: a new release is tested, the report goes to Volkswagen, other service providers fix the issues, and the next release is tested again](/diagrams/vw-what.svg)

As function owner I presented the test reports directly to Volkswagen and coordinated with the other service providers until issues were resolved, release after release.

Two habits from these two years shape how I build AI today. Explain technical results to the people who decide on them. And never trust a system you have not measured, which is why I test my agents against fixed cases and let code, not the model, decide anything that has to be exactly right.
