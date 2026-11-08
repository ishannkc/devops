## Render command
devDependencies not needed in production, which are:
- some TypeScript packages, 
- linters and formatters, 
- testing packages, 

render sets the node_env to production at runtime, 


run this command on the render dashboard instead of just npm install for cleaner install
    npm ci --omit=dev (excludes devDependencies)

Some dev dependencies are needed in production, like:
- webpacks, 
- TSC, 
- Vite,
-  ESBuild.