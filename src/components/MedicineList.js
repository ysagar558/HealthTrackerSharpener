
"use client";

import { useEffect, useState } from "react";

import { db } from "@/firebase";

import {
  ref,
  get,
  update,
  remove,
} from "firebase/database";

import { useSelector } from "react-redux";

export default function MedicineList({ refresh }) {
  const user = useSelector((state) => state.auth.user);

  const [medicines, setMedicines] = useState([]);

  const fetchMedicines = async () => {
    if (!user) return;

    const snapshot = await get(
      ref(db, `medicines/${user.uid}`)
    );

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
  };

  useEffect(() => {
    fetchMedicines();
  }, [user, refresh]);

  const handleTaken = async (id) => {
    await update(
      ref(db, `medicines/${user.uid}/${id}`),
      { status: "Taken" }
    );

    fetchMedicines();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this medicine?")) return;

    await remove(
      ref(db, `medicines/${user.uid}/${id}`)
    );

    fetchMedicines();
  };

  return (
    <div className="card shadow p-4">
      <h4 className="mb-3">My Medicines</h4>

      {medicines.length === 0 ? (
        <p>No medicines added yet.</p>
      ) : (
        medicines.map((medicine) => (
          <div
            key={medicine.id}
            className="border rounded p-3 mb-3"
          >
            <h5>{medicine.name}</h5>

            <p>Dosage: {medicine.dosage}</p>
            <p>Time: {medicine.time}</p>
            <p>Date: {medicine.date}</p>

            <p>
              Status:{" "}
              <span
                className={
                  medicine.status === "Taken"
                    ? "text-success"
                    : "text-warning"
                }
              >
                {medicine.status}
              </span>
            </p>

            <div className="d-flex gap-2">
              {medicine.status !== "Taken" && (
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => handleTaken(medicine.id)}
                >
                  Mark as Taken
                </button>
              )}

              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(medicine.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
