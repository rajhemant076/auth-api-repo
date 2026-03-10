# Secure Signup/Login API

## Overview
This project implements secure Signup and Login APIs using Node.js and Express.
Passwords are securely hashed using bcrypt and user input is validated before processing.

## Technologies Used
- Node.js
- Express.js
- MySQL
- bcrypt
- validator
- nodemon (optional)

## Project Structure

auth-api
│
├── config
│   └── db.js
│
├── controllers
│   └── authController.js
│
├── models
│   └── userModel.js
│
├── routes
│   └── authRoutes.js
│
├── middleware
│   └── validateInput.js
│
├── utils
│   └── hash.js
│
├── server.js
└── package.json


## Installation

Clone repository

git clone https://github.com/rajhemant076/auth-api-repo


Install dependencies

npm install


## Run Server

node server.js

or

nodemon server.js

Server runs at:

http://localhost:5000


## Database Setup

CREATE DATABASE auth_test;

USE auth_test;

CREATE TABLE users (
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100),
 email VARCHAR(150) UNIQUE,
 password VARCHAR(255)
);


## API Endpoints

Signup

POST /api/auth/signup

Body:

{
 "name": "Hemant",
 "email": "hemant@email.com",
 "password": "123456"
}


Login

POST /api/auth/login

Body:

{
 "email": "hemant@email.com",
 "password": "123456"
}


## Security Features

- Password hashing using bcrypt
- Input validation
- SQL parameterized queries
- Duplicate user protection


## Author

Hemant Raj