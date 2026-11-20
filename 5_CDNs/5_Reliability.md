# What "reliability" means
If any of the edge servers is unhealthy, then it automatically detours to the nearest working edge server. That makes CDN more reliable
**Survive failures without going dark**
Your website stays online and accessible to visitors even when a server crashes behind the scenes.

**Reroute traffic automatically**
The CDN instantly detects broken paths and sends visitors to a healthy backup server without human help.

**Show something useful (like a status page) while you fix it**
Instead of showing an ugly error screen, the CDN displays a helpful message or working backup page while you repair things.

# Health Checks & Failover (Multiple Origins)

```text
               Primary Origin
              ^              |
              |              v
         (Recovers)   (Health Check Fails)
              ^              |
              |              v
               Backup origin
```

**Primary Origin -> (Health Check Fails)**
The CDN constantly checks your main server, and if it stops responding, it marks it as down.

**(Health Check Fails) -> Backup origin**
Traffic is immediately switched over to a backup server so your visitors don't notice any downtime.

**Backup origin -> (Recovers) -> Primary Origin**
Once your main server is fixed and passes health checks again, the CDN smoothly sends traffic back to it.

# Protecting the Origin

```text
+-------+      +-----------------------+
| Users | ---> | Nearest edge (cache)  |
+-------+      +-----------------------+
                  |                 |
                <hit>             <miss>
                  |                 |
                  v                 v
           +-------------+   +-------------------------+
           | Served here |   | Regional cache (buffer) |
           +-------------+   +-------------------------+
                                        |
                                      <miss>
                                        |
                                        v
                                   +--------+
                                   | Origin |
                                   +--------+
```

**Users -> Nearest edge (cache) -> <hit> -> Served here**
If the closest CDN server has the file saved, it delivers it right away without bothering any other servers.

**Nearest edge (cache) -> <miss> -> Regional cache (buffer)**
If the closest server doesn't have the file, it asks a larger regional CDN server first instead of your main server.

**Regional cache (buffer) -> <miss> -> Origin**
Only if the regional buffer is also missing the file does the request finally reach your main origin server.

# Edge Fallbacks (When Stuff Breaks)

**Serve a cached/static fallback page at the edge**
If everything goes down, the nearby CDN server shows a saved backup version of your page so the site never looks completely broken.

**Show status + links that still work**
You can give visitors a clean status update along with working links to parts of your site that are still running fine.