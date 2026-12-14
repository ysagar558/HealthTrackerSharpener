
"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";

import { auth } from "@/firebase";

import { useDispatch } from "react-redux";
import { setUser } from "@/redux/authSlice";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const dispatch = useDispatch();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const result = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      dispatch(
        setUser({
          uid: result.user.uid,
          name: result.user.displayName,
          email: result.user.email,
        })
      );

      router.push("/dashboard");
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">
              MediTrack Login
            </h2>

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin}>
              <input
                type="email"
                className="form-control mb-3"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <input
                type="password"
                className="form-control mb-3"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button className="btn btn-success w-100">
                Login
              </button>
            </form>

            <p className="text-center mt-3">
              Don't have an account? <Link href="/signup">Signup</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
