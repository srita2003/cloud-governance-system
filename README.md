# Cloud Resource Request and Governance System

## Project Overview

This project is a cloud governance mini system developed to manage cloud resource requests, approvals, status tracking, and governance reporting.

The application includes:

- Resource request creation
- Approval and rejection workflow
- Status lifecycle management
- Governance dashboard
- Cost categorization
- Filtering and search
- Reviewer notes and ownership tracking
- CSV and JSON export
- Governance analytics charts

---

## Technologies Used

### Frontend
- React JS
- Tailwind CSS
- Axios
- React Router
- Recharts

### Backend
- Flask
- Flask SQLAlchemy
- Flask CORS
- SQLite

---

## Business Workflow

1. Users create cloud resource requests.
2. Requests are validated before submission.
3. Admin reviewers approve or reject requests.
4. Request lifecycle statuses are tracked.
5. Dashboard provides governance insights.

---

## Running the Project

### Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Backend runs on:

```text
http://127.0.0.1:5000
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on:

```text
http://localhost:3000
```

---

## Sample Login Credentials

### Admin

Username:
```text
admin
```

Password:
```text
admin123
```

### User

Username:
```text
user
```

Password:
```text
user123
```

---

## Key Features

- Request creation workflow
- Governance dashboard
- Cost classification
- Status lifecycle tracking
- Reviewer workflow
- Filtering and search
- CSV and JSON export
- Validation handling
- Governance insights

---

## Future Improvements

- Email notifications
- Role-based authentication
- Cloud API integration
- Real-time monitoring
- Advanced analytics

---

## Author

Debasrita Chattopadhyay