# 💼 Job Board Platform

A full-stack job board platform built with **Node.js, Express, MongoDB** (Backend) and **HTML, CSS, Vanilla JavaScript** (Frontend).

## ✨ Features

### For Job Seekers
- 🔍 Browse and search jobs with advanced filters
- 📋 Apply for jobs with cover letter
- 🔖 Save favorite jobs
- 📊 Track application status in real-time
- 👤 Manage profile and skills

### For Employers
- ➕ Post and manage job listings
- 👥 View and manage all applicants
- 📈 Track job views and application counts
- ✅ Update application statuses (Shortlisted, Interviewed, Offered, Rejected)

### General
- 🔐 JWT Authentication with role-based access (Jobseeker, Employer, Admin)
- 🌐 Responsive frontend with no frameworks
- 📊 Platform statistics dashboard
- 🔎 Advanced search: keyword, location, category, type, experience, salary

## 🛠 Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Backend    | Node.js, Express.js               |
| Database   | MongoDB, Mongoose                 |
| Auth       | JWT, bcryptjs                     |
| Frontend   | HTML5, CSS3, Vanilla JavaScript   |
| File Upload| Multer                            |

## 🚀 Getting Started

```bash
git clone https://github.com/bi3hoy555/jobboard-platform
cd jobboard-platform/backend
npm install
cp .env.example .env
npm run dev
```

Then open: **http://localhost:5005**

## 📡 API Endpoints

### Auth
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/auth/me | Private |
| PUT | /api/auth/me | Private |

### Jobs
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /api/jobs | Public |
| GET | /api/jobs/stats | Public |
| GET | /api/jobs/:id | Public |
| POST | /api/jobs | Employer |
| PUT | /api/jobs/:id | Employer |
| DELETE | /api/jobs/:id | Employer |
| POST | /api/jobs/:id/save | Jobseeker |
| POST | /api/jobs/:jobId/apply | Jobseeker |
| GET | /api/jobs/:jobId/applications | Employer |

### Applications
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /api/applications/my | Jobseeker |
| PUT | /api/applications/:id/status | Employer |
| PUT | /api/applications/:id/withdraw | Jobseeker |

## 👤 Author
**Bishoy Ibrahim** — [github.com/bi3hoy555](https://github.com/bi3hoy555)
