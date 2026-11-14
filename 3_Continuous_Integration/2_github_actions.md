## Github Actions
Use to create automated checks for our code when it's pushed to GitHub.

Describe the workflow in a YAML file in the .github folder inside the workflow folder as a .yml file.

Eg; ci.yml
    name: CI -> (can name it anything we want)

on:  -> when the github action will trigger
  push:      -> when pushed to main branch and pull request to main branch
    branches: [ main ]
  pull_request:
    branches: [ main ]  

jobs: -> a github action can have multiple jobs
  build-and-test:  -> build and test the automated checks on a ubuntu machine
    runs-on: ubuntu-latest

    steps: -> steps for the github actions workflow
      - name: Check out code  -> pulls code into the ubuntu Virtual Machine
        uses: actions/checkout@v6 -> github action to pull

      - name: Use Node.js  -> install node 
        uses: actions/setup-node@v6 -> github action to install node
        with:
          node-version: '24'

      - name: Install dependencies -> install dependencies and start the server
        run: npm ci

      - name: Run tests  -> run tests
        run: npm test