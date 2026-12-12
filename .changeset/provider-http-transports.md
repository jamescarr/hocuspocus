---
"@hocuspocus/provider": minor
---

Add the `transports`, `connectTimeout` and `withCredentials` options. `transports: ["sse"]` or `transports: ["polling"]` connects over server-sent events or long-polling instead of a WebSocket. The server needs `httpFallback`.
