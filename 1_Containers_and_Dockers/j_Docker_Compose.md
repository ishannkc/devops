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