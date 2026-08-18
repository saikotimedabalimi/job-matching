# Design decisions

## 1. Why this design?

JobMatch AI is designed as a quiet, high-contrast product workspace rather than a generic AI SaaS page. Job discovery involves evaluating fit, so the visual language prioritizes readable hierarchy, deliberate detail, and a realistic dashboard over decorative imagery. A single lime accent anchors actions and match signals; restrained borders, mono labels, and dense-but-legible product cards give the interface a considered engineering/productivity feel.

The hero makes the product legible immediately: an individual resume is turned into a profile and then into sample recommendations. The supporting interaction makes that promise tangible without claiming a backend exists.

## 2. Trade-off

I prioritized a polished frontend product simulation over connecting a live resume-analysis API because this challenge evaluates frontend craft and product thinking. With another week, I would connect the upload flow to a real parser, persist candidate preferences, and add a dependable source-aware job ingestion layer.

## 3. AI usage

AI tools were used for brainstorming UI patterns, reviewing implementation approaches, and accelerating boilerplate generation. I personally reviewed the generated code, shaped the visual system and interaction behavior, verified responsive behavior, tested keyboard-oriented interactions, and removed unsupported claims. The product visualization and resume analysis remain demonstrations. The live job panel uses Remote OK’s public job feed, credits its source, opens source-provided listing URLs, and labels its in-browser keyword score as relevance rather than a verified hiring decision.
