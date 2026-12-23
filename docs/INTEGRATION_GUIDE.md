# Integration Guide

Use the shared repository as the source of truth. Keep the default branch
stable, work in small commits, and avoid committing generated files or local
environment configuration.

## Suggested ownership

1. **Backend/API** — `backend/main.py`, API wiring, and `backend/requirements.txt`.
2. **Simulation** — `backend/simulation.py`.
3. **Pathfinding and models** — `backend/pathfinding.py` and `backend/models.py`.
4. **Frontend and integration** — `frontend/` and coordination of the shared
   contract in `docs/API_CONTRACT.md`.

Ownership is a starting point; agree as a team before changing another
developer's module.

## Branch workflow

1. Start from the latest default branch and create a focused branch, for
   example `feature/simulation`, `feature/pathfinding`, or `feature/frontend`.
2. Make changes only for the agreed module and update directly related
   documentation or contract types.
3. Commit coherent changes with descriptive messages and push the branch.
4. Open a pull request against the default branch. Explain the change and
   mention any contract or dependency updates.
5. Ask at least one teammate to review. Resolve discussion and verify the
   agreed checks before merging.
6. Merge one reviewed pull request at a time. Rebase or merge the latest
   default branch into long-running branches to reduce conflicts.
7. After merging, update local branches from the default branch and remove
   obsolete feature branches.

## Coordinating interfaces

- Treat `docs/API_CONTRACT.md` as the shared agreement for robot, task, position,
  and simulation data.
- Discuss contract changes before implementing them in either frontend or
  backend; update both sides in the same pull request when practical.
- Keep each pull request narrow, and coordinate overlapping edits directly
  rather than silently replacing another module's changes.
- Keep secrets, `.env` files, virtual environments, dependency caches, and
  build outputs out of commits.
