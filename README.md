# GrowEasy AI CSV Importer

An AI-powered CSV Importer built using **Next.js**, **Node.js**, **Express**, **Gemini AI**, and **Multer**.

The application allows users to upload a CSV file, preview its contents, and automatically map the CSV fields into a CRM-friendly JSON format using Google's Gemini AI.

---

## Features

- Upload CSV files
- Preview uploaded CSV data
- AI-powered field mapping using Gemini AI
- Displays mapped JSON output
- Clean and responsive UI
- REST API backend

---

## Tech Stack

### Frontend
- Next.js
- React
- Axios
- Tailwind CSS

### Backend
- Node.js
- Express.js
- Multer
- csv-parser
- Gemini AI API

---

## Project Structure

```
GrowEasyAssignment/
│
├── backend/
│   ├── routes/
│   ├── services/
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── app/
│   ├── public/
│   ├── package.json
│   └── page.tsx
│
└── README.md
```

---

## Installation

### Clone the repository

```bash
git clone <your-github-url>
```

Go into the project folder

```bash
cd GrowEasyAssignment
```

---

## Backend Setup

```bash
cd backend

npm install

npm run dev
```

Create a `.env` file inside the backend folder.

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Backend runs on

```
http://localhost:5000
```

---

## Frontend Setup

Open another terminal.

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on

```
http://localhost:3000
```

---

## API Endpoint

### Upload CSV

```
POST /api/upload
```

Form Data

| Key | Type |
|------|------|
| file | CSV File |

---

## Workflow

1. Select a CSV file.
2. Upload the file.
3. Backend parses the CSV.
4. Gemini AI maps the CSV fields into CRM JSON.
5. Frontend displays:
   - CSV Preview
   - AI Mapped Output

---

## Sample Output

```json
[
  {
    "firstName": "John",
    "lastName": "",
    "email": "john@gmail.com",
    "phone": "9876543210",
    "company": ""
  },
  {
    "firstName": "Alice",
    "lastName": "",
    "email": "alice@gmail.com",
    "phone": "9876543211",
    "company": ""
  }
]
```

---

## Author

**Sankalpa J**

BE Computer Science Graduate

Java Full Stack Developer
