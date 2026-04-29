import { useEffect, useMemo, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import CoordinatorFilters from '../components/CoordinatorFilters';
import { db } from '../services/firebase';
import { exportCoordinatorExcel, exportCoordinatorPdf } from '../utils/reportExport';

export default function CoordinatorDashboard() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    studentName: '',
    className: '',
    date: '',
    status: '',
  });

  useEffect(() => {
    async function loadHours() {
      const snapshot = await getDocs(collection(db, 'hours'));
      const data = snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
      setRows(data);
      setLoading(false);
    }

    loadHours();
  }, []);

  const filteredRows = useMemo(() => rows.filter((row) => {
    const nameMatch = row.studentName?.toLowerCase().includes(filters.studentName.toLowerCase());
    const classMatch = row.className?.toLowerCase().includes(filters.className.toLowerCase());
    const dateMatch = !filters.date || row.date === filters.date;
    const statusMatch = !filters.status || row.status === filters.status;

    return nameMatch && classMatch && dateMatch && statusMatch;
  }), [rows, filters]);

  const summaryByStudent = useMemo(() => {
    // Calculates total approved hours and progress against required hours.
    const grouped = {};
    filteredRows.forEach((row) => {
      if (!grouped[row.studentId]) {
        grouped[row.studentId] = {
          studentName: row.studentName,
          approved: 0,
          requiredHours: row.requiredHours || 0,
        };
      }
      if (row.status === 'Approved') grouped[row.studentId].approved += Number(row.hours || 0);
    });

    return Object.values(grouped).map((student) => ({
      ...student,
      progressPercent: student.requiredHours ? Math.round((student.approved / student.requiredHours) * 100) : 0,
    }));
  }, [filteredRows]);

  if (loading) return <div className="container">Loading dashboard...</div>;

  return (
    <div className="container">
      <h2>Coordinator Dashboard</h2>

      <CoordinatorFilters
        filters={filters}
        onChange={(key, value) => setFilters((prev) => ({ ...prev, [key]: value }))}
      />

      <div className="actions">
        <button onClick={() => exportCoordinatorPdf(filteredRows)}>Export PDF</button>
        <button onClick={() => exportCoordinatorExcel(filteredRows)}>Export Excel</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Student</th><th>Class</th><th>Company</th><th>Date</th><th>Hours</th><th>Status</th><th>Instructor Comment</th>
          </tr>
        </thead>
        <tbody>
          {filteredRows.map((row) => (
            <tr key={row.id}>
              <td>{row.studentName}</td>
              <td>{row.className}</td>
              <td>{row.companyName}</td>
              <td>{row.date}</td>
              <td>{row.hours}</td>
              <td>{row.status}</td>
              <td>{row.instructorComment || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Approved Hours and Progress</h3>
      <table>
        <thead>
          <tr><th>Student</th><th>Total Approved Hours</th><th>Required Hours</th><th>Progress</th></tr>
        </thead>
        <tbody>
          {summaryByStudent.map((student) => (
            <tr key={student.studentName}>
              <td>{student.studentName}</td>
              <td>{student.approved}</td>
              <td>{student.requiredHours}</td>
              <td>{student.progressPercent}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
