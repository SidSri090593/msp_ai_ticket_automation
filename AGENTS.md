# Repository Guidelines

## Project Structure & Module Organization

This repository is currently a clean workspace with no committed source tree detected. As the project grows, keep the root focused on project metadata and place implementation files in predictable directories:

- `src/` for application or library code.
- `tests/` for automated tests that mirror `src/` structure.
- `assets/` or `public/` for static files such as images, fixtures, and sample data.
- `docs/` for design notes, usage guides, and longer project documentation.

Update this section when the first framework, package manager, or service layout is introduced.

## Build, Test, and Development Commands

No build or test commands are currently defined in this workspace. When adding tooling, document the canonical commands here and prefer package scripts or task aliases over ad hoc shell commands.

Examples to add when applicable:

- `npm install` - install JavaScript dependencies.
- `npm run dev` - start the local development server.
- `npm test` - run the test suite.
- `npm run lint` - run static analysis and formatting checks.

## Coding Style & Naming Conventions

Follow the conventions of the primary language or framework once selected. Until project tooling exists, use readable, conventional names and keep files organized by feature or responsibility. Prefer descriptive filenames such as `user-service.ts`, `data_loader.py`, or `CheckoutForm.jsx` over vague names such as `utils2` or `new_code`.

Add formatter and linter details here when configured, including indentation, line length, import ordering, and naming rules.

## Testing Guidelines

Place tests under `tests/` or alongside source files using the framework's standard naming pattern. Common examples include `*.test.ts`, `*.spec.ts`, `test_*.py`, or `*_test.go`.

Each feature change should include tests for expected behavior and important edge cases. If a change cannot be tested automatically yet, document the manual verification steps in the pull request.

## Commit & Pull Request Guidelines

No Git history is available in this workspace, so no repository-specific commit convention was detected. Use concise, imperative commit subjects, for example `Add login form validation` or `Fix CSV parsing for empty rows`.

Pull requests should include a short summary, test results, linked issues when relevant, and screenshots or recordings for visible UI changes. Keep PRs focused; separate unrelated refactors from behavior changes.

## Agent-Specific Instructions

Before editing, inspect the current tree and preserve user changes. Do not introduce build tools, dependencies, or broad restructuring unless the task requires it. When new project conventions appear, update this guide so future contributors can follow the actual workflow.
