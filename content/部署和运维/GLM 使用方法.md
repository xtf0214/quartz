---
date: 2026-02-06
tags: [GLM, AI, 大模型]
---

目前除了 claude code 导入以外，只有 cline 能带穷哥们玩

## 接入 cline

> [Cline - 智谱AI开放文档](https://docs.bigmodel.cn/cn/coding-plan/tool/cline)

请按照以下配置填入相关信息：

- **API Provider**：选择 `OpenAI Compatible`
- **Base URL**：输入 `https://open.bigmodel.cn/api/coding/paas/v4`
- **API Key**：填入您的智谱 API Key
- **模型**：选择”使用自定义”，并输入模型名称（如：`glm-4.7`）
- **其他配置**：
  - 取消勾选 **Support Images**
  - 调整 **Context Window Size** 为 `204800`
  - 根据您的任务需求调整 `temperature` 等其它参数

## 接入obsidian copilot

[obsidian copilot 配置](./obsidian%20接入大模型.md)

## MCP

视觉理解 MCP 需要安装 npm 包

```powershell
npm install -g @z_ai/mcp-server
```

mcp 配置文件

```json
{
  "mcpServers": {
    "zai-mcp-server": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@z_ai/mcp-server"],
      "env": {
        "Z_AI_API_KEY": "your_api_key",
        "Z_AI_MODE": "ZHIPU"
      }
    },
    "web-search-prime": {
      "type": "streamableHttp",
      "url": "https://open.bigmodel.cn/api/mcp/web_search_prime/mcp",
      "headers": {
        "Authorization": "Bearer your_api_key"
      }
    },
    "web-reader": {
      "type": "streamableHttp",
      "url": "https://open.bigmodel.cn/api/mcp/web_reader/mcp",
      "headers": {
        "Authorization": "Bearer your_api_key"
      }
    },
    "zread": {
      "type": "streamableHttp",
      "url": "https://open.bigmodel.cn/api/mcp/zread/mcp",
      "headers": {
        "Authorization": "Bearer your_api_key"
      }
    }
  }
}
```
