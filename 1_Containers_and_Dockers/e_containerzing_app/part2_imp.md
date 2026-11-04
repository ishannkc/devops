## Containerizing an App

### 1. Dockerfile(tells how to build your image) to define the environment
FROM node:22-alpine: Use lightweight Node runtime as base
WORKDIR /app : Set the working directory to /app(creates the direcotry inside the container, is not referencing to the main project, so can set the name as anything we want)
COPY package*.json ./ : Copy over package.json to the container
RUN npm ci : Install dependencies cleanly(ci-clean install)
COPY . . : copy app's code to the container
CMD ["node", "server.js"] : specify how to start the app

### 2. .dockerignore(tells docker which files to leave out when copying the project so that it doesn't bloat the image)
standard files
    node_modules
    .git
    .env
    dist
    coverage

### 3. Create Image
    docker build -t <project_name>:v1 .

-t: short for tag
v1: tag(optional), if not given will be set to latest by default
. : means build from current directory

-it will now read the DockerFile
- pull the base image
- install dependencies
- copy code
- install the final image

Verify using 'docker images' command

### 4. Run the Container
    docker run -p <HOST_PORT>:<CONTAINER_PORT> <Project_name>:v1

-p: publish
<HOST_PORT>: port on our local machine that we will navigate on the browser
<CONTAINER_PORT>: specified in our application(server.js, PORT=???)

### 5. Navigate to the Host Link
    You will have your app running inside the container on: localhost:HOST_PORT

A backend or fullstack project(with a server) is easy to containerize 
An only frontended project is harder and cannot be directly containerized like this