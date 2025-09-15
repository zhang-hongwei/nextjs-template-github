<!-- AI_CONTEXT: system-prompt; for Claude-only; do not edit by hand -->

# CLAUDE.md

This document serves as a shared guideline for all team members when using Claude Code in this repository.

## Tech Stack

read .claude/rules/project-introduce.md

## Directory Structure

read .claude/rules/project-structure.md

## Development

### Git Workflow

- use rebase for git pull
- git commit message should prefix with gitmoji
- git branch name format example: tj/feat/feature-name
- use .github/PULL_REQUEST_TEMPLATE.md to generate pull request description

### Package Management

- Use `pnpm` as the primary package manager for dependency management

### TypeScript Code Style Guide

see .claude/rules/typescript.md

### Modify Code Rules

- **Code Language**:
  - For files with existing Chinese comments: Continue using Chinese to maintain consistency
  - For new files or files without Chinese comments: MUST use American English.
    - eg: new react tsx file and new test file
- Conservative for existing code, modern approaches for new features

### Testing

Testing work follows the Rule-Aware Task Execution system above.

- **Required Rule**: `.claude/rules/testing-guide/testing-guide.md`
- **Command**:
  - web: `pnpm test --run --silent '[file-path-pattern]'`

**Important**:

- wrapped the file path in single quotes to avoid shell expansion
- Never run `pnpm test` without specific patterns, this will run all tests and cost about 10mins
- If try to fix the same test twice, but still failed, stop and ask for help.

### Typecheck

- use `pnpm type-check` to check type errors.


## Rules Index

Some useful rules of this project. Read them when needed.

**IMPORTANT**: All rule files referenced in this document are located in the `.claude/rules/` directory. Throughout this document, rule files are referenced by their filename only for brevity.

### 📋 Complete Rule Files

**Core Development**

- `backend-architecture.md` - Three-layer architecture, data flow
- `react-component.md` - MUI components usage

**State & UI**

- `zustand-slice-organization.md` - Store organization
- `zustand-action-patterns.md` - Action patterns

**Testing & Quality**

- `testing-guide/testing-guide.md` - Test strategy, mock patterns
- `code-review.md` - Review process and standards
