# Database Setup Guide

This project uses Docker to provide a local PostgreSQL instance for development.

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

## Getting Started

### Step 1: Start the Database
Run the following command to start the PostgreSQL container in the background:

```bash
pnpm db:start
```

### Step 2: Start the Application
Once the database is starting, you can run the application:

```bash
pnpm dev
```

The application is designed to wait for the database to become ready, so it will automatically connect once the container is fully initialized.

## Useful Commands

- `pnpm dev:full`: Starts both the database and the application in one command.
- `pnpm db:stop`: Stops and removes the database container.
- `pnpm db:logs`: Follows the database logs for debugging.
- `pnpm db:push`: Pushes your Drizzle schema changes to the database.

## Connection Details
- **Host**: localhost
- **Port**: 5432
- **User**: postgres
- **Password**: postgres
- **Database**: vironix