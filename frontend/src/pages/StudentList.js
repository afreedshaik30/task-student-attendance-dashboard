import { useEffect, useState } from "react";
import axios from "axios";
import ToggleButton from "../components/ToggleButton";
import Button from "../components/Button";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({}); // { studentId: "Present"/"Absent" }

  useEffect(() => {
    const fetchStudents = async () => {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/students", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStudents(res.data);
    };
    fetchStudents();
  }, []);

  const handleToggle = (id, status) => {
    setAttendance({ ...attendance, [id]: status });
  };

  const handleSubmit = async () => {
    const token = localStorage.getItem("token");
    const records = Object.entries(attendance).map(([studentId, status]) => ({
      studentId,
      status,
    }));

    try {
      await axios.post(
        "http://localhost:5000/api/attendance",
        { records, classId: "A" }, // hardcoded classId for now
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Attendance submitted!");
    } catch (err) {
      alert(err.response?.data?.message || "Error saving attendance");
    }
  };

  return (
    <div>
      <h2>Student List</h2>
      <ul>
        {students.map((s) => (
          <li key={s._id}>
            {s.rollNo} - {s.name}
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
          </li>
        ))}
      </ul>
      <Button color="#007BFF" onClick={handleSubmit}>
        Submit Attendance
      </Button>
    </div>
  );
}
