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