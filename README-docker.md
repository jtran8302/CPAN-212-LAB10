# Lab 10 - Docker Deployment

Deploy the NorthStar Insurance Platform as Docker containers.

## Containers

- MongoDB (database)
- Keycloak (identity management)
- Backend API (Node.js + Express)
- Frontend (Next.js + React)

## Prerequisites

- Docker Desktop installed and running

## Setup

1. Open terminal in the `insurance-platform` folder

2. Build and start all containers:
   ```bash
   docker-compose up --build
   ```

3. Seed the database:
   ```bash
   docker exec insurance-backend node src/seed/users.seed.js
   ```

## Access

- Frontend: https://localhost:3000
- Backend API: https://localhost:5001/api
- Keycloak: http://localhost:8080

## Default Credentials

- All users: `Password123!`
- Keycloak admin: `admin` / `admin`

## Common Commands

- Stop all containers: `docker-compose down`
- Stop and clear data: `docker-compose down -v`
- View running containers: `docker ps`
- View logs: `docker logs insurance-backend`
