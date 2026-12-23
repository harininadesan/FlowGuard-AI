# FlowGuard-AI

FlowGuard-AI is a hackathon project for coordinating robots and tasks in a
warehouse simulation. This repository starts with a shared folder structure
and data contract; application behavior will be added by the team later.

## Four backend modules

- **`main.py`** — backend entry point and, later, the API/application wiring.
- **`simulation.py`** — simulation lifecycle and warehouse state updates.
- **`pathfinding.py`** — route planning for robots moving through the warehouse.
- **`models.py`** — shared backend data models for positions, robots, tasks, and
  simulation state.

The **frontend** in `frontend/` will present and interact with this state. The
preliminary shared shapes are documented in [docs/API_CONTRACT.md](docs/API_CONTRACT.md),
and team branch practices are in [docs/INTEGRATION_GUIDE.md](docs/INTEGRATION_GUIDE.md).

## Initial setup

No application dependencies or runtime commands are configured yet. Coordinate
module interfaces using the API contract before adding implementation.
