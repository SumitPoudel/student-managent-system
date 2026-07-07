# Student Management System — API Documentation

> **Base URL:** `http://localhost:5000`  
> **Auth:** JWT Bearer Token (`Authorization: Bearer <token>`)

---

## Table of Contents

1. [Authentication](#1-authentication)
2. [User Profile](#2-user-profile)
3. [Admin Routes](#3-admin-routes)
4. [Teacher Routes](#4-teacher-routes)
5. [Student Routes](#5-student-routes)
6. [Database Schemas (for frontend reference)](#6-database-schemas)
7. [Global Error Format](#7-global-error-format)

---

## 1. Authentication

### POST /api/auth/register

Create a new user account.

**Request Body:**

| Field | Type | Required | Notes |
|---|---|---|---|
| `name` | string | yes | min 2 chars |
| `email` | string | yes | valid email format |
| `password` | string | yes | min 6 chars |
| `role` | string | yes | `admin`, `teacher`, or `student` |

**Success (201):**

```json
{
  "status": "success",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "data": {
    "user": {
      "id": "664a1b2c3d4e5f6a7b8c9d0e",
      "name": "John Doe",
      "email": "john@test.com",
      "role": "student",
      "status": "active"
    }
  }
}
```

**Errors:** `400` — missing fields, invalid email, password too short, invalid role, email already exists.

---

### POST /api/auth/login

Authenticate and receive a JWT token.

**Request Body:**

| Field | Type | Required |
|---|---|---|
| `email` | string | yes |
| `password` | string | yes |

**Success (200):**

```json
{
  "status": "success",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "data": {
    "user": {
      "id": "664a1b2c3d4e5f6a7b8c9d0e",
      "name": "John Doe",
      "email": "john@test.com",
      "role": "student",
      "status": "active"
    }
  }
}
```

**Errors:** `400` — missing fields | `401` — wrong email/password | `403` — account inactive.

---

### GET /api/auth/me

Get the currently authenticated user's full profile.

**Headers:** `Authorization: Bearer <token>`

**Success (200):**

```json
{
  "status": "success",
  "data": {
    "user": {
      "_id": "664a...",
      "name": "John Doe",
      "email": "john@test.com",
      "role": "student",
      "profile": {
        "bio": "",
        "contact": "",
        "profilePicture": ""
      },
      "studentDetails": {
        "course": null,
        "batch": null,
        "enrollmentYear": null,
        "rollNumber": null
      },
      "teacherDetails": {
        "qualification": "",
        "specialization": "",
        "assignedSubjects": []
      },
      "status": "active",
      "lastLogin": "2026-07-05T...",
      "createdAt": "2026-07-05T...",
      "updatedAt": "2026-07-05T..."
    }
  }
}
```

**Errors:** `401` — invalid/missing token | `404` — user not found.

---

### POST /api/auth/logout

Stateless logout (client should discard the token).

**Headers:** `Authorization: Bearer <token>`

**Success (200):**

```json
{
  "status": "success",
  "message": "Logged out successfully"
}
```

---

## 2. User Profile

The `GET /api/auth/me` endpoint returns the full user object. Below are the role-specific fields.

### Student-specific fields (`studentDetails`)

| Field | Type | Description |
|---|---|---|
| `course` | ObjectId (ref: Course) | Enrolled course |
| `batch` | ObjectId (ref: Batch) | Assigned batch |
| `enrollmentYear` | Number | Year of enrollment |
| `rollNumber` | string | Roll number |

### Teacher-specific fields (`teacherDetails`)

| Field | Type | Description |
|---|---|---|
| `qualification` | string | Teacher's qualification |
| `specialization` | string | Area of specialization |
| `assignedSubjects` | [ObjectId] | Array of Subject references |

### Common fields

| Field | Type | Description |
|---|---|---|
| `profile.bio` | string | Short bio |
| `profile.contact` | string | Contact info |
| `profile.profilePicture` | string | Profile image URL |
| `status` | string | `active`, `inactive`, or `suspended` |
| `lastLogin` | Date | Last login timestamp |

---

## 3. Admin Routes

**Auth required:** All admin routes need `Authorization: Bearer <token>` and the user must have role `admin`.

### GET /api/admin/dashboard

**Success (200):**

```json
{
  "status": "success",
  "message": "Welcome to Admin Dashboard",
  "user": {
    "id": "664a...",
    "name": "Admin Name",
    "email": "admin@test.com"
  }
}
```

> **Note:** More admin routes (user management, course, batch, subject CRUD) are planned.

---

## 4. Teacher Routes

**Auth required:** `Authorization: Bearer <token>`, role must be `teacher` or `admin`.

### GET /api/teacher/dashboard

**Success (200):**

```json
{
  "status": "success",
  "message": "Welcome to Teacher Dashboard",
  "user": {
    "id": "664a...",
    "name": "Teacher Name",
    "email": "teacher@test.com",
    "role": "teacher"
  }
}
```

> **Note:** More teacher routes (study material, assignments, marks, attendance) are planned.

---

## 5. Student Routes

**Auth required:** `Authorization: Bearer <token>`, role must be `student`.

### GET /api/student/dashboard

**Success (200):**

```json
{
  "status": "success",
  "message": "Welcome to Student Dashboard",
  "user": {
    "id": "664a...",
    "name": "Student Name",
    "email": "student@test.com",
    "role": "student"
  }
}
```

> **Note:** More student routes (view study material, assignments, marks, attendance) are planned.

---

## 6. Database Schemas

These schemas are already defined in the backend models. Frontend should expect data shaped like this when the corresponding CRUD endpoints are implemented.

### Course

```json
{
  "_id": "ObjectId",
  "name": "BSc Computer Science",
  "code": "CSC101",
  "duration": 3,
  "description": "A 3-year undergraduate program",
  "status": "active",
  "totalStudents": 0,
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Batch

```json
{
  "_id": "ObjectId",
  "name": "2024 Batch A",
  "course": "ObjectId (ref: Course)",
  "year": 2024,
  "section": "A",
  "students": ["ObjectId (ref: User)", "..."],
  "status": "active",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Subject

```json
{
  "_id": "ObjectId",
  "name": "Data Structures",
  "code": "DS201",
  "course": "ObjectId (ref: Course)",
  "semester": 3,
  "creditHours": 4,
  "teachers": ["ObjectId (ref: User)", "..."],
  "status": "active",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Assignment

```json
{
  "_id": "ObjectId",
  "title": "Implement a Linked List",
  "description": "Write a program...",
  "subject": "ObjectId (ref: Subject)",
  "createdBy": "ObjectId (ref: User)",
  "attachments": [
    { "fileName": "problem.pdf", "fileUrl": "/uploads/...", "fileType": "pdf" }
  ],
  "maxMarks": 100,
  "deadline": "2026-07-20T23:59:00Z",
  "status": "open",
  "allowResubmission": false,
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Submission

```json
{
  "_id": "ObjectId",
  "assignment": "ObjectId (ref: Assignment)",
  "student": "ObjectId (ref: User)",
  "files": [
    { "fileName": "linkedlist.cpp", "fileUrl": "/uploads/...", "fileType": "cpp" }
  ],
  "submittedAt": "2026-07-18T10:30:00Z",
  "grade": {
    "score": 85,
    "feedback": "Good work, but optimize sorting",
    "gradedBy": "ObjectId (ref: User)",
    "gradedAt": "2026-07-19T14:00:00Z"
  },
  "status": "graded"
}
```

**Status values:** `pending` → `submitted` → `graded` | `resubmitted`

### Marks

```json
{
  "_id": "ObjectId",
  "subject": "ObjectId (ref: Subject)",
  "student": "ObjectId (ref: User)",
  "examType": "midterm",
  "score": 78,
  "maxScore": 100,
  "enteredBy": "ObjectId (ref: User)",
  "remarks": "Good performance",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

**examType:** `midterm` | `final` | `quiz` | `assignment` | `lab` | `project`

### Attendance

```json
{
  "_id": "ObjectId",
  "subject": "ObjectId (ref: Subject)",
  "student": "ObjectId (ref: User)",
  "date": "2026-07-05T00:00:00Z",
  "status": "present",
  "markedBy": "ObjectId (ref: User)",
  "remarks": "On time",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

**Status:** `present` | `absent` | `late`

### Study Material

```json
{
  "_id": "ObjectId",
  "title": "Chapter 1 - Arrays",
  "description": "Introduction to arrays",
  "subject": "ObjectId (ref: Subject)",
  "uploadedBy": "ObjectId (ref: User)",
  "files": [
    { "fileName": "ch1_arrays.pdf", "fileUrl": "/uploads/...", "fileType": "pdf" }
  ],
  "type": "notes",
  "status": "active",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

**Type:** `notes` | `slides` | `reference` | `video` | `other`

### Notice

```json
{
  "_id": "ObjectId",
  "title": "Exam Schedule",
  "description": "Final exams will start from...",
  "attachments": [{ "fileName": "schedule.pdf", "fileUrl": "/uploads/..." }],
  "priority": "urgent",
  "targetAudience": "all",
  "targetIds": [],
  "targetModel": null,
  "createdBy": "ObjectId (ref: User)",
  "publishDate": "2026-07-05T00:00:00Z",
  "expiryDate": null,
  "status": "published",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

**targetAudience:** `all` | `students` | `teachers` | `course` | `batch`  
**priority:** `normal` | `urgent` | `critical`  
**status:** `draft` | `published` | `expired`

### Feedback Form

```json
{
  "_id": "ObjectId",
  "title": "Course Evaluation",
  "description": "Rate your experience",
  "targetTeacher": "ObjectId (ref: User)",
  "targetSubject": "ObjectId (ref: Subject)",
  "questions": [
    {
      "questionText": "How was the teaching?",
      "questionType": "rating",
      "options": [],
      "required": true
    },
    {
      "questionText": "Select your favorite topic",
      "questionType": "multipleChoice",
      "options": ["Arrays", "Linked Lists", "Trees"],
      "required": false
    },
    {
      "questionText": "Any suggestions?",
      "questionType": "text",
      "options": [],
      "required": false
    }
  ],
  "openDate": "2026-07-01T00:00:00Z",
  "closeDate": "2026-07-30T00:00:00Z",
  "status": "active",
  "createdBy": "ObjectId (ref: User)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Feedback Response (Anonymous)

```json
{
  "_id": "ObjectId",
  "form": "ObjectId (ref: FeedbackForm)",
  "responses": [
    { "questionId": "ObjectId", "answer": 4 },
    { "questionId": "ObjectId", "answer": "Arrays" },
    { "questionId": "ObjectId", "answer": "More practical exercises please" }
  ],
  "submittedAt": "Date"
}
```

> Responses are **completely anonymous** — no student reference is stored.

---

## 7. Global Error Format

All API errors follow this structure:

```json
{
  "status": "fail",
  "message": "Error description here"
}
```

| Status Code | Meaning |
|---|---|
| 400 | Bad Request (validation errors, missing fields) |
| 401 | Unauthorized (missing/invalid token, wrong credentials) |
| 403 | Forbidden (wrong role, inactive account) |
| 404 | Not Found (route or user not found) |
| 500 | Internal Server Error |

In development mode, an additional `stack` and `error` field are included.

---

> **Frontend tip:** Save the JWT `token` from login/register response in `localStorage` or a cookie. Send it as `Authorization: Bearer <token>` on every protected request. Use the role (`admin`/`teacher`/`student`) to control which screens/routes the user can access.
