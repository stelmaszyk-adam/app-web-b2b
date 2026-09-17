import { authHandlers } from "./auth";
import { venueHandlers } from "./venues";
import { eventHandlers } from "./events";
import { pushHandlers } from "./push";
import { analyticsHandlers } from "./analytics";

export const handlers = [
  ...authHandlers,
  ...venueHandlers,
  ...eventHandlers,
  ...pushHandlers,
  ...analyticsHandlers,
];
