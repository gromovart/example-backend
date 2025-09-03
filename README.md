# BitBot proxy

## Running the app

Add env variables (see .env.example)


```bash
# install deps
$ yarn 

# Start PostgreSQL via docker-compose
$ docker-compose up

# run migrations
$ yarn run migrate:up

# migrate down
$ yarn run migrate:down

# development
$ yarn run start

# watch mode
$ yarn run start:dev

# production mode
$ yarn run start:prod
```
## Running the app in docker containers for local development
1. Create a directory named environments in the root directory of the project.
2. Create a file in the environments directory named .env.local. Then add environment variables to the specified file (see .env.example).
3. Run the following scripts:
```bash
# install deps
$ yarn 

# Start build app
$ yarn compose:build

# Start app and Postgres database
$ yarn compose:up
```

Press Ctrl+C to stop the application. Then run the script below.
```bash

# Stop app and Postgres database
$ yarn compose:down
```