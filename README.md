# LawLens AI — Legal Document Analysis & Contract Review System

LawLens AI is a full-stack legal-tech AI dashboard for contract review, clause detection, risk scoring, compliance checking, obligation tracking, and legal document intelligence.

The current version is a portfolio/demo system with a simulated legal AI engine and an NLP integration template. It is designed so that real contract parsing, clause classification, and LLM-based review workflows can be integrated later.

---

## Features

- Role-based demo login for Admin, Legal Analyst, and Compliance Officer
- Legal AI dashboard with contract review KPIs
- Contract upload and document analysis workflow
- Demo clause detection and legal risk scoring
- Missing clause and compliance checklist interface
- Obligation tracker for deadlines and responsibilities
- Contract party and metadata extraction mockup
- Legal document summary cards
- Review history and case reports
- Legal analytics charts using Recharts
- Realtime legal-risk alerts using Socket.IO
- Animated legal-tech UI using Framer Motion
- Professional dark navy, royal purple, and gold legal dashboard theme
- NLP integration template for future real AI implementation

---

## Tech Stack

### Frontend

- React
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React
- Socket.IO Client

### Backend

- Node.js
- Express
- TypeScript
- Socket.IO
- Multer for document upload
- JWT-style demo authentication
- In-memory demo data

### AI/NLP Integration

- Python NLP integration template
- Demo legal AI review engine
- Future support for PDF/DOCX parsing, NER, clause classification, semantic search, and LLM-powered review

---

## Demo Login

Admin:

```txt
Email: admin@lawlens.ai
Password: password123
```

Legal Analyst:

```txt
Email: analyst@lawlens.ai
Password: password123
```

Compliance Officer:

```txt
Email: compliance@lawlens.ai
Password: password123
```

---

## Run Locally

```bash
npm install
npm run install:all
npm run dev
```

Frontend:

```txt
http://localhost:5173
```

Backend:

```txt
http://localhost:5000
```

---

## Project Structure

```txt
lawlens-ai-contract-review/
├── client/
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
├── server/
│   ├── src/
│   ├── package.json
│   └── tsconfig.json
├── ml/
│   └── legal_nlp_template.py
├── package.json
├── README.md
└── .gitignore
```

---

## Current AI Status

The current version uses a demo legal AI engine so that the complete full-stack platform can run without requiring external APIs or trained NLP models.

Current status:

```txt
Frontend dashboard: Working
Backend API: Working
Document upload: Working
Contract analysis workflow: Demo/simulated
Realtime alerts: Working
NLP integration template: Included
Real legal AI model/API integration: Not connected yet
```

---

## Future Improvements

- Real PDF and DOCX text extraction
- OCR support for scanned legal documents
- Clause classification using NLP models
- Named entity recognition for parties, dates, amounts, jurisdictions, and obligations
- Contract risk scoring using rule-based and ML-based methods
- LLM-based contract summary and legal Q&A assistant
- Semantic search across contract archives
- Missing clause detection for NDA, employment, lease, vendor, and service agreements
- Version comparison for contract redlines
- Obligation calendar with deadline reminders
- E-signature workflow integration
- Compliance rules engine for jurisdiction-specific requirements
- Role-based access control for legal teams and clients
- Secure authentication with hashed passwords and refresh tokens
- Persistent database integration using MongoDB or PostgreSQL
- Cloud document storage using S3, Cloudinary, or similar services
- Export legal review reports as PDF
- Admin activity logs and audit trail
- API documentation using Swagger or Postman collection
- Docker and cloud deployment support

---

## Security Notice

This project is for educational, portfolio, and demonstration purposes only. It uses demo authentication and a simulated legal AI analysis engine. It should not be used as legal advice or a production legal review system without expert validation, secure authentication, audit logging, privacy controls, database persistence, and professional legal review.

---

## GitHub Description

A full-stack legal AI contract review and document intelligence dashboard built with React, TypeScript, Express, Socket.IO, Recharts, Framer Motion, and NLP templates for clause detection, risk scoring, legal summaries, and compliance review.
