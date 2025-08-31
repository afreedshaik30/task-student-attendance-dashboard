import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import Navbar from "../components/Navbar";

export default function AttendanceSummary() {
  const [summary, setSummary] = useState([]);

  useEffect(() => {
    const fetchSummary = async () => {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        "http://localhost:5000/api/attendance/summary/A",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setSummary(res.data);
    };
    fetchSummary();
  }, []);

  return (
    <div>
      <Navbar />
      <h2>Attendance Summary</h2>
      {summary.length === 0 ? (
        <p>No attendance records yet.</p>
      ) : (
        <>
          <ResponsiveContainer width="80%" height={400}>
            <BarChart
              data={summary}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="rollNo" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="percentage" fill="#4CAF50" />
            </BarChart>
          </ResponsiveContainer>
          {/* table */}
          <table border="1" cellPadding="8" style={{ marginTop: "20px" }}>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Attendance %</th>
              </tr>
            </thead>
            <tbody>
              {summary.map((s) => (
                <tr key={s.rollNo}>
                  <td>{s.rollNo}</td>
                  <td>{s.name}</td>
                  <td>{s.percentage}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
