## Automating Migrations
needed so that database schema changes can be reflected on the db

### Set up a migration script in CI/CD.yml before it is pushed to docker(after docker setup step)

     - name: Use Node.js    // need to use node to run migration script
        uses: actions/setup-node@v6
        with:
          node-version: '24'

      - name: Install dependencies
        run: npm ci

      - name: Run migrations
        env:
          DATABASE_URL: ${{ secrets.DATABASE_URL }} //set it up in github actions secret key
        run: npm run db:migrate //make sure this command exists and is set up correctly in the package.json script

    - name: Build and push Docker image
        uses: docker/build-push-action@v7
        with:
          context: ...contd


**Neon stores the migration history so that the same migration script cannot run again**


## Expand and Contract pattern: a way to revert the db migration to the old one
first, we expand the database so that both the old version and the new version can work, then we move over the app safely.
once, nothing depends on the old shape anymore, we can track the db by removing the old column.

**This pattern is a better and professional way to setup migrations in the CI/CD Pipeline, as migrations are very sensitive.

*Make sure to commit and verify the ci/cd pipeline works on each step*

### Step1: Expand: add the new column and write to both

 *Adding a new column emailAddress without constraints*
  const subscribers = pgTable('subscribers', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 254 }).notNull().unique(),
  emailAddress: varchar('email_address', { length: 254 }),
});
  *adding both columns to the api*(POST ROUTE)
  await db
      .insert(subscribers)
      .values({ email, emailAddress: email })
    .onConflictDoNothing({ target: subscribers.email });
  run: npm run db:generate(make sure it is set up in package.json)

### Step2: Backfill: Copy old values into the new column
*create a backfill column that will copy all the old values to the column(generating a blank custom migration file)*
  Run: npm run db:generate -- --custom --name=backfill_email_address
--: tells npm to pass and allow everything after the underlying script
--custom: tells drizzle to create an empty custom migration instead of generating one from schema changes
--name:<name_of_migration>: name of the migration file(so that we can properly keep track of it)

*sql script to copy the column(paste in the migration file)*
  -- Custom SQL migration file, put your code below! --
  UPDATE "subscribers" SET "email_address" = "email" WHERE "email_address" IS NULL; 

*deploy the changes and Verify the backfill query worked*


### Step3: Prepare: add constraints and start using the new column
*add the constraints to the new column*
  email: varchar('email', { length: 254 }).notNull().unique(),
  emailAddress: varchar('email_address', { length: 254 }).notNull().unique(),
*update the target to reflect on the new column*
     await db
      .insert(subscribers)
      .values({ email, emailAddress: email })
      .onConflictDoNothing({ target: subscribers.emailAddress });
  *generate the new migration file*
    npm run db:generate
  *deploy and verify*

  
### Step4: Switch: stop depending on the old column
*Remove the NotNull Constraint(any constraints) from the old column*
   email: varchar('email', { length: 254 }).unique(),
  emailAddress: varchar('email_address', { length: 254 }).notNull().unique(),
*generate the new migration file*
    npm run db:generate
*update the api to no longer depend on the old column*
  await db
      .insert(subscribers)
      .values({ emailAddress: email })
      .onConflictDoNothing({ target: subscribers.emailAddress }); 
*deploy and verify*

### Step5: Contract: remove the old column
*since the old column no longer updates(as newer values will be set to NULL), we can delete it*
  const subscribers = pgTable('subscribers', {
  id: serial('id').primaryKey(),
  emailAddress: varchar('email_address', { length: 254 }).notNull().unique(),
  });
*generate the new migration file*
    npm run db:generate
*deploy and verify*


