# Product List Application

## Overview

A responsive full-stack Product List application built using **React**, **Vite**, **Tailwind CSS**, **Node.js**, and **Express.js**. Users can view products and add new products through REST APIs.

## Tech Stack

* React
* Vite
* Tailwind CSS
* React Router DOM
* Node.js
* Express.js
* Fetch API

## Features

* View products
* Add new products
* Responsive UI
* Form validation
* REST API integration
* Loading and error handling

## Project Structure

```text
Project
├── my-project/   # Frontend
└── server/       # Backend
```

## Setup

### Backend

```bash
cd server
npm install
npm start
```

Runs on:

```text
http://localhost:3001
```

### Frontend

```bash
cd my-project
npm install
npm run dev
```

Runs on:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint        | Description       |
| ------ | --------------- | ----------------- |
| GET    | `/products`     | Get all products  |
| GET    | `/products/:id` | Get product by ID |
| POST   | `/products`     | Add a new product |
| PUT    | `/products/:id` | Update a product  |
| DELETE | `/products/:id` | Delete a product  |

## Author

**Manoj Kumar**
