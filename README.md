# TASK --- Student Attendance Dashboard

A full-stack MERN application for teachers to manage student attendance with an intuitive dashboard, attendance tracking, and visual reporting.

## 1. Features

- **Teacher Authentication**: Secure JWT-based login system
- **Student Management**: View and manage student lists by class
- **Attendance Tracking**: Mark students as Present/Absent with toggle buttons
- **Visual Reports**: Interactive bar charts showing attendance percentages
- **Responsive Design**: Clean, modern UI that works on all devices

## 2.Screenshots

### Login Page - (**Clean login interface with reusable Input and Button components**)
![Login Page](./screenshots/login.png)

### Student Attendance - (**Intuitive attendance marking with toggle buttons**)
![Student Attendance](./screenshots/stu-attendance.png)

### Attendance Summary - (**Visual charts displaying attendance percentages**)
![Attendance Summary](./screenshots/attendance-summary.png) 

## 3. Tech Stack

### 3.1 Frontend
- **React.js** - Component-based UI library
- **React Router DOM** - Client-side routing
- **Recharts** - Data visualization library
- **Axios** - HTTP client for API calls

### 3.2 Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing

## 4. Project Structure

```
attendance-dashboard/
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Attendance.js
│   │   ├── Student.js
│   │   └── Teacher.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── attendanceRoutes.js
│   │   └── studentRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
|
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Button.js
│   │   │   ├── Input.js
│   │   │   ├── Layout.js
│   │   │   ├── Navbar.js
│   │   │   └── ToggleButton.js
│   │   ├── pages/
│   │   │   ├── AttendanceSummary.js
│   │   │   ├── Login.js
│   │   │   └── StudentList.js
│   │   ├── api.js
│   │   ├── App.js
│   │   └── index.css
│   └── package.json
└── README.md
```
## 5. API Endpoints

### Authentication
- `POST /api/auth/register` - Register new teacher
- `POST /api/auth/login` - Teacher login

### Students
- `GET /api/students` - Get all students (protected)

### Attendance
- `POST /api/attendance` - Submit attendance records (protected)
- `GET /api/attendance/summary/:classId` - Get attendance summary (protected)

## 6. Key Features

### Reusable Components
- **Input Component**: Standardized form inputs
- **Button Component**: Consistent button styling
- **ToggleButton Component**: Present/Absent toggle functionality
- **Layout Component**: Navigation wrapper for authenticated pages

### Authentication Flow
- JWT token-based authentication
- Automatic token validation on protected routes
- Automatic logout on token expiration

## 7. Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally on port 27017)
- npm or yarn package manager

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the following variables:
```env
MONGO_URI=mongodb://127.0.0.1:27017/stu_db
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
```

4. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

### Database Setup

1. Ensure MongoDB is running locally
2. The application will automatically create the `stu_db` database
3. You can use the registration endpoint to create a teacher account:

**POST** `http://localhost:5000/api/auth/register`
```json
{
  "name": "Admin Teacher",
  "email": "teacher@test.com",
  "password": "password123"
}
```

4. Add some sample students to the database:
```javascript
// Connect to MongoDB and run:
db.students.insertMany([
  { name: "Afreed", rollNo: "501", classId: "A" },
  { name: "Balu", rollNo: "502", classId: "A" },
  { name: "Charan", rollNo: "503", classId: "A" }
])
```

## 8. Usage

1. **Login**: Use the teacher credentials to log in
   - Email: `teacher@test.com`
   - Password: `password123`

2. **Mark Attendance**: 
   - Navigate to "Students Attendance"
   - Toggle Present/Absent for each student
   - Click "Submit Attendance" to save

3. **View Reports**:
   - Navigate to "Summary" to see attendance charts and statistics
   - Data updates dynamically based on submitted attendance

## 9. Future Enhancements

- Multi-class support for teachers
- Date range filtering for attendance reports
- Export attendance data to CSV/PDF
- Email notifications for low attendance
- Student portal for viewing their own attendance

## 10. Author

**Afreed Shaik**  
📌 [Portfolio](https://afreedshaik30.netlify.app)  
📌 [LinkedIn](https://www.linkedin.com/in/afreedshaik30)  
