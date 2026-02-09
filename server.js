import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { tools } from "./mcp/tools.js";
import { handleToolCall } from "./mcp/handlers.js";

const server = new Server(
  {
    name: "codebase-intelligence",
    version: "1.0.0"
  },
  {
    capabilities: {
      tools: {}
    }
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  return handleToolCall(request);
});

const transport = new StdioServerTransport();
await server.connect(transport);
