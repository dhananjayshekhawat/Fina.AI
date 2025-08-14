# 💰 Fina AI — Smart Personal Finance Tracker

Fina AI is a full-stack personal finance application that combines **expense tracking**, **income management**, and **Generative AI** for automated receipt scanning.  
It helps you stay on top of your budget with powerful dashboards, filters, and automated alerts.

---

## 🚀 Features

- **Track Expenses & Income**
  - Add transactions with details like amount, category, date, and type.
- **Dashboard Overview**
  - See a summary of all your past transactions.
  - Filter by date, category, or type.
- **Add New Transactions**
  - Manual entry form for quick logging.
  - Support for recurring transactions.
- **Receipt Scanning with AI**
  - Upload a receipt image — AI scans and auto-fills the transaction form.
- **Budget Alerts**
  - Inngest sends you an email when you exceed your monthly budget.
- **Monthly Reports**
  - Automatic email reports summarizing your finances.
- **Secure Authentication**
  - Clerk for user sign-up/sign-in.
- **Data Persistence**
  - Supabase PostgreSQL backend for storing all transactions.
- **Responsive UI**
  - Built with Tailwind CSS for a clean, mobile-friendly interface.

---

## 🏗 Tech Stack

| Layer              | Technology |
|--------------------|------------|
| **Frontend**       | Next.js 14 (App Router) + Tailwind CSS |
| **Backend**        | Next.js API Routes + Prisma ORM |
| **AI Processing**  | Generative AI API (e.g., Google Gemini / OpenAI GPT) |
| **Database**       | Supabase (PostgreSQL) |
| **Auth**           | Clerk |
| **Background Jobs**| Inngest (email alerts, monthly reports) |
| **Deployment**     | Vercel |

---

## 📸 How It Works

1. **Login or Sign Up**
   - Secure authentication via Clerk.
2. **Track Your Finances**
   - Add income and expenses manually or scan a receipt for auto-fill.
3. **AI Receipt Scanning**
   - Extracts text from images and maps it to transaction fields.
4. **View Your Dashboard**
   - See charts, tables, and filters for all your transactions.
5. **Get Email Alerts**
   - Budget exceeded? You’ll get an immediate alert.
   - Monthly reports are automatically sent.

---

## ⚡ Getting Started (Local Development)

