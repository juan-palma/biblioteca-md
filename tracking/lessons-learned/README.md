# Lessons Learned

## Purpose

Formal system for capturing, recording, and applying lessons from errors, failures, and unexpected behaviors discovered during the project lifecycle.

## Process

### When to create a lesson

- An error was fixed but its root cause reveals a gap in our process, governance, or checks
- A pattern that worked well should be preserved for future use
- An assumption proved wrong and affected delivery
- A tool, library, or approach behaved unexpectedly

### How to create a lesson

1. Use the `/lesson` command in Claude Code, OR
2. Manually create a file using the template below

### File naming

`YYYY-MM-DD-brief-description.md`

Example: `2026-03-24-env-vars-not-validated-at-startup.md`

### After creating a lesson

1. Evaluate if a governance rule, gate check, or agent guide should be updated
2. If yes, propose the update and record the change
3. Update `docs/dev/00_logbook.md` with a brief reference
4. If the lesson applies to all projects, propose promotion to shared governance

## Promotion to Master Template

Lessons that are generic enough to prevent the same error in future projects should be promoted:

1. Copy the lesson to the master template's `tracking/lessons-learned/`
2. Update the relevant governance or guide document
3. Increment the template version in `VERSION.md`
