# CDN Drawbacks

**Caching trades freshness for speed (if your TTL is long)**
If you set files to stay saved for a long time, visitors get super fast loading speeds, but they might see outdated content until the cache refreshes.

**Personalization & Auth can kill Caching**
Pages that require a login or show custom user data (like a shopping cart) cannot be safely saved and shared at the edge, forcing requests back to your main server.

**Added complexity & harder debugging**
Putting another layer between your visitors and your server means when something breaks, it is harder to tell if the bug is in your code or stuck in the CDN cache.

**Extra costs & vendor lock-in**
If your site suddenly gets massive traffic or uses advanced edge features, CDN bills can jump quickly, and switching providers later can be tricky.