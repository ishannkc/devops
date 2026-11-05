## Docker Compose
- When we are serving diffrent parts of the app(frontend & backend) separately with different Docker files, we need a way to connect all those Docker files together, Docker Compose does that for us using a single config file
- When we use Docker Compose, we no longer need the support of cors in our backend server as Docker Compose does that for us automatically

           ┌─────────────────┐             ┌─────────────────┐
                             │   Container 1   │             │   Container 2   │
                             │                 │             │                 │
                             └─────────────────┘             └─────────────────┘
                                      ▲                               ▲
                                      │                               │
┌──────────────┐                      │                               │
│  📄 Config   │ ────►  [ ▶ Run ] ────┼───────────────────────────────┘
│  File (.yml) │                      │
└──────────────┘                      ▼
                             ┌─────────────────┐
                             │   Container 3   │
                             │                 │
                             └─────────────────┘


## Implementation

**docker-compose.yml** :describes the services and containers which we want to run together
suppose we have two services frontend and backend
 
    services:
        
        backend:
            build: ./backend -> path to the Dockerfile directory
            ports:
             - "<HOST_PORT>:<CONTAINER_PORT>" -> in Dockerfile set EXPOSE <CONTAINER_PORT> so that it is easier to look up to

        frontend:
            build: ./frontend
            ports:
             - "<HOST_PORT>:<CONTAINER_PORT>"

            environment: (environment variables connection)
             - NAME_IN_ENV=service_name:<serviceName_PORT>   -> (eg
                                                                 since the frontend depends on backend, we use the servicename: backend
                                                                    http://backend:<PORT>, this way the container can make connection with the backend inside the container
                                                                                                )
            depends_on: (specifies startup order)
             - backend -> now backend with start first and then frontend as frontend depends on backend

**Build and Run Docker Compose**
    docker compose up
    docker compose up --build(for clean build)

**Stop Docker Compose**
    docker compose down

**View Running Docker Compose Containers**
    docker compose -p
