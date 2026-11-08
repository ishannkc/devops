## Deploy using Docker
- Set up Dockerfile and .dockerignore. 
- set up docker-compose.yml (if needed).

1. Docker login
    docker login -u <username>
2. Build image (specifying render.com platform = linux/amd64).
    docker build --platform linux/amd64 -t <username>/<image_name>:<tag> .
3. Push to Docker Hub
    docker push <username>/<image_name>:<tag>
it will not give a Image Url, copy it and use for deployment

**Go to Render**
    - +Web Service
    - Select Exisiting Image
    - Paste the Image Url
    - Click Connect
  - Rest of the process all same