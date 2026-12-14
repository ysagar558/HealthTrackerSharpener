
"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";

import Navbar from "@/components/Navbar";
import AddMedicine from "@/components/AddMedicine";
import MedicineList from "@/components/MedicineList";
import MedicineHistory from "@/components/MedicineHistory";

export default function Dashboard() {
  const { user, initialized } = useSelector(
    (state) => state.auth
  );

  const router = useRouter();

  const [refresh, setRefresh] = useState(0);
  const [selectedMedicine, setSelectedMedicine] = useState(null);

  useEffect(() => {
    if (initialized && !user) {
      router.replace("/login");
    }
  }, [initialized, user, router]);

  // Wait until Firebase checks the login session.
  if (!initialized) {
    return (
      <div className="container text-center mt-5">
        <h4>Loading Dashboard...</h4>
      </div>
    );
  }

  // Redirect unauthenticated users.
  if (!user) {
    return null;
  }

  const refreshData = () => {
    setRefresh((previous) => previous + 1);
  };

  return (
    <>
      <Navbar />

      <div className="container py-4">
        <h2 className="mb-4">MediTrack Dashboard</h2>
         <p className="text-muted">
          Manage your daily medicines and track your health.
        </p>


         <div className="row mt-4">
          <div className="col-md-5 mb-4">
        <AddMedicine
          onAdded={refreshData}
          selectedMedicine={selectedMedicine}
          onCancelEdit={() => setSelectedMedicine(null)}
        />
        </div>
        <div className="col-md-7 mb-4">
        <MedicineList
          refresh={refresh}
          onEdit={setSelectedMedicine}
        />
        </div>
        <div className="col-md-7 mb-4">
        <MedicineHistory refresh={refresh} />
        </div>
    
    </div>
    </div>
    </>
  );
}
