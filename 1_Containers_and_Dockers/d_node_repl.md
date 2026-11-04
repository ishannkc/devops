## Run Node in a container
- Go to Docker Hub
- Search Node
- Select Version:
   - If using pure JS: alpine
   - Middle Ground: slim
   - If using frameworks or lot of dependencies: bookworm

Eg: docker run -it --rm --init node:22-alpine node

    docker run: creates and starts a new container from the given image
     -it: makes the container interactive so we can type on it
     --rm: makes Docker automatically delete the container when we're done
     --init: helps clean up processes we want
     node:22-alpine: image we want
     node: tells Docker to start the Node REPL

### Challenge:
1. Run "docker run -it --rm --init node:22-alpine node"
2. From the node REPL, log "Hello from Docker!" : console.log('Hello from Docker!'), we can type JS in the node REPL
3. Exit the REPL by typing ".exit".
4. Check the images you have locally stored by using the "images" command. : docker images
5. Check that the container was automatically removed.: docker ps -a
hint.md for help!

