## CDNs(Content Delivery Networks)
When we use a CDN, our website files like images, videos, and HTML pages aren't just stored on our main computer(origin server), but instead, they're copied and cached to many edge servers around the world. Edge servers are the mini versions of the website that live closer to your visitors.

Let's say our origin server is set up in Nepal, but a visitor from the US tries to request the data from our website. If we actually set up an origin server and not a CDN, it will take a long time. 
If we set a CDN, any of the closest edge servers near the US will have a copy of our website and will serve the data much faster than the origin server. *significantly reducing the Bandwith Cost and Resource usage of the origin server*


# How a CDN Works

**01 DNS -> CDN**
The internet's phonebook (DNS) sends the visitor to the closest CDN server instead of your main server.

**02 Edge cache check (HIT or MISS)**
The nearby CDN server checks if it already has a saved copy of the file (HIT) or not (MISS).

**03 MISS -> fetch from origin, then save**
If the CDN doesn't have the file, it grabs it from your main server and saves a copy for next time.

**04 While fresh -> serve from cache (fast)**
As long as the saved copy is still fresh, the CDN sends it directly to visitors super fast.

**05 When old -> quick freshness check (revalidate)**
Once the saved copy gets too old, the CDN quickly asks your main server if anything has changed.

**06 If origin slow/down -> serve last good copy**
If your main server is slow or crashes, the CDN keeps your site online by showing the last working copy it saved.

**07 You control this with headers & updates**
You set the rules for how long files stay saved and when to clear old ones using simple website settings (headers).
