import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import StudentList from "./pages/StudentList";
import AttendanceSummary from "./pages/AttendanceSummary";

function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={token ? <Navigate to="/students" /> : <Login />}
        />
        <Route
          path="/students"
          element={token ? <StudentList /> : <Navigate to="/" />}
        />
        <Route
          path="/summary"
          element={token ? <AttendanceSummary /> : <Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
