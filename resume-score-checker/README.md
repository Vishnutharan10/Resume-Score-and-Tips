# Resume Score Checker

A modern web application to check resume scores and provide improvement tips.

## Features

- Upload resume in PDF or DOCX
- Paste resume text
- Get score out of 100
- Improvement tips
- Admin panel to view resumes

## Tech Stack

- Frontend: HTML5, CSS3, JavaScript, Bootstrap
- Backend: Node.js, Express.js
- Database: MongoDB

## Setup Instructions

1. Install Node.js and MongoDB.

2. Clone or download the project.

3. Navigate to the project directory: `cd resume-score-checker`

4. Install dependencies: `npm install`

5. Start MongoDB server.

6. Run the app: `npm start`

7. Open browser to http://localhost:3000

## Running in VS Code

- Open the project in VS Code.
- Open terminal in VS Code.
- Run `npm install`
- Run `npm start`
- The server will start on port 3000.

## Required npm packages

- express
- mongoose
- multer
- pdf-parse
- mammoth
- nodemon (dev)

## MongoDB Schema

Resume:

- name: String
- email: String
- score: Number
- content: String
- uploadedAt: Date