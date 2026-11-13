## Staging
Pre-production environment that mirrors production as closely as possible (testing before deployment).

**Workflow**
+-------------------+      +-------------------+      +-------------------+
| Push code to a    |      | Deploy it to a    |      | Test and make     |
| new branch on     | ---> | staging server    | ---> | changes           |
| GitHub            |      |                   |      |                   |
+-------------------+      +-------------------+      +-------------------+
         |                                                      |
         |                                                      v
         +----------------------------------------------------> +
                                                                |
                           +-------------------+      +---------v---------+
                           | Auto-deploys on   |      | Merge to the      |
                           | public facing     | <--- | ‘main’ branch     |
                           | domain            |      |                   |
                           +-------------------+      +-------------------+


**Setting up PostgreSQL database on Render.**
1.  Go to Render, 
2. set up new service, 
3. select PostgreSQL, 
4. create database. 

**After the database is created,**

1. go to info, 
2. copy the internal database URL, 
3. and set it to the .environment as the database URL. 

**Now again,** 

1. create a new web service, 
2. select the project, 
3. change the branch to the staging branch, 
4. fill in the environment variables,
5.  create the web service. 
6. Test it, and if everything is correct, move to the next step. i.e Merging