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


