import { useEffect, useState } from "react";
import api from "../api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function AttendanceSummary() {
  const [summary, setSummary] = useState([]);

  useEffect(() => {
    const fetchSummary = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await api.get("/attendance/summary/A");
        setSummary(res.data);
      } catch (err) {
        if (err.response?.status === 401) {
          // handle unauthorized gracefully
          localStorage.removeItem("token");
          window.location.replace("/");
        } else {
          console.error("Error fetching summary:", err);
        }
      }
    };

    fetchSummary();
  }, []);

  return (
    <div className="attendance-summary">
      <h2 className="center-title">Attendance Summary</h2>

      {summary.length === 0 ? (
        <p className="no-records">No attendance records yet.</p>
      ) : (
        <div className="summary-content">
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart
                data={summary}
                margin={{ top: 20, right: 20, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="rollNo" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="percentage" fill="#4CAF50" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <table className="summary-table">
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
        </div>
      )}
    </div>
  );
}
