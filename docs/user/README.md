# User Documentation (Level 2)

## Audience
End users of the system - the people who USE the product, not build it.

## Purpose
Friendly, clear guides that explain what the system does and how to use it. No internal jargon, no architecture details, no decision history.

## Principles
- **Plain language** - write as if explaining to a smart non-technical person
- **Task-oriented** - organize by what users want to DO, not by system modules
- **Visual** - screenshots, diagrams, and examples whenever possible
- **Progressive** - start simple, add detail for advanced users
- **Interactive** - use .mdx when live examples add value

## Suggested Structure

```
docs/user/
  README.md              # This file
  getting-started.md     # First-time setup and orientation
  guides/                # Task-based how-to guides
    how-to-[task].md
  features/              # Feature explanations
    [feature-name].md
  faq.md                 # Frequently asked questions
  troubleshooting.md     # Common problems and solutions
```

## Writing Rules
- Use second person ("you can...", "click on...")
- One concept per section
- Include "what you'll need" before steps
- Include "what happens next" after steps
- Test instructions by following them literally
- Never reference internal code, classes, or technical architecture
