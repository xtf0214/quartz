---
date: 2026-02-06
tags: [Obsidian, AI, 大模型]
---

## 通义千问 http 请求示例

```bash
curl -X POST https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions \
-H "Authorization: Bearer ${DASHSCOPE_API_KEY}" \
-H "Content-Type: application/json" \
-d '{
    "model": "qwen-plus",
    "messages": [
        {
            "role": "system",
            "content": "You are a helpful assistant."
        },
        {
            "role": "user",
            "content": "你是谁？"
        }
    ]
}'
```

## 安装 Copilot auto completion 插件

1. 打开 Obsidian，进入设置（Settings）。
2. 点击左侧菜单的「插件」。
3. 搜索并安装「Copilot auto completion」插件。
4. 安装完成后，点击「启用」。
5. 在插件设置中，配置 API Provider 为 OpenAI API。
6. 配置 API URL 为 `https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions`。
7. 配置 API Key 为通义千问 API 密钥。
8. 配置 Model 为 `qwen-plus`。
9. 点击 Test Connection 测试连接。

参考：

> https://pkmer.cn/Pkmer-Docs/10-obsidian/obsidian%E4%BD%BF%E7%94%A8%E6%8A%80%E5%B7%A7/%E5%A6%82%E4%BD%95%E5%9C%A8-obsidian-%E4%B8%AD%E4%BD%BF%E7%94%A8-ai-%E5%A4%A7%E6%A8%A1%E5%9E%8B/
