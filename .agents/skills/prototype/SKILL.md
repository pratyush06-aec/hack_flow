---
name: prototype
description: Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model or logic feels right, or explore what a UI or component variant should look like.
---

# Prototype

A prototype is **throwaway code that answers a question**. The question decides the shape.

## Pick a branch

Identify which question is being answered, using the user's prompt, the surrounding code, or by asking if the user is around:

- **"Does this logic / state model feel right?"** → [LOGIC.md](LOGIC.md). Build a single shareable HTML file (free-play buttons plus tabbed guided walkthroughs) that pushes the state machine through cases that are hard to reason about on paper, and that a non-developer can drive.
- **"What should this page or route look like?"** → [UI.md](UI.md). Generate several radically different UI variations on a single route, switchable via a URL search param and a floating bottom bar.
- **"How should this specific component or interaction feel across variants?"** → [PICKER.md](PICKER.md). Build multiple genuinely different versions of a UI piece behind Emil Kowalski's visual variant picker so the user can flip through them live and promote the winner.

The branches produce very different artifacts, so getting this wrong wastes the whole prototype. If the question is genuinely ambiguous and the user isn't reachable, default to whichever branch better matches the surrounding code (a backend module → logic; a page or component → UI/variants) and state the assumption at the top of the prototype.

## Rules that apply to all branches

1. **Throwaway from day one, and clearly marked as such.** Locate the prototype code close to where it will actually be used so context is obvious, but name it so a casual reader can see it's a prototype, not production.
2. **Trivial to run.** Starts with one command or double-click. No thinking required to start it.
3. **No persistence by default.** State lives in memory.
4. **Skip the polish.** No unit tests, no error handling beyond what makes the prototype _runnable_, no premature abstractions. The point is to learn something fast.
5. **Surface the state.** Render the relevant state so the user can see what changed.
6. **Capture it when done.** Fold any validated decision into the real code, then capture the prototype as a primary source.
