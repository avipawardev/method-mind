import type { IncomingMessage, ServerResponse } from "node:http";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { handleApi } from "./server/api.ts";

function api(): Plugin {
  return {
    name: "keystone-api",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = (req.url ?? "/").split("?")[0] ?? "/";
        if (path !== "/health" && !path.startsWith("/api/")) {
          next();
          return;
        }
        void handleApi(req as IncomingMessage, res as ServerResponse)
          .then((handled) => {
            if (!handled) next();
          })
          .catch((error: unknown) => {
            console.error(error instanceof Error ? error.message : "Request failed.");
            if (!res.headersSent) {
              res.statusCode = 500;
              res.end("Request failed.");
            }
          });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), api()],
});
