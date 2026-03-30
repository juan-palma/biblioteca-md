Transition to a new project phase.

1. Run a gate-check on the current stage
2. If the gate passes, update `.sessions/current-session.md` with the new stage
3. Create or verify the phase document exists in `docs/dev/`
4. List the minimum artifacts required for the new stage (from `.agents/project-artifact-requirements.md`)
5. Identify which artifacts already exist and which need creation
6. Propose the work plan for the new phase

Do not proceed if the gate fails. Report what is missing.
