import type { RequestHandler } from "msw";
import type { SetupServer } from "msw/node";
import { setupServer } from "msw/node";

declare global {
  var __MSW_SERVER: SetupServer | undefined;
}

function setup(handlers: RequestHandler[]) {
  const server = setupServer(...handlers);
  globalThis.__MSW_SERVER = server;
  return server;
}

function start(server: SetupServer) {
  server.listen({
    onUnhandledRequest(request) {
      const url = new URL(request.url);
      if (url.hostname === "localhost") {
        return;
      }
      console.warn("[MSW] Unhandled:", request.method, url.href);
    },
  });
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
  server.close();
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
