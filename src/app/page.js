import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className="container text-center mt-5">
      <h1 className="text-success">
        MediTrack
      </h1>

      <h3 className="mt-3">
        Medicine Reminder & Health Tracker
      </h3>

      <p className="text-muted mt-3">
        Manage your medicines and never forget your medication schedule.
      </p>

      <div className="mt-4">
        <Link href="/signup" className="btn btn-success me-2">
          Get Started
        </Link>

        <Link href="/login" className="btn btn-outline-success">
          Login
        </Link>
      </div>
    </div>

  );
}
