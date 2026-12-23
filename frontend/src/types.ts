/** Shared frontend types aligned with docs/API_CONTRACT.md. */

export type Position = {
  x: number;
  y: number;
};

export type RobotStatus = "idle" | "moving" | "paused" | "offline";

export type Robot = {
  id: string;
  position: Position;
  status: RobotStatus;
  currentTaskId: string | null;
};

export type TaskStatus = "pending" | "assigned" | "in_progress" | "completed" | "failed";

export type Task = {
  id: string;
  pickup: Position;
  dropoff: Position;
  status: TaskStatus;
  assignedRobotId: string | null;
};

export type SimulationStatus = "stopped" | "running" | "paused" | "completed" | "error";

export type SimulationState = {
  status: SimulationStatus;
  tick: number;
  robots: Robot[];
  tasks: Task[];
};
