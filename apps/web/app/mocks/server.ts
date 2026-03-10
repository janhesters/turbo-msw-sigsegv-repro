import type { RequestHandler } from "msw";
import { http, passthrough } from "msw";
import type { SetupServer } from "msw/node";
import { setupServer } from "msw/node";

import type { UnhandledRequestCallback } from "msw";

const REMIX_DEV_PING = new URL(
  process?.env?.REMIX_DEV_ORIGIN ?? "http://test-origin",
);
REMIX_DEV_PING.pathname = "/ping";

const remixPingHandler = http.post(REMIX_DEV_PING.href, () => passthrough());

const onUnhandledRequest: UnhandledRequestCallback = (request) => {
  if (new URL(request.url).href.startsWith("http://localhost")) {
    return;
  }

  console.warn(
    "[MSW] Warning: captured a request without a matching request handler:\n\n",
    `  • ${request.method} ${new URL(request.url).href}\n\n`,
    "If you still wish to intercept this unhandled request, please create a request handler for it.\n",
  );
};

declare global {
  var __MSW_SERVER: SetupServer | undefined;
}

function setup(handlers: RequestHandler[]) {
  const server = setupServer(remixPingHandler, ...handlers);
  globalThis.__MSW_SERVER = server;
  return server;
}

function start(server: SetupServer) {
  server.listen({ onUnhandledRequest });
  console.info("🔶 MSW mock server running ...");

  process.once("SIGINT", () => {
    globalThis.__MSW_SERVER = undefined;
    server.close();
  });

  process.once("SIGTERM", () => {
    globalThis.__MSW_SERVER = undefined;
    server.close();
  });
}

function restart(server: SetupServer, handlers: RequestHandler[]) {
  console.info("🔶 Shutting down MSW Mock Server ...");
  server.close();

  console.info("🔶 Attempting to restart MSW Mock Server ...");
  start(setup(handlers));
}

export function startMockServer(handlers: RequestHandler[]) {
  const persistedServer = globalThis.__MSW_SERVER;

  if (persistedServer === undefined) {
    start(setup(handlers));
  } else {
    restart(persistedServer, handlers);
  }
}
