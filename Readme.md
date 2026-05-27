# MySQL + Node.js Starter

A clean Node.js backend scaffold that connects to MySQL using `mysql2`, configures environment variables with `dotenv`, and includes Express for future API expansion.

## What this repo includes

- A simple `app.js` that establishes a MySQL connection using credentials from `.env`
- `package.json` configured with `express`, `mysql2`, and `dotenv`
- Environment-driven database setup to keep credentials secure
- A foundation for building CRUD operations and RESTful endpoints

## Tech Stack

- Node.js
- Express
- MySQL (`mysql2`)
- dotenv

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file with your database credentials:

```env
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=your_database
```

3. Run the app:

```bash
node app.js
```

## Notes

`app.js` currently connects to the MySQL server and is prepared for database/table creation and CRUD logic. It is a solid starting point for building a production-ready Node.js API.

## Next steps

- Add Express routes for CRUD operations
- Create and manage database tables programmatically
- Add logging and error handling
- Secure sensitive data and validate user input
