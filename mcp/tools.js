export const tools = [
  {
    name: "scan_project",
    description: "Analyze project structure and architecture",
    inputSchema: {
      type: "object",
      properties: {
        rootPath: { type: "string" }
      },
      required: ["rootPath"]
    }
  },
  {
    name: "explain_file",
    description: "Explain a file and its responsibilities",
    inputSchema: {
      type: "object",
      properties: {
        filePath: { type: "string" }
      },
      required: ["filePath"]
    }
  },
  {
    name: "trace_feature",
    description: "Trace feature flow across files",
    inputSchema: {
      type: "object",
      properties: {
        keyword: { type: "string" }
      },
      required: ["keyword"]
    }
  },
  {
    name: "find_issues",
    description: "Detect code quality and architectural issues",
    inputSchema: {
      type: "object",
      properties: {
        rootPath: { type: "string" }
      },
      required: ["rootPath"]
    }
  },
  {
    name: "refactor_suggestions",
    description: "Suggest refactors for a file",
    inputSchema: {
      type: "object",
      properties: {
        filePath: { type: "string" }
      },
      required: ["filePath"]
    }
  }
];
