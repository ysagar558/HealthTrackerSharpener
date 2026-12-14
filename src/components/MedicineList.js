
"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { ref, get, remove, update, push } from "firebase/database";
import { db } from "@/firebase";

export default function MedicineList({ refresh, onEdit }) {
  const user = useSelector((state) => state.auth.user);
  const [medicines, setMedicines] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      fetchMedicines();
    }
  }, [user, refresh]);

  const fetchMedicines = async () => {
    try {
      setError("");

      const snapshot = await get(ref(db, `medicines/${user.uid}`));

      if (snapshot.exists()) {
        const data = snapshot.val();

        const medicineArray = Object.keys(data).map((id) => ({
          id,
          ...data[id],
        }));

        setMedicines(medicineArray);
      } else {
        setMedicines([]);
      }
    } catch (err) {
      setError("Unable to load medicines.");
    }
  };

  const markAsTaken = async (medicine) => {
    try {
      const historyId = push(
        ref(db, `medicineHistory/${user.uid}`)
      ).key;

      const historyData = {
        ...medicine,
        status: "Taken",
        takenAt: new Date().toISOString(),
      };

      // Update the medicine and create its history record.
      await update(ref(db), {
        [`medicines/${user.uid}/${medicine.id}/status`]: "Taken",
        [`medicineHistory/${user.uid}/${historyId}`]: historyData,
      });

      fetchMedicines();
    } catch (err) {
      setError("Unable to update medicine status.");
    }
  };

  const deleteMedicine = async (id) => {
    if (!confirm("Are you sure you want to delete this medicine?")) {
      return;
    }

    try {
      await remove(ref(db, `medicines/${user.uid}/${id}`));
      fetchMedicines();
    } catch (err) {
      setError("Unable to delete medicine.");
    }
  };

  return (
    <div className="card shadow-sm p-4">
      <h4 className="mb-3">My Medicines</h4>

      {error && <div className="alert alert-danger">{error}</div>}

      {medicines.length === 0 ? (
        <p>No medicines added yet.</p>
      ) : (
        medicines.map((medicine) => (
          <div
            key={medicine.id}
            className="border rounded p-3 mb-3"
          >
            <h5>{medicine.name}</h5>
            <p className="mb-1">Dosage: {medicine.dosage}</p>
            <p className="mb-1">Time: {medicine.time}</p>
            <p className="mb-1">Date: {medicine.date}</p>
            <p>
              Status: <strong>{medicine.status}</strong>
            </p>

            <button
              className="btn btn-primary btn-sm me-2"
              onClick={() => onEdit(medicine)}
            >
              Edit
            </button>

            {medicine.status !== "Taken" && (
              <button
                className="btn btn-success btn-sm me-2"
                onClick={() => markAsTaken(medicine)}
              >
                Mark as Taken
              </button>
            )}

            <button
              className="btn btn-danger btn-sm"
              onClick={() => deleteMedicine(medicine.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}
