## Docker Image

### What's inside
- snapshot of everything your app needs to run
contains:
1. OS files
2. Libraries
3. Node runtime
4. App code
5. Binaries(programmes your code needs)

### Image Concepts
- Reusable: Create containers again and again
- Immutable: If you need to update, you build a new one

## Challenge: 1

Challenge:
1. Run "docker run -p 8080:80 nginx" in the terminal on your machine. 
2. Open your browser and navigate to localhost:8080.

If port 8080 is busy, choose a different port like 3000 or 5000.

docker run -p 8080:80 nginx: -p means port, we're running the nginx image in a container, which in the container is on port 80, and we're mapping it on port 8080 on our machine

- To see which containers are running: docker ps
- Too see all the containers we have(running + not running): docker ps -a

## Challenge: 2
1. Stop the container with "docker stop <NAME or ID of container>".
2. Navigate to localhost:8080
3. Start the container again (take a guess at how you might do that). "docker start <NAME or ID of container>"

## Challenge: 3
1. Remove this container. The command to remove is “rm”. 
2. Check what containers you have stored locally. The nginx container should NOT be listed.
hint.md for help. "docker rm <NAME OR ID>"


