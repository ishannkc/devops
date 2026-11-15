## Linting
- Finds issues + enforce conventions
- Handles things like unused vars, == vs ===, unreachable code
- Extendable via plugins, eg: Typescript rules
- to improve the code quality

*Common Tool to Use*: **Eslint**

*Install and configure a eslint config file*
    npm init @eslint/config@latest

    Follow through the steps

*Config File*
eslint is an array
    export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs}'],
    plugins: { js }, -> sets to take in the js rules
    extends: ['js/recommended'], -> uses the js/recommended ruleset
    languageOptions: { globals: globals.node }, -> the code runs on node
    rules:{
      "no-console":"warn", -> warns if there's any console logs 
      "prefer-const": "error", -> if we've used a let value but its not re-assigned, we should use const for that, so it throws an error if a let value is not re-assigned
    }
  },
  { files: ['**/*.js'], languageOptions: { sourceType: 'commonjs' } }, -> set to commonjs(require,export)

    ]);


*Set up run script in package.json*
    "lint": "npx eslint .",
    "lint:fix": "npx eslint . --fix",

*Eslint disabling on the next line with comment*: // eslint-disable-next-line no-console -> ignore the consolelog on the next line

**Add Eslint to the Github actions workflow(CI)**
    - name: Check linting
      run: npm run lint