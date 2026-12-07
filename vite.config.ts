import type { IncomingMessage, ServerResponse } from "node:http";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { executeStudent, type RunCase } from "./server/execute.ts";

function runner(): Plugin {
  return {
    name: "keystone-runner",
    configureServer(server) {
      server.middlewares.use("/api/run", (req, res) => {
        void handleRun(req, res);
      });
    },
  };
}

async function handleRun(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.end("POST only");
    return;
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString("utf8")) as {
      language?: string;
      code?: string;
      tests?: RunCase[];
    };
    const result = await executeStudent(body.language ?? "", body.code ?? "", body.tests ?? []);
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify(result));
  } catch (error) {
    res.statusCode = 500;
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ results: [], logs: [], error: error instanceof Error ? error.message : "Runner failed." }));
  }
}

export default defineConfig({
  plugins: [react(), runner()],
});
