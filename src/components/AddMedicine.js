
"use client";

import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { ref, push, set, update } from "firebase/database";
import { db } from "@/firebase";

export default function AddMedicine({ onAdded, selectedMedicine, onCancelEdit }) {
  const user = useSelector((state) => state.auth.user);

  const [name, setName] = useState("");
  const [dosage, setDosage] = useState("");
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (selectedMedicine) {
      setName(selectedMedicine.name);
      setDosage(selectedMedicine.dosage);
      setTime(selectedMedicine.time);
      setDate(selectedMedicine.date);
    } else {
      clearForm();
    }
  }, [selectedMedicine]);

  const clearForm = () => {
    setName("");
    setDosage("");
    setTime("");
    setDate("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !dosage || !time || !date) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      const medicineData = {
        name,
        dosage,
        time,
        date,
        status: selectedMedicine?.status || "Pending",
      };

      if (selectedMedicine) {
        await update(
          ref(db, `medicines/${user.uid}/${selectedMedicine.id}`),
          medicineData
        );
      } else {
        const newMedicineRef = push(ref(db, `medicines/${user.uid}`));
        await set(newMedicineRef, medicineData);
      }

      clearForm();
      onAdded();

      if (selectedMedicine) {
        onCancelEdit();
      }
    } catch (err) {
      setError("Unable to save medicine. Please try again.");
    }
  };

  return (
    <div className="card shadow-sm p-4 mb-4">
      <h4>{selectedMedicine ? "Edit Medicine" : "Add Medicine"}</h4>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          placeholder="Medicine Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="form-control mb-3"
          placeholder="Dosage (e.g. 500 mg)"
          value={dosage}
          onChange={(e) => setDosage(e.target.value)}
        />

        <label className="form-label">Time</label>
        <input
          type="time"
          className="form-control mb-3"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <label className="form-label">Date</label>
        <input
          type="date"
          className="form-control mb-3"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button type="submit" className="btn btn-success me-2">
          {selectedMedicine ? "Update Medicine" : "Add Medicine"}
        </button>

        {selectedMedicine && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              clearForm();
              onCancelEdit();
            }}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}
