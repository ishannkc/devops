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

**Set up a config file that will let us tweak the default Prettier Rules**

Create .prettierrc file
    Write it in JSON
    Eg:
     {
        "singleQuote": true -> all quotations to be single
     }

https://prettier.io/docs/options

**.prettierignore** to ignore files to format(default skips package and node_modules)

**Adding prettier to github actions workflow is ideal**

    - name: Check formatting
       run: npm run format:check