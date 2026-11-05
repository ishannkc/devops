## Pushing our own image to docker hub

1. Check login status : docker login
2. Tag the image with your docker username : docker tag <product_name>:<tag_version> <docker_username>/<product_name>:<tag_version>
    docker tag myproject:v1 ishannkc/myproject:v1
3. Push the image:  docker push <docker_username>/<product_name>:<tag_version>
4. Pull the image to verify: docker pull <docker_username>/<product_name>:<tag_version>

We can also use our username during the image build command
    docker build -t <docker_username>/<product_username>:<tag_version>

### Challenge:
1. Push an image to Docker Hub. 
2. When you’re done, use the name and tag to search for it in your personal repository (website) and on Docker Hub (website or desktop app).