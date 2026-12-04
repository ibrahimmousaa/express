# Route Academy – Assignment 3

## Project contents
- `server.js`: Express server with the 7 required APIs.
- `users.json`: JSON file used to read and write user data.
- `Part1_Answers.md`: Answers to the 6 Node Internals questions.
- `bonus.js`: Longest Common Prefix solution.
- `Route_Assignment3.postman_collection.json`: Postman collection for the APIs.

## Requirements
Install Node.js, then open a terminal in this folder.

## Install and run
```bash
npm install
npm start
```

The server runs at:
`http://localhost:3000`

## API endpoints
1. `POST /user` – Add a user.
2. `PATCH /user/:id` – Update a user by ID.
3. `DELETE /user/:id` – Delete a user by ID. The ID can alternatively be sent in the body or query string to `DELETE /user`.
4. `GET /user/getByName?name=ali` – Find a user by name.
5. `GET /user` – Get all users.
6. `GET /user/filter?minAge=25` – Get users whose age is at least the given minimum.
7. `GET /user/:id` – Get a user by ID.

## Postman
Import `Route_Assignment3.postman_collection.json` into Postman. The requests use `http://localhost:3000` as the base URL.

## Notes
All user records are persisted in `users.json`; the server does not use an in-memory array as the data store. The JSON file is read and written for each operation. The included sample records are for testing; you can edit `users.json` before running the server.
