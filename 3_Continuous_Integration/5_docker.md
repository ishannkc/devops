## Setting Docker
1. Setup DockerFile and .dockerignore
    node_modules
    .git

    .gitignore
    .github
    .prettierignore
    .prettierrc
    eslint.config.mjs

    .env

2. Add the docker build and run command to the package.json script
    "docker:build": "docker build -t cicd .",
    "docker:run": "docker run -p 3000:3000 --init --rm cicd",

3. Add Docker to YAML file
     build-and-push: -> separate job to keep things cleaner
    runs-on: ubuntu-latest
    needs: build-and-test -> only executes if build-and-test job succeeds
    if: github.event_name == 'push' 
    steps:
      - name: Check out code
        uses: actions/checkout@v6

      - name: Login to Docker Hub -> login to docker hub
        uses: docker/login-action@v3
        with:
          username: ${{ vars.DOCKERHUB_USERNAME }} -> username and dockerhub_token set from github secret keys and variables
          password: ${{ secrets.DOCKERHUB_TOKEN }}

      - name: Build and push Docker image -> build the image in the github runner and push to Docker Hub
        uses: docker/build-push-action@v6
        with:
          context: . -> '.' means use the root directory
          push: true  -> pushes the image to docker hub
          tags: |
            ${{ vars.DOCKERHUB_USERNAME }}/<repo_name>:<tag>
            ${{ vars.DOCKERHUB_USERNAME }}/<repo_name>:${{ github.sha }} -> the github.sha tag is immutable(unique), so that we can differentiate the tags even it has the same name, it won't have the same github.sha

*Getting Personal Access Token from Docker Hub(dockerhub_token)*
- Go to Account Settings
- Click Personal Access Tokens
- Click Generate New Token
- Fill in Details(Repo Read & Write)
- Generate Token

*Setting the Access Token and Keys in Github Variables & Secrets*
- Go to the Repo Settings
- Scroll down, and click Secrets and Variables
- Click Actions
- Select Repository Secret
- Give Name: DOCKERHUB_TOKEN
       Secret: Paste the Personal Access Token from Docker Hub
- Click Add Secret

- *For username(it can be public)*
- Select Variables
- Give Name: DOCKERHUB_USERNAME
       Value: <your dockerhub username>
- Click Add Variable