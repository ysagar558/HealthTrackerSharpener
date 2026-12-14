
"use client";

import { useState } from "react";

import { db } from "@/firebase";
import { ref, push, set } from "firebase/database";

import { useSelector } from "react-redux";

export default function AddMedicine({ onAdded }) {
  const user = useSelector((state) => state.auth.user);

  const [name, setName] = useState("");
  const [dosage, setDosage] = useState("");
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) return;

    try {
      const medicineRef = push(
        ref(db, `medicines/${user.uid}`)
      );

      await set(medicineRef, {
        name,
        dosage,
        time,
        date,
        status: "Pending",
      });

      setName("");
      setDosage("");
      setTime("");
      setDate("");

      onAdded();
      alert("Medicine added successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="card shadow p-4 mb-4">
      <h4 className="mb-3">Add New Medicine</h4>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          placeholder="Medicine Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          className="form-control mb-3"
          placeholder="Dosage (e.g. 500 mg)"
          value={dosage}
          onChange={(e) => setDosage(e.target.value)}
          required
        />

        <label className="form-label">Medicine Time</label>
        <input
          type="time"
          className="form-control mb-3"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
        />

        <label className="form-label">Date</label>
        <input
          type="date"
          className="form-control mb-3"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <button className="btn btn-success w-100">
          Add Medicine
        </button>
      </form>
    </div>
  );
}
