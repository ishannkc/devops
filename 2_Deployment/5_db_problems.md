## Ephemeral file system.
Render has an ephemeral file system. It means changes are lost every time the service redeploys or starts. 

### Solutions:
 A. Persistent disk. 
 Set up a persistent disk on the host, which remains unchanged (changes not lost once set up) on redeploys 
 using paid plans on Render.

 B. Set up an instance of PostgreSQL database on Render. 
 Steps: 
 - Staging, 
 - Merging.


### Postgres
- Can handle concurrent writes
- independent of application server (if we have many clusters of this our database, they can all work together in sync).