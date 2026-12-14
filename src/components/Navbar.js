
"use client";

import { signOut } from "firebase/auth";
import { auth } from "@/firebase";

import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/redux/authSlice";

import { useRouter } from "next/navigation";

export default function Navbar() {
  const dispatch = useDispatch();
  const router = useRouter();

  const user = useSelector((state) => state.auth.user);

  const handleLogout = async () => {
    try {
      await signOut(auth);

      dispatch(logout());

      router.push("/login");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <nav className="navbar navbar-dark bg-success px-4">
      <span className="navbar-brand">
        HealthTracker
      </span>

      <div className="d-flex align-items-center gap-3">
        <span className="text-white">
          Welcome {user?.name}
        </span>

        <button
          className="btn btn-light"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
