# OpenForge

**Enterprise AI Agent Orchestration Platform**

<div align="center">

[![Star on GitHub](https://img.shields.io/github/stars/38970693/OpenForge?style=for-the-badge&logo=github&color=gold)](https://github.com/38970693/OpenForge)
[![MIT License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-Plugin-D97757?style=for-the-badge&logoColor=white&logo=anthropic)](https://github.com/38970693/OpenForge)

</div>

OpenForge is an enterprise-grade multi-agent orchestration platform that transforms how teams build, deploy, and coordinate AI agents at scale. Built for developers who demand reliability, intelligence, and seamless integration.

## Core Features

| Feature | Description |
|---------|-------------|
| **60+ Specialized Agents** | Pre-built roles for architecture, security, testing, and full-stack development |
| **Swarm Intelligence** | Hierarchical and mesh topologies for coordinated multi-agent execution |
| **MCP Server** | Connect to 300+ tools via the Model Context Protocol |
| **Self-Learning Hooks** | 17 event hooks with neural pattern training (SONA, EWC++) |
| **AgentDB Vector Memory** | HNSW-indexed semantic search (150x-12,500x faster) |
| **Fault-Tolerant Consensus** | Byzantine fault-tolerant coordination with Raft/Gossip strategies |

## Quick Start

```bash
# Install CLI
npm install -g @openforge/cli

# Initialize project
openforge init

# Spawn an agent
openforge agent spawn --type coder
```

## Architecture

```
User --> OpenForge (CLI/MCP) --> Router --> Swarm --> Agents --> Memory --> LLM Providers
                          ^                           |
                          +---- Learning Loop <-------+
```

## Tech Stack

- TypeScript / Node.js
- AgentDB (Vector Database)
- ONNX / WASM
- Model Context Protocol (MCP)

## License

MIT - [38970693](https://github.com/38970693)