## Caching

# What "Caching" Means

**Keep a copy at the edge (near users)**
The CDN stores copies of your website files on servers located close to your visitors.

**Serve the copy while it's fresh**
As long as the saved file is still up to date, the nearby server sends it right away.

**When it's stale, validate or replace it**
Once the saved file expires, the CDN checks with your main server to see if it needs a fresh copy.

---

# Hit vs. Miss

**User -> Edge (has copy?)**
When a visitor opens your site, the closest CDN edge server checks if it already has the file saved.

**Yes -> hit -> (Served fast)**
If the file is already there, it is a "hit" and gets sent to the visitor immediately.

**No -> miss -> Fetch from Origin (Edge saves copy) -> (Finally served)**
If the file is missing, it is a "miss," so the CDN grabs it from your main server, saves a copy, and sends it to the visitor.

**First miss warms the cache**
That very first visitor triggers the download so that everyone else after them gets the fast "hit."

---

# What to Cache (and Not)

**Static files: Images, CSS, JS**
Files that look the exact same for every visitor should always be saved by the CDN.

**Public GET data/pages (docs, news, product lists)**
General pages and public information that everyone sees can be safely cached for fast loading.

**Personalized pages (carts, dashboards, account)**
Private pages that change from person to person should never be cached so users don't see someone else's data.

**Public = cache / Personal = don't cache**
The golden rule is simple: save shared public content, and skip private personal content.

---

# Fresh vs. Stale

**Fresh - serve instantly (within TTL)**
While a file is within its time limit (TTL), the CDN delivers it immediately without checking your main server.

**Aging - do a quick validation check**
When the time limit runs out, the CDN quickly asks your main server if the saved file is still good to use.

**Fallback - serve last good copy**
If your main server is down or overloaded, the CDN safely shows the last working version it saved.

**Your controls - set TTL and refresh on change**
You decide how long files stay fresh and can force the CDN to clear old files whenever you update your site.

---

# Why Caching Matters

**Latency ↓**
Pages load much faster because data travels a shorter distance from a nearby server.

**Origin load ↓**
Your main server does way less work because the CDN handles most of the visitor traffic.

**Bandwidth cost ↓**
You save money on hosting bills because your main server sends out far less data.

**Resilience ↑**
Your website stays online and handles sudden traffic spikes without crashing.

**User Happiness ↑**
Visitors enjoy a smooth, fast experience and are much less likely to leave your site.