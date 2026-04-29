import { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/firebase';

export default function StudentView() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);

  useEffect(() => {
    async function loadOwnRows() {
      // Students are limited to their own submitted entries.
      const q = query(collection(db, 'hours'), where('studentId', '==', user.uid));
      const snapshot = await getDocs(q);
      setRows(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    }

    if (user) loadOwnRows();
  }, [user]);

  return <div className="container"><h2>Student View</h2><p>Total entries: {rows.length}</p></div>;
}
