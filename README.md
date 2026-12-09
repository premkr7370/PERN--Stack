# PERN Stack

A PostgreSQL, Express, React, and Node.js (PERN) backend project using Prisma ORM.

> This repository currently contains the Express server and Prisma/PostgreSQL configuration. The React frontend and route modules referenced by `index.js` are not included yet.

## Tech STACK 

- **PostgreSQL** - relational database
- **Express 5** - HTTP server and API framework
- **React** - planned frontend (not present in this repository)
- **Node.js** - JavaScript runtime
- **Prisma 7** - database schema, migrations, and client
- **Prisma PG Adapter** - PostgreSQL connection adapter

## Project Structure

```text
PERN- Stack/
|-- configs/
|   `-- db.js              # Prisma PostgreSQL client and connection helper
|-- prisma/
|   |-- migrations/        # Database migration history
|   `-- schema.prisma      # Prisma data models
|-- index.js               # Express application entry point
|-- prisma7.config.ts      # Prisma configuration
|-- package.json
`-- .env                   # Local environment variables (create this file)
```

## Prerequisites

- Node.js 20 or newer
- npm
- A running PostgreSQL database

## Installation

1. Clone the repository and enter the project directory:

```bash
git clone <repository-url>
cd PERN-Stack
npm install
```

2. Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/pern_db"
PORT=8000
```

Replace the database credentials and name with values for your local PostgreSQL instance.

3. Apply the Prisma migrations:

```bash
npx prisma migrate deploy
```

For local development, you can also create and apply migrations with:

```bash
npx prisma migrate dev
```

4. Start the development server:

```bash
npm run dev
```

The server listens at `http://localhost:8000`.

## Database Models

The Prisma schema currently defines:

- `product` - product name, price, categories, and creation date
- `User` - user profile and order information
- `Profile` - optional user profile details
- `Order` - order total associated with a user
- `Category` - category with many related products

Open [the Prisma schema](./prisma/schema.prisma) to view the complete relationships and constraints.

## API Entry Point

The Express app exposes a basic health/root response:

```text
GET /
```

Example response:

```json
"Hello from Server"
```

The server entry point also references these route prefixes:

```text
/product
/user
/order
```

Those route modules need to be added under a `routes/` directory before the application can start successfully.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the server with Nodemon |
| `npx prisma generate` | Generate the Prisma Client |
| `npx prisma migrate dev` | Create and apply a development migration |
| `npx prisma migrate deploy` | Apply existing migrations |
| `npx prisma studio` | Open Prisma Studio |

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection URL |
| `PORT` | Yes | Port used by the Express server |

## Development Notes

- Never commit `.env` or database credentials.
- Run `npx prisma generate` after changing the Prisma schema.
- Restart the server after changing environment variables.
- Add controllers and route modules for product, user, and order resources to complete the API.
- Add a React application, such as in a `client/` directory, to complete the PERN stack.
