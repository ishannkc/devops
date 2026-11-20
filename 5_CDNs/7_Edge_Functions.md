## Edge Functions
tiny code that runs close to your users

# Serverless Functions != Edge Functions

**Serverless Functions != Edge Functions**
Traditional serverless functions run in one central region and can do heavy work, while edge functions run worldwide on CDN servers right next to users for quick tasks.

# URL Rewrites & Routing at the Edge

**User -> Edge -> rewrite old -> new -> Cache -> (Origin if miss)**
Before checking the cache, an edge function can quietly change an old web address into a new one so visitors still find the right page fast.

# Authentication at the Edge

**Request -> Edge verifies token -> allow or redirect to login**
The nearby CDN server checks a visitor's login pass right at the door, instantly blocking unauthorized users without bothering your main server.

# Personalize & Stay Fast

**Tailor by Country/Language & A/B Test**
Edge functions detect a visitor's location or test group to show the right language, currency, or page version while keeping everything super fast.

# They're speedy, but not magic

**They're speedy, but not magic**
Because edge functions are built for instant speed, they have strict limits on memory, run time, and heavy database work compared to a full server.