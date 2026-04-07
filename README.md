# Inventory Database Project

<br>

## Overview

This is a simple backend-only project for inventory Database and APIs, built using **Node.js** and **Express.js**. It supports CRUD operations and follows a clean, scalable architecture using controllers, routes, db configuration.

<br>

## Key Features

The application will:

- Create Supplier
- Create Inventory
- Get each supplier total inventory value

<br>

## Tech Stack

- Node.js
- Express.js
- PostgreSQL Database (Supabase cloud storage)
- pg (PostgreSQL client)
- dotenv (environment variables)

<br>

## Project Structure

```text
inventory-database-project/
|---src/
|   |---controllers/
|   |   |---inventoryController.js        # Handles inventory request,response and sql logic for inventory
|   |   |---supplierController.js         # Handles supplier request,response and sql logic for supplier
|   |
|   |---db/
|   |   |---connection.js                 # Handles Database connection
|   |   |---schema.sql                    # Have schema of both tables suppliers and inventory
|   |
|   |---routes/
|   |   |---inventoryRoute.js             # Handles Inventory route
|   |   |---supplierRoute.js              # Handles Supplier route
|   |
|   |---initDB.js                         # Used to create tables using schema.sql in supabase
|   |---seed.js                           # Used to seed the tables with initial data
|   |---server.js                         # Entry point
|   |---.gitignore
|   |---package.json
|
|---README.md
```

<br>

## Database Schema

```sql
-- Suppliers Table
CREATE TABLE suppliers (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL
);

-- Inventory Table
CREATE TABLE inventory (
  id SERIAL PRIMARY KEY,
  supplier_id INTEGER NOT NULL,
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity >= 0),
  price NUMERIC NOT NULL CHECK (price > 0),

  CONSTRAINT fk_supplier
    FOREIGN KEY (supplier_id)
    REFERENCES suppliers(id)
    ON DELETE CASCADE
);
```

- The schema is designed for managing the suppliers and inventory tables

- The one-to-many relationship between the supplier table and inventory table is implemented in the schema by providing supplier id as the foreign key which reference the suppliers table to the inventory table

- In this project postgreSQL database(supabase postgresql database) which is a SQL Database was chosen because the supplier-to-inventory relationship is structured and easy to model with foreign keys

<br>

## Prerequisites

### Make sure you have installed :

- Node.js (v14 or higher)
- npm

### Supabase Setup

- Go to `Supabase` and create an account
- Create a new project
- Navigate to:
  - Settings -> Database -> Connection String(URI)
- Copy the connection string, replace the password and add it to the .env file
  <br>

## Environment Variables

Create a `.env` file in the root:

```bash
DATABASE_URL=your_supabase_connection_string
PORT=your_port
```

<br>

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/BommishettyVamshi/inventory-database-project

npm install
npm run initDB           # Create both tables
npm run seed             # seed data in both tables for better response

npm start                # starts the server
#or
npm run dev

```

<br>

## Server runs at :

`http://localhost:3000` for local development

<br>

## API Endpoints

### 1. Supplier

**POST** `/supplier`

**Description :** Creates a supplier in supplier table and return the supplier details

**Request**

```json
{
  "name": "xyz",
  "city": "xyz"
}
```

**Response**

```json
{
  "message": "Supplier successfully created",
  "data": {
    "id": 1,
    "name": "xyz",
    "city": "xyz"
  }
}
```

<br>

### 2. Inventory

**POST** `/inventory`

**Description :** Creates the inventory in inventory table and return the inventory details

**Request**

```json
{
  "supplierId": 1,
  "productName": "xyz",
  "quantity": 1,
  "price": 10000
}
```

**Response**

```json
{
  "message": "Inventory successfully created",
  "data": {
    "id": 1,
    "supplier_id": 1,
    "product_name": "xyz",
    "quantity": 1,
    "price": 10000
  }
}
```

<br>

**GET** `/inventory`

**Description :** Return each supplier total inventory value

**Response**

```json
{
    "data": [
        {
            "supplier_id": 1,
            "name": "xyz",
            "total_inventory_value": 20000 (for example)
        },
        {
            "supplier_id": 2,
            "name": "abc",
            "total_inventory_value": 10000
        }
    ]
}
```

<br>

## Edge cases

### 1. Quantity < 0

- Handled with 400 status code and message as "Quantity must be greater than or equal 0"

### 2. Price <= 0:

- Handled with 400 status code and message as "Price must be greater than 0"

<br>

## Published API:

```bash
https://inventory-database-project-1.onrender.com 
```
<br>

## Feature Improvements

- Add indexing on `supplier_id` to improve query performance

<br>

## Author

### Vamshi Bommishetty
