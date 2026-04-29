import { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/firebase';

export default function InstructorView() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);

  useEffect(() => {
    async function loadAssignedStudentsRows() {
      // Instructors only see entries where they are assigned.
      const q = query(collection(db, 'hours'), where('instructorId', '==', user.uid));
      const snapshot = await getDocs(q);
      setRows(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    }

    if (user) loadAssignedStudentsRows();
  }, [user]);

  return <div className="container"><h2>Instructor View</h2><p>Assigned entries: {rows.length}</p></div>;
}
