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



### Step1: Expand: add the new column and write to both

 *Adding a new column emailAddress without constraints*
  const subscribers = pgTable('subscribers', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 254 }).notNull().unique(),
  emailAddress: varchar('email_address', { length: 254 }),
});
  *adding both columns to the api*
  await db
      .insert(subscribers)
      .values({ email, emailAddress: email })


### Step2: Backfill: Copy old values into the new column
### Step3: Prepare: add constraints and start using the new column
### Step4: Switch: stop depending on the old column
### Step5: Contract: remove the old column


