
"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { ref, get } from "firebase/database";
import { db } from "@/firebase";

export default function MedicineHistory({ refresh }) {
  const user = useSelector((state) => state.auth.user);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      fetchHistory();
    }
  }, [user, refresh]);

  const fetchHistory = async () => {
    try {
      setError("");

      const snapshot = await get(
        ref(db, `medicineHistory/${user.uid}`)
      );

      if (snapshot.exists()) {
        const data = snapshot.val();

        const historyArray = Object.keys(data).map((id) => ({
          id,
          ...data[id],
        }));

        historyArray.sort(
          (a, b) => new Date(b.takenAt) - new Date(a.takenAt)
        );

        setHistory(historyArray);
      } else {
        setHistory([]);
      }
    } catch (err) {
      setError("Unable to load medicine history.");
    }
  };

  return (
    <div className="card shadow-sm p-4 mt-4">
      <h4 className="mb-3">Medicine History</h4>

      {error && <div className="alert alert-danger">{error}</div>}

      {history.length === 0 ? (
        <p>No medicine history available yet.</p>
      ) : (
        history.map((medicine) => (
          <div
            key={medicine.id}
            className="border rounded p-3 mb-3"
          >
            <h5>{medicine.name}</h5>

            <p className="mb-1">Dosage: {medicine.dosage}</p>
            <p className="mb-1">Scheduled date: {medicine.date}</p>
            <p className="mb-1">Scheduled time: {medicine.time}</p>

            <p className="mb-1">
              Taken on: {new Date(medicine.takenAt).toLocaleString()}
            </p>

            <span className="badge bg-success">Taken</span>
          </div>
        ))
      )}
    </div>
  );
}
