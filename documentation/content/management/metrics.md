---
icon: lucide/chart-line
---

<!-- markdownlint-disable MD033 -->

# Project Measurement and Metrics

Software measurement connects project activities to objective decision-making. Following the Practical Software Measurement (PSM) framework and ISO/IEC 15939 measurement process, this page provides a quantitative view of development progress, code stability, and workload distribution.

## Measurement Scope and Filters

<span class="md-typeset-planned">Configure the observation window and tracked authors for this project:</span>

- **Start Date:** <span class="md-typeset-planned">2026-01-01</span>
- **End Date:** <span class="md-typeset-planned">Current (HEAD)</span>

### Tracked Contributors

| Contributor | Visual Identifier | Graph Series | Commit History |
| :--- | :--- | :--- | :--- |
| <img src="https://avatars.githubusercontent.com/u/51831435?v=4" width="24" height="24" style="border-radius: 50%; vertical-align: middle; margin-right: 6px;" alt="BeyondMagic avatar"> **BeyondMagic** | <span style="display:inline-block;width:12px;height:12px;border-radius:50%;background-color:#A55BFF;vertical-align:middle;margin-right:4px;"></span> `#A55BFF` | Series 1 (Violet) | [View Commits](https://github.com/BeyondMagic/swe-template/commits?author=BeyondMagic) |
| <img src="https://avatars.githubusercontent.com/in/15368?v=4" width="24" height="24" style="border-radius: 50%; vertical-align: middle; margin-right: 6px;" alt="github-actions[bot] avatar"> **github-actions[bot]** | <span style="display:inline-block;width:12px;height:12px;border-radius:50%;background-color:#64748B;vertical-align:middle;margin-right:4px;"></span> `#64748B` | Series 2 (Slate) | [View Commits](https://github.com/BeyondMagic/swe-template/commits?author=github-actions%5Bbot%5D) |

## Code Activity and Churn

These measures track development cadence and code volume changes across the project timeline.

### Commit Velocity

Measures the number of commits submitted by each contributor across successive milestones or time intervals.

```mermaid
--8<-- "management/commit-velocity.mmd"
```

<span class="md-typeset-planned">Placeholder chart: replace with project-specific commit series per contributor.</span>

### Code Additions

Measures the volume of new lines introduced by each author over the observation period. Spikes in additions often coincide with initial feature scaffolding.

```mermaid
--8<-- "management/code-additions.mmd"
```

<span class="md-typeset-planned">Placeholder chart: replace with lines added per contributor extracted from version control.</span>

### Code Deletions

Measures lines removed by each author. Consistent deletions alongside additions indicate refactoring and technical debt reduction rather than pure accretion.

```mermaid
--8<-- "management/code-deletions.mmd"
```

<span class="md-typeset-planned">Placeholder chart: replace with lines deleted per contributor extracted from version control.</span>

## Workload and Responsibility

This section monitors task distribution across contributors to ensure balanced ownership and prevent single points of failure.

### Assigned Issues by Contributor

Measures the quantity of tasks or issue tickets assigned to each team member.

```mermaid
--8<-- "management/assigned-issues.mmd"
```

<span class="md-typeset-planned">Placeholder chart: replace with active or closed issue counts per contributor.</span>

## Automation Strategy

These metrics are structured for automated generation:

1. **Git Data Extraction:** A Python script can parse `git log --numstat` between the configured start and end dates, calculating commit counts and line diffs per author.
2. **Deterministic Styling:** Each contributor username maps to a deterministic hex color, ensuring visual consistency across all charts.
3. **CI Pipeline Integration:** The extraction script can run during automated documentation builds or on git commit hooks, keeping the Mermaid charts or rendered SVG artifacts up to date without manual editing.
