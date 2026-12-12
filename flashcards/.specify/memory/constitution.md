# Flashcards Constitution

## Core Principles

### I. Static Single-Page App

- The app MUST be a single page made only of static files.
- The app MUST NOT have or depend on a backend: no server code, serverless functions, database
  or runtime API.
- The app MUST be deployable on Netlify as static files.

Rationale: static files are the smallest thing that can be hosted, and there is no server to run.

### II. Simplicity First

- The goal is to meet the feature spec's acceptance criteria, not polish.
- Every piece of work MUST trace to an acceptance criterion or to a rule in this constitution.
- Features, abstractions and visual refinements that no criterion requires MUST NOT be added.
- When two approaches both meet the criteria, the simpler one MUST be chosen.

Rationale: effort beyond the acceptance criteria adds cost without serving the goal.

### III. Responsive by Default

- Every feature MUST be fully usable at a 375px wide mobile viewport and at desktop width.
- Content MUST NOT overflow horizontally at either size.

Rationale: mobile and desktop are both required targets, so neither is an afterthought.

## Technical Constraints

- Any dependency or build step MUST be justified in the plan by a criterion it helps meet.
- If a build step is used, its output MUST be static files that Netlify can serve.

## Development Workflow

- The spec MUST state testable acceptance criteria before planning starts.
- A feature is done when every acceptance criterion has been checked in a browser, at 375px and at
  desktop width. Work stops there.

## Governance

- This constitution takes precedence over other project practices.
- Amendments are made by editing this file, with the project owner's approval, a version bump and
  an updated amendment date.
- Versioning follows semantic versioning: MAJOR for removing or redefining a principle, MINOR for
  adding a principle or section, PATCH for clarifications.
- Each plan MUST be checked against these principles. Any violation MUST be removed or justified in
  the plan.

**Version**: 1.0.0 | **Ratified**: 2026-12-12 | **Last Amended**: 2026-12-12
