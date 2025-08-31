import { useEffect, useState } from "react";
import api from "../api";
import ToggleButton from "../components/ToggleButton";
import Button from "../components/Button";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({}); // { studentId: "Present"/"Absent" }

  useEffect(() => {
    const fetchStudents = async () => {
      const token = localStorage.getItem("token");
      if (!token) return; // don’t call API without token
      try {
        const res = await api.get("/students");
        setStudents(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStudents();
  }, []);

  const handleToggle = (id, status) => {
    setAttendance({ ...attendance, [id]: status });
  };

  const handleSubmit = async () => {
    // build records array from attendance state
    const records = Object.entries(attendance).map(([studentId, status]) => ({
      studentId,
      status,
    }));

    try {
      await api.post("/attendance", { records, classId: "A" });
      alert("Attendance submitted!");
    } catch (err) {
      alert(err.response?.data?.message || "Error saving attendance");
    }
  };

  return (
    <div className="student-container">
      <h2>Student List</h2>

      <table className="student-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Attendance</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.rollNo}</td>
              <td>{s.name}</td>
              <td>
                <div className="toggle-buttons">
                  <ToggleButton
                    isActive={attendance[s._id] === "Present"}
                    label="Present"
                    onClick={() => handleToggle(s._id, "Present")}
                    activeColor="green"
                  />
                  <ToggleButton
                    isActive={attendance[s._id] === "Absent"}
                    label="Absent"
                    onClick={() => handleToggle(s._id, "Absent")}
                    activeColor="red"
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="submit-btn" onClick={handleSubmit}>
        Submit Attendance
      </button>
    </div>
  );
}
