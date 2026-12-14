
"use client";

import { useState, useEffect } from "react";

import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";

import Navbar from "@/components/Navbar";
import AddMedicine from "@/components/AddMedicine";
import MedicineList from "@/components/MedicineList";

export default function Dashboard() {
  const user = useSelector((state) => state.auth.user);

  const router = useRouter();

  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>Medicine Dashboard</h2>

        <p className="text-muted">
          Manage your daily medicines and track your health.
        </p>

        <div className="row mt-4">
          <div className="col-md-5 mb-4">
            <AddMedicine
              onAdded={() => setRefresh((prev) => prev + 1)}
            />
          </div>

          <div className="col-md-7 mb-4">
            <MedicineList refresh={refresh} />
          </div>
        </div>
      </div>
    </>
  );
}
