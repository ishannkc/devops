## Creating a Neon DB
- Go to neon website
- Sign in/create org/create project
-  Copy the connection string given on Neon
- Create a new environment secret on Scrimba with the name 'DATABASE_URL' and paste in the connection string as its value

## Generating Tables through script
- Add these scripts in package.json file and make sure the files exist(SQL Query) and work
    "db:generate": "npx drizzle-kit generate",
    "db:migrate": "node src/db/migrate.js",
- Generate the tables
- Push the tables to the neon db using migration
- Go to Neon db and verify if the new table exists