## Automating Deployment
- Add the deploy job in the cicd.yml file after it has pushed the image to docker
    - name: Trigger render deploy
        env:
          RENDER_DEPLOY_HOOK_URL: ${{ secrets.RENDER_DEPLOY_HOOK_URL }} // availale in render
          IMAGE_URL: docker.io/${{ vars.DOCKERHUB_USERNAME }}/<repo_name>:${{ github.sha }} //used github.sha so that we can get the traceable version
        run: |
          ENCODED_IMAGE_URL=$(python3 -c 'import os, urllib.parse; print(urllib.parse.quote(os.environ["IMAGE_URL"], safe=""))')
          curl -fsS -X POST "${RENDER_DEPLOY_HOOK_URL}&imgURL=${ENCODED_IMAGE_URL}" //deploy command

## Setting Render Deploy Hook Url in Github Action
- Go to your Project Settings
- Scroll down and copy the hook url
- Go to your Github Repo Settings
- Select Secrets and Variables
        - Select Actions
        - New Repo Secret
        - RENDER_DEPLOY_HOOK_URL and fill in the key

- Push the code to main or merge the branch to main
- Verify the CI Workflow completes and the deploy completes by visiting Render logs
