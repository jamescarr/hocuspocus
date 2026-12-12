---
"@hocuspocus/server": patch
---

`Server.destroy()` waits up to 5 seconds for HTTP fallback responses that are still on their way, so clients that are downloading receive the 1001 close event.
