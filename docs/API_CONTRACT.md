# Preliminary API Contract

This document defines the initial shared data shape for the frontend and
backend. It is a coordination contract, not an implemented API. JSON objects
use camelCase property names.

## Common conventions

- IDs are non-empty strings and are unique within their resource type.
- Positions use zero-based integer grid coordinates: `x` increases to the
  right and `y` increases downward.
- The warehouse grid has a positive integer `width` and `height`. Valid
  positions satisfy `0 <= x < width` and `0 <= y < height`.
- Timestamps, when introduced by an endpoint, should use ISO 8601 UTC strings.

## Warehouse position

```json
{
  "x": 2,
  "y": 4
}
```

TypeScript: `Position` in `frontend/src/types.ts`.

## Robot

```json
{
  "id": "robot-1",
  "position": { "x": 2, "y": 4 },
  "status": "idle",
  "currentTaskId": null
}
```

- `status`: `idle`, `moving`, `paused`, or `offline`.
- `currentTaskId`: task ID, or `null` when no task is assigned.

## Task

```json
{
  "id": "task-1",
  "pickup": { "x": 1, "y": 2 },
  "dropoff": { "x": 5, "y": 3 },
  "status": "pending",
  "assignedRobotId": null
}
```

- `status`: `pending`, `assigned`, `in_progress`, `completed`, or `failed`.
- `assignedRobotId`: robot ID, or `null` before assignment.

## Simulation status

```json
{
  "status": "running",
  "tick": 12,
  "robots": [],
  "tasks": []
}
```

- `status`: `stopped`, `running`, `paused`, `completed`, or `error`.
- `tick`: non-negative integer simulation step.
- `robots` and `tasks` contain objects matching the shapes above.

The corresponding TypeScript types live in `frontend/src/types.ts`; backend
models in `backend/models.py` should follow the same field names, value sets,
and nullability. Endpoint paths and error formats are intentionally left for
the team to agree on during implementation.
