 Xeno Campaign Copilot

An AI-powered CRM and Marketing Automation Platform that helps businesses manage customers, orders, campaigns, communications, and customer engagement analytics through an intelligent dashboard.

Features

### Customer Management

* Create and manage customer records
* Track customer purchase behavior
* Maintain customer database

### Order Management

* Record customer orders
* Track spending patterns
* Calculate customer value

### Campaign Management

* Create marketing campaigns
* Define customer segmentation rules
* Manage campaign lifecycle

### AI Campaign Copilot

* Generate personalized marketing messages using AI
* Create targeted campaigns based on customer segments
* Improve marketing efficiency

### Communication Tracking

* Monitor campaign delivery status
* Track customer interactions
* Maintain communication history

### Analytics Dashboard

* Total Customers
* Total Orders
* Total Campaigns
* Total Communications
* Open Rate Tracking
* Click Rate Tracking

## 🛠️ Tech Stack

### Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS
* Axios
* Zustand
* Recharts

### Backend

* FastAPI
* Python
* SQLAlchemy
* PostgreSQL / SQLite
* Pydantic

### AI Integration

* Generative AI
* Prompt Engineering

Project Architecture

```text
Frontend (Next.js)
    |
    ▼
REST APIs
    |
    ▼
Backend (FastAPI)
    |
    ▼
Database (PostgreSQL/SQLite)
```

## API Modules

### Authentication

* Register User
* Login User

### Customers

* Create Customer
* Get Customers

### Orders

* Create Order
* Get Orders

### Campaigns

* Create Campaign
* Get Campaigns

### Communications

* Create Communication
* Get Communications

### Events

* Create Event
* Get Events

### Analytics

* Dashboard Statistics

### AI Copilot

* Generate Campaign Messages

## Dashboard Metrics

* Total Customers
* Total Orders
* Total Campaigns
* Total Communications
* Opened Communications
* Clicked Communications

## Installation

### Backend

```bash
cd xeno-campaign-copilot-backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

Swagger Docs:

```text
http://127.0.0.1:8000/docs
```

### Frontend

```bash
cd xeno-campaign-copilot-frontend

npm install

npm run dev
```

Frontend URL:

```text
http://localhost:3000
```

## Screenshots

* Dashboard Overview
* Campaign Management
* AI Message Generator
* Analytics Dashboard

(Add screenshots here)

## Future Enhancements

* Email Integration
* WhatsApp Integration
* SMS Campaigns
* Advanced Customer Segmentation
* Predictive Analytics
* Campaign Scheduling
* Multi-Tenant Support
* Role-Based Access Control

## Project Highlights

* Full Stack CRM Platform
* AI-Powered Campaign Generation
* Real-Time Analytics Dashboard
* Customer Segmentation Engine
* REST API Architecture
* Modern Responsive UI

## Author

**Ashwani Kumar**

B.Tech CSE (AI/ML)
Lovely Professional University

GitHub: https://github.com/ASHWANI9086
