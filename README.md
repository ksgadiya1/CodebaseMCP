# CodebaseMCP
# Codebase Intelligence MCP Server

An MCP server for analyzing codebases, identifying architectural patterns, and suggesting improvements.

## Features

- **scan_project**: Analyze project structure and architecture.
- **explain_file**: Explain a file and its responsibilities.
- **trace_feature**: Trace feature flow across files.
- **find_issues**: Detect code quality and architectural issues.
- **refactor_suggestions**: Suggest refactors for a file.

## Installation

```bash
npm install
```

## Running

```bash
npm start
```

## Integration with LM Studio

Add the following to your LM Studio MCP configuration:

```json
{
  "codebase-intelligence": {
    "command": "node",
    "args": ["d:/projects/codebaseMCP/server.js"]
  }
}
```
