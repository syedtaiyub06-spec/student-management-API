# Student Management REST API

A RESTful API to manage student records, built with **Node.js**, **Express.js** and **MySQL**.
Supports register, retrieve, update and delete operations, with input validation and proper HTTP status codes.

## Tech Stack
- Node.js
- Express.js
- MySQL (mysql2)
- dotenv, cors
- Postman (API testing)

## Project Structure
```
student-management-api/
├── routes/
│   └── students.js
├── db.js
├── server.js
├── database.sql
├── .env.example
├── .gitignore
└── package.json
```

## Setup

1. Clone the repository
   ```bash
   git clone <your-repo-url>
   cd student-management-api
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. (Optional) The database and table are created automatically on first start.
   You can also run `database.sql` manually: `mysql -u root -p < database.sql`
4. Create a `.env` file (copy from `.env.example`) and set your MySQL credentials
5. Start the server
   ```bash
   npm run dev     # with nodemon
   npm start       # normal
   ```
   Server runs at `http://localhost:3000`

## API Endpoints

| Method | Endpoint             | Description           |
|--------|----------------------|-----------------------|
| POST   | /api/students        | Register a student    |
| GET    | /api/students        | Get all students      |
| GET    | /api/students/:id    | Get a student by ID   |
| PUT    | /api/students/:id    | Update a student      |
| DELETE | /api/students/:id    | Delete a student      |

### Sample Request Body (POST / PUT)
```json
{
  "name": "Arun Kumar",
  "email": "arun@example.com",
  "age": 21,
  "course": "Computer Science"
}
```

### Sample Response (201 Created)
```json
{
  "success": true,
  "message": "Student registered successfully",
  "data": { "id": 1, "name": "Arun Kumar", "email": "arun@example.com", "age": 21, "course": "Computer Science" }
}
```

### Status Codes
- `200` OK, `201` Created
- `400` Validation error
- `404` Student not found
- `409` Email already exists
- `500` Server error

## Testing with Postman
Import `Student_API.postman_collection.json` into Postman and run each request.
Add your Postman screenshots here:

![Create](screenshots/create.png)
![Get All](screenshots/get-all.png)

## Author
Your Name
