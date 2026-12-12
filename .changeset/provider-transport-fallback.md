---
"@hocuspocus/provider": minor
---

`transports: ["websocket", "sse", "polling"]` falls back within one connection attempt: a WebSocket that fails to open is replaced by server-sent events, and an event stream that is blocked or buffered is replaced by long-polling. A transport that failed is skipped for five minutes.
