## Formatting
Consistent style of code

Common Tool to use: Prettier

*Install Prettier as a devDependency*
    npm i -save-dev --save-exact prettier

*Set up a run script in package.json*
    "scripts": {
    "format": "prettier . --write", -> re-writes into proper styling
    "format:check": "prettier . --check", -> checks if the formatting is correct or not
    }