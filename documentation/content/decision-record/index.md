---
icon: lucide/milestone
---

<!-- markdownlint-disable MD033 -->

# Decision Record

Technical, architectural, product, and design decisions, along with the reasoning behind them, are documented here.

## Recorded Decisions

| ID  | Date       | Decision                                           | Type                                                          | Status                                            |
| :-- | :--------- | :------------------------------------------------- | :------------------------------------------------------------ | :------------------------------------------------ |
| 000 | 2026-10-03 | [Template](./000-template.md)                      | -                                                             | <span class="label status accepted">Accepted</span> |
| 001 | -          | [Project Idea and Scope](./001-idea.md)            | <span class="label type product">Product</span>               | <span class="label status planned">Planned</span>   |
| 002 | -          | [License Selection](./002-license.md)              | <span class="label type strategy">Strategy</span>             | <span class="label status planned">Planned</span>   |
| 003 | 2026-10-18 | [Writing Style](./003-writing-style.md)            | <span class="label type social">Social</span>                 | <span class="label status proposed">Proposed</span> |
| 004 | -          | [Project Name](./004-name.md)                      | <span class="label type product">Product</span>               | <span class="label status planned">Planned</span>   |
| 005 | 2026-10-18 | [Quality Factors](./005-quality-factors.md)        | <span class="label type architecture">Architecture</span>     | <span class="label status proposed">Proposed</span> |
| 006 | -          | [Requirements](./006-requirements.md)              | <span class="label type product">Product</span>               | <span class="label status planned">Planned</span>   |
| 007 | -          | [Architecture](./007-architecture.md)              | <span class="label type architecture">Architecture</span>     | <span class="label status planned">Planned</span>   |
| 008 | 2026-10-18 | [AI Usage Policy](./008-ai-usage.md)               | <span class="label type social">Social</span>                 | <span class="label status proposed">Proposed</span> |
| 009 | -          | [Visual Identity and UI](./009-visual-identity.md) | <span class="label type design">Design</span>                 | <span class="label status planned">Planned</span>   |
| 010 | -          | [UX Paradigm and Flows](./010-ux-paradigm.md)      | <span class="label type design">Design</span>                 | <span class="label status planned">Planned</span>   |
| 011 | -          | [Testing Strategy](./011-testing-strategy.md)      | <span class="label type operational">Operational</span>       | <span class="label status planned">Planned</span>   |
| 012 | -          | [CI/CD and Tooling](./012-ci-cd-and-tooling.md)    | <span class="label type operational">Operational</span>       | <span class="label status planned">Planned</span>   |

<!--
For LLMs, agents, and contributors: not every Recorded Decision is needed for every project. For example, CLI libraries do not need UI design records; mark inapplicable records as Rejected after confirming with the user.
-->

## Legend

### Status

- <span class="label status planned">Planned</span>: template of a decision record before project-specific changes;
- <span class="label status proposed">Proposed</span>: the decision is under discussion or drafted as a template default and has not been finalized yet;
- <span class="label status accepted">Accepted</span>: the decision has been made and is being implemented;
- <span class="label status rejected">Rejected</span>: the decision was considered or found inapplicable and was not chosen;
- <span class="label status deprecated">Deprecated</span>: the decision was once accepted but is no longer in use or recommended.

### Type

- <span class="label type architecture">Architecture</span>: decisions covering databases, file and folder organization, code structure, diagrams, or system boundaries;
- <span class="label type social">Social</span>: decisions covering communication style, human and AI interaction rules, team agreements, or contribution standards;
- <span class="label type design">Design</span>: decisions covering user interface style, user experience flows, interaction paradigms, or design tooling;
- <span class="label type product">Product</span>: decisions covering project purpose, naming, scope, target audience, feature prioritization, or roadmap;
- <span class="label type security">Security</span>: decisions covering compliance, risk acceptance criteria, data retention policies, or security trade-offs;
- <span class="label type operational">Operational</span>: decisions covering deployment pipelines, hosting strategies, monitoring, or operational tooling;
- <span class="label type strategy">Strategy</span>: decisions covering licensing, business models, competitive positioning, or vendor selection.
