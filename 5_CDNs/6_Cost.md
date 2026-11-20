## Costs of CDN
We actually need to pay for a CDN, but comparing it to paying for an origin server, it's actually more proper and relevant because if we actually set up an origin server, then it actually spells out a lot of bandwidth and compute cache. But when we use a CDN, we can pay the CDN per request based on how we like, minimizing the amount of our costs and controlling it.

# What you usually pay for

**Data transfer (GB out)**
You pay for the total amount of data (in gigabytes) the CDN sends out to your visitors.

**Requests (per 10k / per 1M)**
You pay a tiny fee based on how many individual files or pages visitors ask the CDN to load.

**Extras (WAF/rules, logs, image/edge features)**
Optional add-ons like advanced security firewalls, detailed traffic logs, or automatic image resizing cost extra.

# Where the savings come from
*Cache > Origin*

**Fewer origin egress GB**
You avoid expensive bandwidth fees from your main server because the CDN delivers most of the data instead.

**Smaller/cheaper origin boxes**
Since the CDN handles the heavy lifting, you can run your main server on a much smaller, cheaper machine.

**Spikes absorbed at the edge**
Sudden bursts of viral traffic are handled by the CDN, saving you from paying for extra emergency server capacity.

# The #1 dial - Cache Hit Ratio
*Higher hits, lower origin cost*

**80% hits -> only 20% reach origin**
If the CDN serves 80% of requests from its saved copies, your main server only has to do 20% of the work.

**Static files = easy wins**
Caching unchanging files like images, CSS, and JavaScript is the fastest way to boost your hit ratio and cut costs.

**Versioned file names + long TTLs**
Giving updated files new names (like `style-v2.css`) lets you safely cache them for months without ever serving old versions.